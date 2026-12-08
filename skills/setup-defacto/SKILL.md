---
name: setup-defacto
description: Audit a team's existing operating stack (Google Docs, Slack, Calendar, Linear/Asana, meeting recorder) and guide them to connect it into Defacto (Cloud or self-hosted) without replacing their engineering or doc tools. Use when operationalizing the Mochary Method across a team or setting up Defacto.
---

# Setup Defacto (Orchestrate Your Existing Stack)

Help a founder or Chief of Staff transition from solo Mochary Method skills or messy Google Docs into a team-wide Defacto executive cadence—keeping Linear, Asana, Slack, and Google Docs right where they belong.

Read [references/stack-mapping.md](references/stack-mapping.md) before designing the rollout.

## Workflow

1. **Inventory the team's current stack (5 quick questions)**
   - Team size & leadership team count
   - Calendar provider (Google, Microsoft, Fastmail, Proton)
   - Team chat (Slack, Teams, Discord)
   - Execution / task tracker (Linear, Asana, Todoist, Jira, none)
   - Current meeting docs & recorder (Google Docs, Notion, Granola, Zoom, Fathom)
   - Deployment preference: **Defacto Cloud** (`https://app.dfcto.com`, 60-second setup) or **Self-Hosted** (company VPC / own infra for strict data sovereignty)

2. **Map the Orchestration Architecture (no tool bloat)**
   Produce a crisp 1-page stack diagram showing exact boundaries:
   - **What stays where it is:** Engineering tickets stay in Linear/Asana; long-form specs stay in Google Drive/Notion.
   - **What Defacto orchestrates:** Weekly exec & 1:1 cadence (Top Goals, IPS issues, decisions & `Agree/Disagree & Commit` reactions, async pre-writes/pre-reads, Feedback/Appreciation, and accountability tracking).
   - **Exact bridges to turn on:** Calendar sync, Slack/Teams/Discord pre-write & pre-read nudges, outbound Action sync (`Linear` / `Asana` / `Todoist`), and **Defacto `/mcp`** so the founder's Claude / OpenClaw / Hermes agent reads and preps their live workspace.

3. **Extract & seed initial workspace objects**
   - Offer to parse the user's current Exec Meeting Google Doc or recent audit results (`meeting-waste-audit`, `goal-to-actions`, `issue-proposed-solution`) into:
     - 1–3 Top Goals (passing all 5 Mochary checks)
     - Top 3–5 open IPS Issues with named Decision-Makers
     - Active overdue Actions with single DRIs and due dates
   - If Defacto MCP is already authenticated, offer to create those starter items directly (`create_item`, after explicit confirmation).

4. **Generate the 3-Meeting Rollout Plan**
   Apply Matt's 3-meeting transition ladder so the team actually adopts the cadence (Meeting 1: write + read silently together in-room → Meeting 2: pre-write in advance, read together → Meeting 3: 24h async pre-write + pre-read, ≤50 min live discussion).

## Completion Criteria

The user leaves with a concrete stack boundary map, step-by-step integration checklist (Calendar, Slack, Linear/Asana, MCP), seeded Goals/IPS/Actions ready to import, and a 3-meeting rollout schedule.
