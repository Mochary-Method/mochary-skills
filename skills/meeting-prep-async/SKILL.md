---
name: meeting-prep-async
description: Run the Mochary Method async pre-write and pre-read loop before a leadership team meeting or 1:1—collecting action accountability, goal updates, and IPS issues to build a discussion-only agenda. Use before a recurring meeting when prepping updates, doing pre-reads, or generating an agenda.
---

# Async Meeting Prep (Pre-Write & Pre-Read)

Eliminate live status updates by running Matt Mochary's asynchronous pre-write and pre-read cycle before a 1:1 or team meeting.

Read [references/async-meeting-loop.md](references/async-meeting-loop.md) before starting.

**Defacto access:** Use personal MCP tools only in a verified private session with the connection owner. In shared, scheduled or uncertain contexts, use only information supplied for that audience and return a draft without calling Defacto. After an interrupted write, check the result with the user before trying again.

## Workflow

1. **Determine the mode and load context**
   - Identify whether the user is doing a **Pre-Write** (submitting their own updates before the meeting), a **Pre-Read** (synthesizing everyone's updates before joining), or **Both / Building the Agenda**.
   - **If Defacto MCP is connected and the user requests an authorized meeting in private:** Resolve `workspace_id` (`list_workspaces`), then call `get_meeting_prep` (for pre-write) and/or `get_meeting_preread` (for pre-read), plus `get_item_detail` / `list_item_comments` on any `off_track` goal or open decision.
   - **Otherwise:** Ask for prior meeting notes, open actions, goals, and written updates cleared for the current audience.

2. **Pre-Write branch (3 Mochary pillars)**
   Walk the user quickly through:
   - **Accountability**: Past actions (YES/NO → WHY + HABIT for misses) + top 1–3 future input actions toward goals.
   - **Goals & Coaching**: Goal status (`on_track`, `at_risk`, `off_track`) + **The Good** (wins/celebrations) + **The Not Good** formatted as crisp **IPS** (Issue / What I did to help create it / Proposed Solution).
   - **Transparency (especially for 1:1s)**: In private, draft feedback for the manager/peer (*"the most useful candid thought I'm hesitant to share"*).

3. **Pre-Read & Discussion-Only Agenda branch**
   Synthesize only inputs approved for the meeting audience into a tight executive briefing. Keep private 1:1 notes and candid feedback out of shared agendas:
   - **Attention First**: `off_track` and `at_risk` goals + blockers.
   - **Open Decisions (IPS)**: Ranked by urgency, naming the Decision-Maker and existing async comments (`+1` vs. counter-proposals).
   - **Suggested Pre-Comments & Questions**: 2–4 crisp written comments the user can post *before* the meeting so routine clarifying questions never burn live time.
   - **Time-Boxed Live Agenda**: Only items requiring real synchronous debate or decision, with a written **Desired Outcome** and **Meeting Owner**.

4. **Confirm before writing back**
   - Keep drafts unless write tools are enabled and the user explicitly selects the meeting. Show the audience and exact changes before asking for approval.
   - For `submit_prewrite`, verify against `get_meeting_prep` for that workspace and meeting ID: only the user's own actions and their own goals with `on_agenda` true. Confirm both the updates and marking their **entire pre-write complete**. Never submit a standalone goal review this way.
   - Only call `complete_preread` when the user confirms they finished reading and want it marked complete. Get separate approval for each proposed `add_item_comment`.

## Completion Criteria

All status updates are moved out of the live agenda into async summaries, every discussion item has a clear decision/outcome and time-box, and no workspace writes occur without explicit confirmation.
