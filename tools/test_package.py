"""Exercise release boundaries against isolated copies, never a real workspace."""

import json
import shutil
import subprocess
import tempfile
import unittest
from pathlib import Path
from zipfile import ZipFile

from catalog import load_catalog
from package import ROOT, run


class PackageTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        for name in ("skills.json", "LICENSE", "INSTALL.md", "README.md", "PACKAGING.md"):
            shutil.copy(ROOT / name, self.root)
        for name in ("openclaw", "skills", ".github", "tools"):
            shutil.copytree(ROOT / name, self.root / name, symlinks=True,
                            ignore=shutil.ignore_patterns("__pycache__"))
        self.catalog = self.root / "skills.json"
        self.skill = self.root / "skills/agreement-review/SKILL.md"
        self.ref = self.skill.parent / "references/impeccable-agreements.md"

    def test_layouts_and_content(self):
        output, _ = run(self.root)
        index = json.loads((output / "artifacts.json").read_text())
        version = "v" + json.loads(self.catalog.read_text())["version"]
        self.assertEqual(output.name, version)
        self.assertEqual(set(index["archives"]), {p.name for p in output.glob("*.zip")})
        self.assertEqual(len(index["archives"]), 12)
        team = {}
        plugin = {}
        for slug in ("agreement-review", "issue-proposed-solution", "goal-to-actions",
                     "meeting-waste-audit", "meeting-prep-async"):
            folder = self.root / "skills" / slug
            source = {p.relative_to(folder).as_posix(): p.read_bytes()
                      for p in (folder / "SKILL.md", *folder.glob("references/*.md"))}
            for path, data in source.items():
                plugin[f"skills/{slug}/{path}"] = data
            source["LICENSE.txt"] = (self.root / "LICENSE").read_bytes()
            wrapped = {f"{slug}/{path}": data for path, data in source.items()}
            team.update(wrapped)
            self.assert_zip(output / f"{slug}-root-{version}.zip", source)
            self.assert_zip(output / f"{slug}-folder-{version}.zip", wrapped)
        self.assert_zip(output / f"mochary-team-{version}.zip", team)
        path = output / f"mochary-claude-plugin-{version}.zip"
        manifest = ".claude-plugin/plugin.json"
        with ZipFile(path) as archive:
            plugin[manifest] = archive.read(manifest)
            metadata = json.loads(plugin[manifest])
            self.assertEqual(metadata["name"], "mochary-team")
            self.assertEqual(metadata["version"], version[1:])
        plugin["LICENSE"] = (self.root / "LICENSE").read_bytes()
        plugin["README.md"] = (self.root / "INSTALL.md").read_bytes()
        self.assert_zip(path, plugin)

    def assert_zip(self, path, expected):
        with ZipFile(path) as archive:
            self.assertIsNone(archive.testzip())
            self.assertEqual(archive.namelist(), sorted(expected))
            for name, data in expected.items():
                self.assertEqual(archive.read(name), data)

    def test_reproducible_and_detects_tampering(self):
        output, _ = run(self.root)
        self.skill.touch()
        self.ref.chmod(0o755)
        run(self.root, verify=True)
        path = next(output.glob("*.zip"))
        with ZipFile(path, "a") as archive:
            archive.writestr("../extra", "no")
        with self.assertRaisesRegex(ValueError, "corrupt"):
            run(self.root, verify=True)

    def test_rejects_metadata_drift_and_unsafe_distribution(self):
        original = self.catalog.read_text()
        for key, value in (("slug", "../escape"), ("distribution", "personal"),
                           ("description", "different"), ("canonical_docs", [])):
            data = json.loads(original)
            data["skills"][0][key] = value
            self.catalog.write_text(json.dumps(data))
            with self.subTest(key=key), self.assertRaises(ValueError):
                load_catalog(self.root)
        self.catalog.write_text(original.replace('"personal"', '"shared"', 1))
        with self.assertRaisesRegex(ValueError, "distribution"):
            run(self.root)

    def test_rejects_missing_unlinked_or_escaping_references(self):
        original = self.skill.read_text()
        self.skill.write_text(original.replace("references/" + self.ref.name, f"references/{self.ref.name}#section"))
        load_catalog(self.root)
        for target in ("references/missing.md", "references/missing.md#section", f"references/{self.ref.name}?q=1", "../energy-audit/SKILL.md", "https://example.org"):
            self.skill.write_text(original.replace("references/" + self.ref.name, target))
            with self.subTest(target=target), self.assertRaises(ValueError):
                load_catalog(self.root)
        self.skill.write_text(original)
        self.ref.write_text("[more][1]\n\n[1]: missing.md\n")
        with self.assertRaisesRegex(ValueError, "missing.md"):
            load_catalog(self.root)
        self.ref.unlink()
        self.ref.symlink_to(self.root / "LICENSE")
        with self.assertRaisesRegex(ValueError, "regular file"):
            load_catalog(self.root)

    def test_warns_on_platform_instructions_in_references(self):
        self.ref.write_text(self.ref.read_text() + "\nUse ~/.claude/skills here.\n")
        output, _ = run(self.root)
        report = (output / "portability.txt").read_text()
        self.assertIn(self.ref.name, report)
        self.assertIn("~/", report)
        self.assertNotIn("energy-audit/", report)

    def test_rejects_bad_frontmatter_and_unsafe_links(self):
        original = self.skill.read_text()
        self.skill.write_text(original.replace("name: agreement-review", "name: x\nname: agreement-review"))
        with self.assertRaisesRegex(ValueError, "frontmatter"):
            run(self.root)
        self.skill.write_text(original + "\n[unsafe](file:///etc/hosts)\n")
        with self.assertRaisesRegex(ValueError, "invalid HTTPS"):
            run(self.root)

    def test_refuses_unapproved_output_files(self):
        output, _ = run(self.root)
        (output / "personal.zip").touch()
        with self.assertRaisesRegex(ValueError, "unexpected files"):
            run(self.root, verify=True)

    def test_original_installer_modes(self):
        for options, count, target in ((["--core"], 6, ".agents"),
                                       (["--target", "claude"], 15, ".claude")):
            home = self.root / target
            subprocess.run([ROOT / "bin/install", *options], env={"HOME": str(home)},
                           check=True, capture_output=True)
            self.assertEqual(len(list((home / target / "skills").glob("*/SKILL.md"))), count)
