# Mochary Method: Always-On CEO Weekly Cadence

Built for proactive agents (**OpenClaw, Hermes, scheduled Claude**) and solo founders who want Matt Mochary's rhythm running automatically before—and alongside—team-wide Defacto adoption.

## Recommended Weekly Schedule

| Day & Time | Touchpoint | Skills Composed | Data Sources |
| --- | --- | --- | --- |
| **Sunday 18:00** | Weekly Reset & Top Goal Check | `energy-audit`, `calendar-time-audit`, `goal-to-actions` | Past & next week calendar, active goals |
| **Meeting Day -24h** | Pre-Write Nudge | `meeting-prep-async`, `issue-proposed-solution` | Defacto MCP (`get_meeting_prep`) or meeting doc |
| **Meeting Day -30m** | Pre-Read & 1:1 Prep | `meeting-prep-async`, `magic-questions` | Defacto MCP (`get_meeting_preread`) or prior 1:1 notes |
| **Weekdays 17:30** | Post-Meeting Waste Audit | `meeting-waste-audit` | New Granola / Zoom / Meet transcripts |
| **Friday 15:00** | Agreements & 3 Appreciations | `agreement-review`, `hard-feedback` | Defacto MCP (`list_overdue_items`) or task list |

## Optional MCP Endpoints

- **Living Curriculum:** `https://mcp.dfcto.com/mcp` (`search` + `fetch`)
- **Team Workspace (Defacto):** `https://app.dfcto.com/mcp` (OAuth or personal `defacto_` token)

## From a personal brief to a team meeting

For recurring team Docs, Slack reminders and follow-through in Linear without a Defacto account, run `setup-defacto`. This personal brief does not replace the team coordinator or send another round of reminders. For an existing Defacto workspace, use its built-in `setup-workspace` MCP skill instead.
