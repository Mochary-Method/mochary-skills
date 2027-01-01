---
name: meeting-prep-async
description: Prepare for a recurring team meeting or one-on-one in writing. Write your update, read everyone else's updates and prepare comments, or build a discussion-only agenda using the Mochary Method. Use it before a meeting when writing updates, doing a pre-read or drafting an agenda.
---

# Async Meeting Prep

Move status updates out of live meetings by preparing in writing before a team meeting or one-on-one. Read [Matt Mochary’s async meeting loop](references/async-meeting-loop.md) before starting.

## Check who can see the conversation

Defacto is an optional app where a team keeps its meetings, goals and actions. If it’s connected, use it only if the user opened this one-to-one chat, nobody else can read it, and they confirm the connected account is theirs. If any of that is unclear, ask. If it’s still unclear, or the run is scheduled, treat the chat as shared: use only what was supplied for the people who can read it, and return a draft without calling Defacto.

Use only updates and notes cleared for the meeting’s audience. Keep private one-on-one notes and candid feedback out of shared updates, briefings and agendas.

Return every update, comment and agenda as a draft. Don’t post, send or save it in any app until the user confirms the exact text, where it will go and who will see it.

## Choose the job

This skill handles three separate jobs. Ask which one the user wants; if they want more than one, do them in this order: write their update, do their pre-read and prepare comments, then build the live agenda. Ask for prior notes, open actions, goals and written updates, or pull them from Defacto below.

## Job 1: Write my update

Walk the user through each part of their written update (pre-write):

- **Quarterly objectives, actions and links.** Ask for up to **3** quarterly objectives, **1 to 3** next actions fully controlled by one owner with due dates, and links to charts or numbers (KPIs, pipelines, roadmaps) so no one reads them aloud.
- **Past actions.** Review each action from the last cycle with a yes or no. For any miss, ask why it slipped and what new habit will prevent a repeat.
- **Goals and issues.** Record whether each goal is **on track**, **at risk** or **off track**, list what’s going well (Good), and write up anything not going well as an **Issue and Proposed Solution (IPS)** stating the problem, the user’s contribution and a proposed fix.
- **Candid feedback (one-on-ones only).** In a private chat, offer to draft upward or peer feedback in a **separate private draft**. Don’t ask for it in a shared channel. Never include it in the update that gets submitted or shared, the briefing or the agenda.

Use what the user has already told you and leave out parts that don’t apply. Leave a clear blank for anything missing, and ask no more than three questions. Teammates should be able to read the update in a minute or two.

This job is done when the update covers the relevant objectives, links, past and next actions, goal status, wins and open issues, with any one-on-one feedback kept in a separate private draft.

## Job 2: Read everyone’s updates and prepare my comments

Turn the group’s written updates into a short briefing and draft comments for the user’s **pre-read**:

- **Needs attention first.** Highlight goals marked **off track** or **at risk**, along with active blockers.
- **Open decisions.** Rank Issue and Proposed Solution items by urgency, name the decision-maker for each (or write `MISSING`) and summarize the comments so far (`+1` agreements vs. counter-proposals).
- **Draft comments.** Suggest **2 to 4** short comments or clarifying questions the user can post before the meeting so routine questions don’t take live time.

This job is done when the briefing and 2 to 4 draft comments are ready to post before the meeting.

## Job 3: Build the live agenda

Include only topics that need live debate or a decision. Name **one Meeting Owner** for the meeting, and give each topic a written **desired outcome** and a **time limit**.

This job is done when status updates stay in writing, the meeting has one Meeting Owner and every live topic has a desired outcome and a time limit.

## If the user works with Defacto

Proceed only under the privacy rules above, when Defacto is connected and the user asks to work with a specific meeting in an authorized workspace.

- **Load meeting context.** Find `workspace_id` with `list_workspaces`, then call `get_meeting_prep` for Job 1 and/or `get_meeting_preread` for Jobs 2 and 3. Pull `get_item_detail` and `list_item_comments` for any `off_track` goal or open decision. Use `on_track`, `at_risk` and `off_track` for tool status values.
- **Save changes.** Keep drafts unless write tools are enabled and the user chose the meeting. Always show the audience and exact text before asking for approval:
  - For `submit_prewrite`, verify with `get_meeting_prep` (using that workspace and meeting ID) that all actions are the user’s and all goals are theirs with `on_agenda` set to `true`. Confirm both the updates and marking their **entire pre-write complete**. Never submit standalone goal reviews or private feedback this way.
  - Call `complete_preread` only when the user confirms they finished reading and asks to mark their pre-read complete.
  - Get **separate approval for each** `add_item_comment`.
- **If a write is interrupted.** Check the result with the user before trying again.
