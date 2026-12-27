# mochary-skills

Open-source AI agent skills grounded in **Matt Mochary's Mochary Method** (*The Great CEO Within*).

Run executive audits, sharpen binary Top Goals, draft Issue / Proposed Solutions (IPS), prep hard feedback, or turn **OpenClaw**, **Hermes**, **Claude**, **Cursor**, or **Codex** into a Mochary-trained AI Chief of Staff—using your own transcripts, calendars, and docs with zero vendor lock-in.

Each skill lives under [`skills/<name>/`](skills/) following the [Agent Skills specification](https://agentskills.io/specification) (`SKILL.md` + disclosed `references/`), and pairs optionally with:
- **Mochary Curriculum MCP** (`https://mcp.dfcto.com/mcp`) for live search & full-text retrieval across Matt's living Google Docs
- **Defacto MCP** (`https://app.dfcto.com/mcp`) to turn solo coaching habits into a team-wide weekly operating cadence

---

## Install one practice without cloning

Start with the [pilot download guide](INSTALL.md). It maps each agent to a ZIP and gives a sample prompt for each practice. The team pilot contains **Agreement Review, Issue / Proposed Solution, Goal to Actions, Meeting Waste Audit and Async Meeting Prep**. No personal coaching or always-on schedules are included.

The packages are **drafts**. File checks do not prove an agent imports a skill, loads its references or respects workspace permissions. For build instructions and checksums see [Building the pilot](PACKAGING.md).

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
| [`meeting-waste-audit`](skills/meeting-waste-audit/SKILL.md) | **Core** | Audits transcripts/notes for talk-time balance, status-update waste, decision velocity, and missing DRIs. |
| [`energy-audit`](skills/energy-audit/SKILL.md) | **Core** | Binary green/red audit (no neutrals) of your past 2 weeks to hit 75–80% Zone of Genius work. |
| [`what-would-matt-do`](skills/what-would-matt-do/SKILL.md) | **Core** | Direct CEO coaching grounded in Matt Mochary's living curriculum with exact source citations. |
| [`calendar-time-audit`](skills/calendar-time-audit/SKILL.md) | Extended | Exposes your Perceived vs. Actual vs. Target time gap and batches meetings into Calendar Cadence. |

### Weekly Execution & Decisions
| Skill | Tier | What it does |
| --- | --- | --- |
| [`issue-proposed-solution`](skills/issue-proposed-solution/SKILL.md) | **Core** | Turns messy problems or Slack rants into a crisp IPS with self-ownership, Decision-Maker, and actions. |
| [`goal-to-actions`](skills/goal-to-actions/SKILL.md) | **Core** | Sharpens a binary Top Goal, captures a candid update, and creates controllable input actions + First 2 Minutes. |
| [`magic-questions`](skills/magic-questions/SKILL.md) | Extended | Runs Matt's exact 7-question 1–5 pulse check to uncover blockers and next-level commitments. |
| [`agreement-review`](skills/agreement-review/SKILL.md) | Extended | Eliminates zombie tasks with YES/NO → WHY → HABIT Impeccable Agreements triage. |
| [`meeting-prep-async`](skills/meeting-prep-async/SKILL.md) | Extended | Runs the async pre-write and pre-read loop to build a discussion-only leadership agenda. |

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
