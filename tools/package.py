"""Build or verify local release candidates. Never publish or contact a platform."""

import argparse
import hashlib
import io
import json
from pathlib import Path
from zipfile import ZipFile, ZipInfo

import yaml

from catalog import load_catalog, read_text, require

ROOT = Path(__file__).resolve().parents[1]


def as_json(data):
    return (json.dumps(data, indent=2, sort_keys=True) + "\n").encode()


def archive(files):
    # Stored entries avoid zlib version drift. ZipInfo defaults to 1980-01-01 UTC.
    buffer = io.BytesIO()
    with ZipFile(buffer, "w") as package:
        for path, content in sorted(files.items()):
            entry = ZipInfo(path)
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            package.writestr(entry, content)
    with ZipFile(buffer) as package:
        require(package.namelist() == sorted(files), "unexpected archive members")
        for path, content in files.items():
            require(package.read(path) == content, f"archive mismatch: {path}")
    return buffer.getvalue()


def artifacts(root, version, skills, warnings):
    result = {"INSTALL.md": read_text(root / "INSTALL.md").encode()}
    index = {"version": version, "status": "draft; not live-tested", "archives": {}}
    license_text = read_text(root / "LICENSE").encode()

    def add(name, files, targets, slugs):
        filename = f"{name}-v{version}.zip"
        result[filename] = archive(files)
        index["archives"][filename] = {"draft_targets": targets, "skills": list(slugs)}

    team = {}
    for slug, source in skills.items():
        files = {**source, "LICENSE.txt": license_text}
        # Viktor's single-skill limits; Markdown and plain text only.
        require(len(files) <= 80 and max(map(len, files.values())) <= 1_000_000
                and sum(map(len, files.values())) <= 5_000_000, f"{slug}: exceeds upload limits")
        folder = {f"{slug}/{path}": data for path, data in files.items()}
        add(f"{slug}-root", files, ["Viktor", "Microsoft 365 Copilot Chat"], [slug])
        add(f"{slug}-folder", folder, ["Claude Skills", "OpenAI API", "ChatGPT (candidate)"], [slug])
        team.update(folder)

    add("mochary-team", team, ["Dust"], skills)
    plugin = {
        "name": "mochary-team",
        "version": version,
        "description": "Mochary Method pilot: agreements, decisions, goals and meetings.",
        "author": {"name": "Mochary Method"},
        "license": "MIT",
    }
    add("mochary-claude-plugin", {
        ".claude-plugin/plugin.json": as_json(plugin),
        "LICENSE": license_text,
        "README.md": result["INSTALL.md"],
        **{f"skills/{slug}/{path}": data for slug, files in skills.items() for path, data in files.items()},
    }, ["Claude Code"], skills)
    result["artifacts.json"] = as_json(index)
    pilot_warnings = [line for slug in skills for line in warnings.get(slug, [])]
    result["portability.txt"] = "".join(line + "\n" for line in pilot_warnings).encode()
    result["SHA256SUMS"] = "".join(
        f"{hashlib.sha256(data).hexdigest()}  {name}\n" for name, data in sorted(result.items())
    ).encode()
    return result


def run(root, verify=False):
    version, skills, warnings = load_catalog(root)
    expected = artifacts(root, version, skills, warnings)
    output = root / "dist" / f"v{version}"
    require(not output.parent.is_symlink() and not output.is_symlink(), "unsafe output directory")
    if not verify:
        output.mkdir(parents=True, exist_ok=True)
    actual = {path.name for path in output.iterdir()}
    require(not (actual - expected.keys()), f"unexpected files in {output}: {actual - expected.keys()}")
    for name, data in expected.items():
        path = output / name
        require(not path.is_symlink(), f"unsafe output file: {path}")
        if not verify:
            path.write_bytes(data)
        require(path.read_bytes() == data, f"stale or corrupt artifact: {path}")
    return output, warnings


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--verify", action="store_true", help="compare existing files; do not write")
    try:
        output, warnings = run(ROOT, parser.parse_args().verify)
    except (KeyError, TypeError, ValueError, OSError, yaml.YAMLError) as error:
        parser.error(str(error))
    for notices in warnings.values():
        for warning in notices:
            print(f"warning: {warning}")
    print(f"Verified draft files in {output}. No live installs tested.")
