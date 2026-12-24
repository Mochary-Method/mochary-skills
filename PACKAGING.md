# Building the pilot

For installation without a checkout, see [INSTALL.md](INSTALL.md).

## Reproduce a candidate

Use a clean checkout of the recorded commit, Python 3.12 with `venv` and pip, and LF line endings. From the repository root:

~~~sh
python3.12 -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt
python -m unittest discover -s tools -v
python tools/package.py
python tools/package.py --verify
version=$(python -c 'import json; print(json.load(open("skills.json"))["version"])')
(cd "dist/v$version" && sha256sum --check SHA256SUMS)
~~~

If your Python lacks `venv` or pip, use `uv venv --python 3.12 .venv`, `uv pip install -r requirements.txt` and `. .venv/bin/activate` instead of the first three commands.

After installing dependencies the build works offline. It writes only to ignored `dist/v<version>/`. The second command with `--verify` rebuilds in memory and compares every byte without replacing anything. ZIPs use sorted paths, fixed timestamps and file modes, no compression and no host paths. The same inputs produce the same checksums regardless of checkout path or source mtimes.

| Output | Layout |
| --- | --- |
| Five `*-root-v<version>.zip` | One skill at the ZIP root: `SKILL.md`, `references/*.md` and `LICENSE.txt`. |
| Five `*-folder-v<version>.zip` | The same files inside a single `<slug>/` folder. |
| `mochary-team-v<version>.zip` | Five such folders side by side. |
| `mochary-claude-plugin-v<version>.zip` | Root `.claude-plugin/plugin.json`, `skills/<slug>/`, README and license. No hooks, commands, servers or credentials. |
| `artifacts.json`, `INSTALL.md`, `portability.txt`, `SHA256SUMS` | Draft targets and membership, user instructions, pilot warnings, hashes of all other outputs. |

The [CI workflow](.github/workflows/packages.yml) checks pushes and pull requests and retains the files as **mochary-pilot-drafts**. Use a trusted run for the exact commit. It does not publish releases or upload to agents. Before distributing changed files, bump the numeric `version` in [skills.json](skills.json), rebuild and record the commit with the hashes. Never replace a distributed version; share the last known good version to roll back. Hashes check integrity, not publisher identity.

## Source and validation boundaries

- Edit instructions and references **only** under [skills/](skills/). The catalog supplies display metadata and version; its description must match the skill frontmatter. All variants use the same source bytes. No generated archives are checked in.
- The catalog’s `distribution` is separate from local installer `tier`. Only `shared` entries matching the explicit five-skill allowlist in [tools/catalog.py](tools/catalog.py) can ship. Personal and unbundled skills stay out. A mismatch fails the build rather than silently expanding the bundle.
- CI checks names, YAML, descriptions, metadata, local Markdown links and referenced files. Each skill must link its own flat `references/` Markdown files. Unlinked files there, symlinks and paths outside the skill fail. Arbitrary files beside `SKILL.md` are never copied. External Markdown and catalog links are checked for HTTPS syntax, not availability or permissions. Each pilot’s canonical URLs must occur in its Markdown links.
- Platform mentions, tool calls and local paths are heuristic warnings, not automatic rewrites. Review them for optional integrations, private context, pasted-input alternatives and confirmation before writes. CI also tests exact archive membership and contents, corrupt files and legacy installers in temporary homes. An optional local check is `claude plugin validate --strict <extracted-plugin-directory>`.

## Before claiming support

For each target record the agent and client version, plan, date, artifact hash and test result. In a disposable workspace, verify import and visibility, trigger a practice with synthetic input, check that a detail from its reference is used and that it works without MCP. Confirm private context stays out of shared output and writes require approval. Test removal and upgrade. Report failures separately for each target; a passing archive or plugin manifest is not evidence of live support.
