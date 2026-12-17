---
name: goal-to-actions
description: Sharpen a fuzzy objective into a binary, outcome-based Mochary Top Goal, capture a candid goal update, and break it into controllable input actions plus a "first 2 minutes" starter step. Use when setting a goal, reviewing an at-risk goal, or turning a goal into actions.
---

# Goal to Actions (Mochary Method)

Turn vague ambitions into a Mochary-quality Top Goal, a candid status update, and controllable next input actions—mirroring Defacto's Goal Coach and Getting Started workflow.

Read [references/goals-and-first-2-minutes.md](references/goals-and-first-2-minutes.md) before coaching.

**Defacto access:** Use personal MCP tools only in a verified private session with the connection owner. In shared, scheduled or uncertain contexts, use only information supplied for that audience and return a draft without calling Defacto. After an interrupted write, check the result with the user before trying again.

## Workflow

1. **Sharpen the Goal against the 5 Mochary Goal Checks**
   In a shared channel, ask only for team goals and blockers the user can share there. Keep personal coaching private.
   Test the user's draft goal (one crisp title + target date, ideally ≤30 days) against all five criteria:
   - **Outcome**: Names a result that will be true ("Launch", "Sign", "Reach", "Hire"), never an activity ("Work on", "Improve", "Explore").
   - **Binary**: On the due date anyone can answer "done or not done?" with zero debate (a number, live state, or named deliverable).
   - **One goal**: A single finish line, not two goals glued with "and."
   - **Stretch**: Ambitious enough to matter, realistic enough to commit to.
   - **Concise**: Short enough to say out loud (≤80 characters), zero explanation inside the title.
   - Coach briefly until all 5 checks pass. Recommend tracking **1 Top Goal** (max 3 work + 1 personal).

2. **Capture a candid Goal Update (when reviewing an active goal)**
   Ask for status (`on_track`, `at_risk`, `off_track`) plus the 3 Mochary update prompts:
   - **What's going well?** (Good)
   - **What's not going well / blocking momentum?** (Not Good)
   - **What will you do to move this goal forward?**
   - If a structural blocker requires a decision or help from others, draft an issue, your contribution, and a proposed solution. Use `issue-proposed-solution` if installed.

3. **Convert the Goal (output) into Next Actions (controllable inputs)**
   - Enforce Matt's strict **Output vs. Input** rule: goals are outcomes; every action must be an **input you 100% control** (e.g., *"Send proposal to Acme"* rather than *"Close Acme"*).
   - Limit to the **1–3 highest-leverage actions** for the next cycle, each with a single **DRI** and **due date**.

4. **Lock in the "First 2 Minutes"**
   - For the #1 next action, define the exact **2-minute physical step** the user can do *right now* to break inertia (e.g., open the blank doc and write the 3 headings; text the candidate to book 15 minutes).
   - Suggest a check-in time. Keep the plan in this conversation unless the user confirms a destination and the exact changes.
   - If Defacto MCP is connected, offer to create a goal or independent actions with `create_item` after explicit confirmation. The tool cannot link child actions; leave that step to the user.
   - Keep standalone goal updates as drafts. Only offer `submit_prewrite` if the user explicitly selects a meeting and asks to submit their pre-write. Use `get_meeting_prep` with that workspace and meeting ID to verify the goal is theirs and `on_agenda` is true. Show the meeting, audience and exact update. Explain that submitting marks their **entire pre-write complete** for that meeting. Require explicit confirmation of both the update and completion; otherwise keep the draft.

## Completion Criteria

The goal passes all 5 Mochary checks, every resulting action is a 100%-controllable input with a single DRI and due date, and the #1 action has a concrete 2-minute starter step.
