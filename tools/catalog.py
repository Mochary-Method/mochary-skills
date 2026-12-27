"""Read the canonical catalog and validate the self-contained Markdown skills."""

import json
import re
from pathlib import Path
from urllib.parse import urlsplit

import yaml
from markdown_it import MarkdownIt

# Explicit approval, independent of installer tiers. New skills are opt-in only.
PILOT = (
    "agreement-review",
    "goal-to-actions",
    "issue-proposed-solution",
    "meeting-prep-async",
    "meeting-waste-audit",
)

PLATFORM = re.compile(
    r"\b(?:Claude|Codex|Cursor|OpenClaw|Hermes|Viktor|Dust|Copilot|ChatGPT|OpenAI|"
    r"Defacto|MCP|Slack|Asana|Linear|Todoist|Loom|Google (?:Docs?|Meet)|Zoom|Granola|Fathom|Fireflies)\b"
    r"|~[/\\]|/(?:home|Users)/|\x60(?:list|get|set|create|update|submit|add|complete|search)_\w+"
    r"|\x60/(?:[a-z0-9-]+:)?[a-z][\w-]*\x60|\.(?:agents|claude|cursor)/",
    re.I,
)
MARKDOWN = MarkdownIt().enable("table")
# Report unsafe schemes rather than silently treating those links as plain text.
MARKDOWN.validateLink = lambda url: True


def require(ok, message):
    if not ok:
        raise ValueError(message)


def unique_keys(pairs):
    result = dict(pairs)
    require(len(result) == len(pairs), "duplicate metadata key")
    return result


def read_text(path):
    require(not path.is_symlink() and path.is_file(), f"expected regular file: {path}")
    text = path.read_bytes().decode("utf-8")
    require(text.strip() and "\0" not in text, f"empty or binary: {path}")
    return text


def check_url(url, source):
    parsed = urlsplit(url)
    require(parsed.scheme == "https" and re.fullmatch(r"(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]+", parsed.netloc)
            and not re.search(r"\s", url), f"{source}: invalid HTTPS URL: {url}")


def links(text):
    for block in MARKDOWN.parse(text):
        for token in block.children or []:
            if token.type in ("link_open", "image"):
                yield token.attrGet("href") or token.attrGet("src") or ""


def check_guides(root):
    for name in ("README.md", "INSTALL.md", "PACKAGING.md", "openclaw/README.md"):
        path = root / name
        for url in links(read_text(path)):
            parsed = urlsplit(url)
            if parsed.scheme:
                check_url(url, name)
            else:
                require(url and not parsed.netloc and not parsed.query,
                        f"{name}: broken or unsafe link: {url}")
                target = (path.parent / parsed.path).resolve() if parsed.path else path.resolve()
                require(target.is_relative_to(root) and target.exists(),
                        f"{name}: broken or unsafe link: {url}")


def check_links(files, slug):
    """Only a SKILL.md and its reachable references may enter a package."""
    pending = ["SKILL.md"]
    visited = set()
    external = set()
    while pending:
        name = pending.pop()
        if name in visited:
            continue
        visited.add(name)
        source = f"skills/{slug}/{name}"
        for url in links(files[name]):
            parsed = urlsplit(url)
            if parsed.scheme:
                check_url(url, source)
                external.add(url)
            else:
                require(not parsed.netloc and not parsed.query and parsed.path,
                        f"{source}: broken or unsafe reference: {url}")
                target = (Path(name).parent / parsed.path).as_posix()
                require(target in files and target.startswith("references/"),
                        f"{source}: broken or unsafe reference: {url}")
                pending.append(target)
    require(len(visited) > 1, f"{slug}: link at least one reference from SKILL.md")
    require(visited == files.keys(), f"{slug}: unlinked files: {sorted(files.keys() - visited)}")
    return external


def read_skill(folder, row, warnings):
    slug = folder.name
    refs = folder / "references"
    require(not folder.is_symlink() and not refs.is_symlink(), f"{slug}: symlink directory")
    files = {"SKILL.md": read_text(folder / "SKILL.md")}
    for path in sorted(refs.iterdir()):
        require(re.fullmatch(r"[a-z0-9-]+\.md", path.name), f"unsupported reference: {path}")
        files[f"references/{path.name}"] = read_text(path)

    match = re.fullmatch(r"---\n(.*?)\n---\n(.+)", files["SKILL.md"], re.S)
    require(match and match[2].strip(), f"{slug}: missing frontmatter or instructions")
    header = yaml.safe_load(match[1])
    require(header == {"name": slug, "description": row["description"]}
            and len(yaml.compose(match[1]).value) == 2, f"{slug}: invalid or mismatched frontmatter")
    external = check_links({**files, "SKILL.md": match[2]}, slug)
    docs = row["canonical_docs"]
    require(isinstance(docs, list) and docs, f"{slug}: missing canonical docs")
    for doc in docs:
        check_url(doc["url"], slug)
        require(isinstance(doc["title"], str) and doc["title"].strip(), f"{slug}: missing document title")
        if slug in PILOT:
            require(doc["url"] in external, f"{slug}: canonical URL missing from Markdown: {doc['url']}")
    for name, text in files.items():
        for number, line in enumerate(text.splitlines(), 1):
            if hits := PLATFORM.findall(line):
                terms = ", ".join(dict.fromkeys(term.strip("`") for term in hits))
                warnings.setdefault(slug, []).append(
                    f"skills/{slug}/{name}:{number}: review platform dependency: {terms}"
                )
    return {name: text.encode() for name, text in files.items()}


def load_catalog(root):
    check_guides(root)
    catalog = json.loads(read_text(root / "skills.json"), object_pairs_hook=unique_keys)
    require(catalog["name"] == "mochary-skills", "unexpected catalog name")
    version = catalog["version"]
    require(re.fullmatch(r"(?:0|[1-9][0-9]*)(?:\.(?:0|[1-9][0-9]*)){2}", version),
            "skills.json: expected a numeric major.minor.patch version")
    for key in ("repository", "curriculum_mcp", "defacto_mcp"):
        check_url(catalog[key], key)
    base = root / "skills"
    require(not base.is_symlink(), "symlink skills directory")
    skills = {}
    warnings = {}
    for row in catalog["skills"]:
        slug = row["slug"]
        require(len(slug) <= 64 and re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", slug),
                f"invalid slug: {slug}")
        require(slug not in skills, f"duplicate slug: {slug}")
        require(row["distribution"] in ("shared", "personal", "unbundled")
                and (row["distribution"] == "shared") == (slug in PILOT),
                f"{slug}: distribution disagrees with the approved team pilot")
        require(row["tier"] in ("core", "extended"), f"{slug}: invalid tier")
        for key in ("title", "category", "tagline", "description", "example_prompt"):
            require(isinstance(row[key], str) and row[key].strip(), f"{slug}: invalid {key}")
        require(len(row["description"]) <= 1024 and not re.search(r"[<>]", row["description"]),
                f"{slug}: invalid description")
        skills[slug] = read_skill(base / slug, row, warnings)
    require(skills.keys() == {p.name for p in base.iterdir() if p.is_dir()},
            "skills.json and skills/ disagree")
    require(set(PILOT) <= skills.keys(), "missing pilot skill")
    return version, {slug: skills[slug] for slug in PILOT}, warnings
