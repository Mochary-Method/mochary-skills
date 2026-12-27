---
name: agreement-review
description: Audit open or overdue commitments using Matt Mochary's Impeccable Agreements review (Done, Still Wanted with WHY and HABIT, or Renegotiated/Dropped) to eliminate zombie tasks. Use when reviewing overdue actions, clearing a stale task list, or running a weekly accountability check-in.
---

# Agreement Review (Impeccable Agreements)

Turn a guilt-inducing list of overdue tasks into clean accountability using Matt Mochary's YES/NO → WHY → HABIT review protocol.

Read [references/impeccable-agreements.md](references/impeccable-agreements.md) before starting.

**Defacto access:** Use personal MCP tools only in a verified private session with the connection owner. In shared, scheduled or uncertain contexts, use only information supplied for that audience and return a draft without calling Defacto. After an interrupted write, check the result with the user before trying again.

## Workflow

1. **Gather open and overdue commitments**
   - If Defacto MCP is connected and the user requests a review of an authorized workspace in private, call `list_overdue_items` and `list_my_items` (filter to active actions) for the user's workspace.
   - Otherwise: accept the user's pasted action list, meeting notes, Asana/Linear/Todoist list, or Google Doc tracker.
   - In a shared channel, review only commitments supplied for that audience. Keep private task lists and individual explanations in a private conversation.
   - Order **oldest overdue first**—zombie tasks that keep sliding week after week expose the real system bottlenecks.

2. **Triage every action with Matt's binary accountability loop**
   For each action, classify strictly into one of three outcomes:
   - **YES (Done):** Record completion + 1-line learning or next follow-up action.
   - **NO — Intentional (No longer top priority):** Draft a renegotiation for whoever depends on it and propose **Deferred / Dropped**. Never leave dead agreements rotting on the tracker.
   - **NO — Unintentional (Forgot or blocked):** Require two specific answers:
     1. **WHY?** What actually blocked completion?
     2. **HABIT?** What system change, calendar block, delegation, or unblock action ensures this obstacle never recurs?
     Assign a new **realistic due date** (or reassign the DRI).

3. **Spot systemic patterns**
   - Flag any action deferred 2+ times ("zombie agreement"): ask whether it belongs in an **Energy Audit** (outsource/eliminate) or needs an **IPS** to resolve an underlying organizational blocker.

4. **Output the Clean Accountability Summary & sync**
   - Present three crisp lists: **Completed**, **Re-committed (with Habit + new due date)**, and **Renegotiated / Dropped (with who to notify)**.
   - Keep changes and notifications as drafts until the user confirms the content and destination. If Defacto MCP is connected, summarize all proposed status updates, comments, and new unblock actions and execute (`update_item_status`, `add_item_comment`, `create_item`) only after explicit confirmation.

## Completion Criteria

Every single overdue/open item lands in Done, Re-committed (with explicit WHY + HABIT + new date), or Renegotiated/Dropped (with stakeholder notification noted), leaving zero unaddressed zombie tasks.
