---
name: goal-to-actions
description: Turn a fuzzy objective into a clear Top Goal, write a candid update, and break it into actions you control plus a two-minute first step, using checks based on the Mochary Method. Use it when setting a goal, reviewing a goal that is at risk or turning a goal into next actions.
---

# Goal to Actions

Help the user set a **Top Goal** (their single most important outcome right now), write a candid update for an active goal, or break a goal into actions they control. Read [Matt Mochary’s goal guide](references/goals-and-first-2-minutes.md) before coaching.

## Check who can see the conversation

Defacto is an optional app where a team keeps its meetings, goals and actions. If it’s connected, use it only if the user opened this one-to-one chat, nobody else can read it, and they confirm the connected account is theirs. If any of that is unclear, ask. If it’s still unclear, or the run is scheduled, treat the chat as shared: use only what was supplied for the people who can read it, and return a draft without calling Defacto.

In a shared channel, ask only for team goals and blockers cleared for that audience. Keep personal coaching private.

## Shape a new goal

Ask for the draft goal and a target date, ideally **30 days or less**. Test the goal against the five checks this skill uses, based on Matt Mochary’s method:

1. **Outcome, not activity.** Write a result that will be true (“Launch”, “Sign”, “Reach”, “Hire”), not ongoing effort (“Work on”, “Improve”, “Explore”). If the draft describes effort, ask, “What will be true when this succeeds?”
2. **Clear yes or no.** Make sure anyone can verify on the target date whether the goal is done, using a number, a live state or a named deliverable.
3. **One goal.** Keep it to a single finish line rather than two goals joined with “and”. If there are two, ask, “If you could only finish one this month, which matters most?”
4. **Stretch.** Check that the goal is ambitious enough to matter and realistic enough to commit to. Let the user judge whether it stretches them.
5. **Short.** Keep the title to **80 characters or fewer**, with no explanation packed into it.

If a check fails and the user likes their wording, say which check fails and let them decide. Aim for **one** Top Goal; the most to track is **three work goals and one personal goal**.

## Write an update for an active goal

Ask whether the goal is **on track**, **at risk** or **off track**, then walk through Matt’s three weekly questions: What’s going well (Good)? What’s not going well or blocking progress (Not Good)? What will you do next to move it forward?

If a blocker needs a decision or help from others, draft the problem, the user’s part in it and a proposed solution, or use `issue-proposed-solution` if it’s installed.

## Break a goal into actions and the first two minutes

A goal is an outcome, so make sure every action is **100% in one owner’s control** (“Send the proposal to Acme”, not “Close Acme”). Pick the **1 to 3** actions that will move the goal most this cycle, and give each one owner and a due date. If the user hasn’t named them, ask, and mark anything you suggest as a suggestion.

For the #1 action, define one physical step the user can finish in **two minutes right now**, such as opening a blank doc and writing three headings or texting a candidate to book 15 minutes. Suggest a time to check back in.

## When the work is ready

Finish what the user asked for: a new goal, an update, or actions. An update alone is done once written. A new goal alone is done once it has been checked. An action plan is done when every action is controllable with one owner and a due date, and the #1 action has a two-minute first step. Return a draft, and keep it in this chat unless the user confirms the exact content and destination.

## If the user asks to save or submit in Defacto

Proceed only under the privacy rules above, when Defacto is connected and the user asks to act in an authorized workspace.

- **Save a goal or actions.** Before creating a goal, check for an existing one with `search_items`. Show the user the exact draft and where it will go, and call `create_item` only after the user explicitly confirms both. Remember that `create_item` can’t link child actions to a goal; leave that step to the user.
- **Submit a pre-write.** Keep standalone updates as drafts. Offer `submit_prewrite` only when the user chose a specific meeting and asked to submit their pre-write (the written update sent before a meeting). Call `get_meeting_prep` for that workspace and meeting ID to verify that each goal is theirs with `on_agenda` set to `true` and that any actions are theirs, and map status to `on_track`, `at_risk` or `off_track`. Show the meeting, audience and exact text, explain that submitting marks their **entire pre-write complete**, and confirm both the update and completion before calling `submit_prewrite`.
- **If a write is interrupted.** Check the result with the user before trying again.
