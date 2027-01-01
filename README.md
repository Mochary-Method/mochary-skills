# mochary-skills

Open-source AI assistant skills based on the Mochary Method from **Matt Mochary**, a CEO coach and author of *The Great CEO Within*.

Use the skills with your own meeting transcripts, calendars and documents. There are two ways to get them:

- **Download a file.** Five team practices come as ZIP files for **Viktor, Microsoft 365 Copilot Chat, Claude, ChatGPT, Dust and Claude Code**. This is a pilot, and you don’t need Git.
- **Install with Git.** All 15 skills work with **OpenClaw, Hermes, Claude Code, Cursor and Codex**. They include ten more practices, such as preparing for hard conversations or running a weekly review.

Each skill lives in [`skills/<name>/`](skills/) and follows the [Agent Skills specification](https://agentskills.io/specification) (a `SKILL.md` file plus reference notes in `references/`). You can optionally connect them via **MCP** (a standard way for an AI assistant to reach external tools and documents):
- **Mochary Curriculum MCP** (`https://mcp.dfcto.com/mcp`) to search and read Matt’s living Google Docs directly
- **Defacto MCP** (`https://app.dfcto.com/mcp`) to connect with **Defacto**, an optional app where a team keeps its meetings, goals and actions

---

## Try one practice without using Git

Start with the [pilot download guide](INSTALL.md). It matches each assistant to a ZIP file and gives a sample prompt for each of the five team practices: **Agreement Review, Issue and Proposed Solution (IPS), Goal to Actions, Meeting Waste Audit and Async Meeting Prep**. Personal coaching skills and always-on schedules are not included.

**These packages are pilot drafts and have not been tested in live workspaces.** Automated file checks don’t prove that an assistant imports a skill, loads its reference files or respects workspace permissions. For build instructions and checksums, see [Building the pilot](PACKAGING.md).

## Quick Install from source

These existing local installer choices include personal workflows. Neither is the shared team bundle.

```bash
git clone https://github.com/Mochary-Method/mochary-skills.git ~/mochary-skills
cd ~/mochary-skills

# Install all 15 skills into ~/.agents/skills (works with Claude Code, Codex, opencode)
./bin/install

# Or install only the 6 V1 Core skills
./bin/install --core

# Target a specific agent client
./bin/install --target openclaw   # Always-on AI Chief of Staff (OpenClaw)
./bin/install --target hermes     # Always-on AI Chief of Staff (Hermes)
./bin/install --target claude     # Claude Code
./bin/install --target cursor     # Cursor
```

For recurring Sunday Energy Audits, post-meeting waste digests, and Friday agreement reviews in **OpenClaw** or **Hermes**, see [`openclaw/README.md`](openclaw/README.md) and [`openclaw/cron-templates.yaml`](openclaw/cron-templates.yaml).

---

## Run a team meeting without a Defacto account

Install the skills, then ask your agent:

> Run setup-defacto for our weekly leadership meeting. Use our Google Calendar, Drive, Slack and Linear. Rehearse with three volunteers before contacting the rest of the team.

[setup-defacto](skills/setup-defacto/SKILL.md) includes an [Apps Script coordinator](skills/setup-defacto/scripts/Coordinator.gs) for dated Docs, Slack DMs, acknowledgments and follow-ups. Installation alone schedules nothing. Follow the [setup and rehearsal instructions](skills/setup-defacto/references/stack-mapping.md) with the calendar owner and an approved Slack bot. Audio transcription, agenda generation and Linear reconciliation require the corresponding agent tools or a manual owner. Run the offline checks with `node --test test/coordinator.test.mjs` (Node 20+).

## The 15 Skills

### Audits & Diagnostics
| Skill | Tier | What it does |
| --- | --- | --- |
| [`meeting-waste-audit`](skills/meeting-waste-audit/SKILL.md) | **Core** | Reviews transcripts or notes for uneven talk time, updates that belonged in writing, unresolved debates and missing owners or due dates. |
| [`energy-audit`](skills/energy-audit/SKILL.md) | **Core** | Binary green/red audit (no neutrals) of your past 2 weeks to hit 75–80% Zone of Genius work. |
| [`what-would-matt-do`](skills/what-would-matt-do/SKILL.md) | **Core** | Direct CEO coaching grounded in Matt Mochary's living curriculum with exact source citations. |
| [`calendar-time-audit`](skills/calendar-time-audit/SKILL.md) | Extended | Exposes your Perceived vs. Actual vs. Target time gap and batches meetings into Calendar Cadence. |

### Weekly Execution & Decisions
| Skill | Tier | What it does |
| --- | --- | --- |
| [`issue-proposed-solution`](skills/issue-proposed-solution/SKILL.md) | **Core** | Turns a messy problem or debate into a short proposal with personal ownership, one decision-maker and dated actions. |
| [`goal-to-actions`](skills/goal-to-actions/SKILL.md) | **Core** | Turns a rough objective into one clear Top Goal (your #1 outcome), a candid update, controllable next actions and a two-minute first step. |
| [`magic-questions`](skills/magic-questions/SKILL.md) | Extended | Runs Matt's exact 7-question 1–5 pulse check to uncover blockers and next-level commitments. |
| [`agreement-review`](skills/agreement-review/SKILL.md) | Extended | Sorts overdue commitments into done, back on the calendar with a fix, or dropped after letting people know. |
| [`meeting-prep-async`](skills/meeting-prep-async/SKILL.md) | Extended | Helps you write your update before a meeting, read everyone else's and build a discussion-only agenda. |

### Leadership & People
| Skill | Tier | What it does |
| --- | --- | --- |
| [`hard-feedback`](skills/hard-feedback/SKILL.md) | Extended | Preps candid non-blaming feedback, 5 A's responses to criticism, and concrete appreciations. |
| [`fear-and-anger-check`](skills/fear-and-anger-check/SKILL.md) | Extended | Shifts out of amygdala hijack with anger resets, Fear Journal chains, and calm message rewrites. |
| [`decision-clean-escalation`](skills/decision-clean-escalation/SKILL.md) | Extended | Unblocks stalled debates via Type 1/2 classification, RAPID, and Clean Escalation to the Apex Manager. |
| [`hiring-and-firing-playbook`](skills/hiring-and-firing-playbook/SKILL.md) | Extended | Runs Matt's Anti-Sell + Top-Grading references (no backchannels) or Firing Well with compassion. |

### Always-On Agents & Defacto Bridge
| Skill | Tier | What it does |
| --- | --- | --- |
| [`ceo-weekly-cadence`](skills/ceo-weekly-cadence/SKILL.md) | **Core** | Recurring Sunday reset, pre-meeting brief, post-meeting waste digest, and Friday closeout for OpenClaw / Hermes. |
| [`setup-defacto`](skills/setup-defacto/SKILL.md) | Extended | Runs recurring meetings in Google Workspace, Slack and Linear without a Defacto account. |

---

## From Solo Skills to Team Execution

- **Learn the Method:** [mocharymethod.com/learn](https://mocharymethod.com/learn) & [Mochary-Method/curriculum](https://github.com/Mochary-Method/curriculum)
- **Run Your Exec Team on It:** [Defacto](https://dfcto.com) — async pre-writes, Top Goals, IPS decisions, and native `/mcp`
- **1:1 & Team Executive Coaching:** [mocharymethod.com](https://mocharymethod.com)

## License

[MIT](LICENSE)
