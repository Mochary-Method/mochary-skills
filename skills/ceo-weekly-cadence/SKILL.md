---
name: ceo-weekly-cadence
description: Run a recurring weekly Mochary Method executive operating rhythm for an always-on AI Chief of Staff (OpenClaw, Hermes, or scheduled Claude)—covering Sunday energy/calendar reset, pre-meeting waste & pre-read checks, and Friday agreements & appreciations. Use when configuring an autonomous CEO cadence or running a weekly review.
---

# CEO Weekly Cadence (Always-On AI Chief of Staff)

Orchestrate Matt Mochary's weekly operating rhythm proactively inside always-on agents (**OpenClaw, Hermes, or scheduled Claude**) or on demand every week.

Read [references/weekly-cadence.md](references/weekly-cadence.md) for the schedule, signal sources, and Defacto MCP sync flow.

## Workflow

1. **Detect the touchpoint (or run full weekly review)**
   - **Sunday Reset (Look-back + Week-ahead):**
     - Pull the past week's calendar + completed work → run a mini **Energy Audit** (`energy-audit`): estimate Green % vs. Red % and name the #1 energy drain to eliminate or delegate.
     - Pull the upcoming week's calendar → run a **Calendar Cadence** check (`calendar-time-audit`): flag fragmented maker days and bloated recurring meetings.
     - Verify the **#1 Top Goal** (`goal-to-actions`): is it `on_track`, `at_risk`, or `off_track`, and what is Monday morning's **First 2 Minutes** step?
   - **Pre-Meeting Brief (T-24h / T-30m):**
     - Run `meeting-prep-async` (via Defacto MCP `get_meeting_prep` / `get_meeting_preread` if connected, or their meeting doc) to flag missing pre-writes, `off_track` goals, and open IPS decisions.
     - Before 1:1s, offer a quick `magic-questions` pulse prompt if it has been ≥30 days since the last one.
   - **Post-Meeting Digest (End of day):**
     - For any team/exec transcript recorded today, run `meeting-waste-audit` and send a 4-line summary (talk-time %, decision velocity, missing DRIs, #1 fix for next week).
   - **Friday Closeout (Agreements & Appreciation):**
     - Run `agreement-review` on open/overdue commitments (YES/NO → WHY + HABIT).
     - Prompt the founder to send **3 specific appreciations** (`hard-feedback` appreciation branch) before the weekend.

2. **Deliver in Executive-Brief Format**
   Keep every proactive WhatsApp, Telegram, or Slack message scannable on a phone screen:
   - Max **5 short bullets** + **1 concrete question or 2-minute action**.
   - Never dump walls of raw calendar or transcript text.

3. **Respect Write Boundaries**
   - Always read freely (calendar, transcripts, Defacto read tools, `mcp.dfcto.com/mcp`).
   - Pause for explicit human approval before sending messages to teammates, canceling calendar invites, or writing to Defacto (`create_item`, `submit_prewrite`, `update_item_status`).

## Completion Criteria

The digest fits cleanly on a mobile screen, cites concrete data from the user's real week (calendar, transcripts, or Defacto workspace), and ends with 1–3 specific due-dated actions or a crisp next decision.
