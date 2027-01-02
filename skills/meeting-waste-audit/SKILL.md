---
name: meeting-waste-audit
description: Review a meeting transcript or notes to spot uneven talk time, status updates that belonged in writing, unresolved debates and actions missing an owner or due date, using checks based on the Mochary Method. Use it when someone shares a transcript or notes, says meetings feel long or unfocused, or wants to improve an executive or team meeting.
---

# Meeting Waste Audit

Spot where a recurring meeting loses time using checks based on Matt Mochary’s method, and draft next week’s agenda. Read [Matt Mochary’s meeting rules](references/mochary-meetings.md) before reviewing.

## Check who can see the conversation

Defacto is an optional app where a team keeps its meetings, goals and actions. If it’s connected, use it only if the user opened this one-to-one chat, nobody else can read it, and they confirm the connected account is theirs. If any of that is unclear, ask. If it’s still unclear, or the run is scheduled, treat the chat as shared: use only what was supplied for the people who can read it, and return a draft without calling Defacto.

Work privately when transcripts, notes or quotes are confidential. In a shared channel, use only material cleared for everyone there.

## Gather the meeting notes

Accept pasted transcripts (Granola, Zoom, Google Meet, Fireflies, Fathom), meeting notes or recent occurrences, or pull meeting items from Defacto below. If the basics are unclear, ask, “What kind of meeting was this (executive team, one-on-one, department review, board or ad-hoc), how long did it run and how many people attended?”

## Check five meeting signals

Review the notes against the five checks this skill uses, based on Matt Mochary’s method. Give each signal a finding (**fine**, **needs work** or **can’t tell**) backed by direct evidence. Never invent missing facts: if the notes don’t show a signal (such as talk time or silent attendees), write “Can’t tell from these notes”.

1. **Talk-time balance.** Estimate each speaker’s share of lines or words. Flag the meeting if the CEO or host speaks more than 35% of the time in a group meeting, or if more than 2 attendees say almost nothing.
2. **Updates that belonged in writing.** Estimate how many minutes went to reciting status updates, reading slides or documents aloud, or sharing background meant for written pre-writes and pre-reads.
3. **Decision velocity.** This is how many of the issues raised end in a decision. Count how many issues came up, how many ended in a clear decision with one named decision-maker and how many went in circles without a call. In the report, explain the term the first time you use it.
4. **Actions with one owner and due date.** Compare commitments made against actions that name both one owner (never two people or “the team”) and a due date. Mark any missing owner or due date as `MISSING`.
5. **Meeting structure.** Check whether the meeting had one Meeting Owner, a written Desired Outcome, a time-boxed agenda and written feedback at the end.

## Write the audit and next week’s agenda

- **Summary.** State the biggest time leak and estimate how many minutes the team could save per meeting. Add yearly hours saved **only** if the user gives the meeting’s frequency, calculating `minutes saved × people × meetings per year ÷ 60` and showing it as an estimate with the numbers used; otherwise leave it out.
- **Findings table.** Build a table listing each signal, its finding (**fine**, **needs work** or **can’t tell**) and direct evidence quoted from the notes (or “Can’t tell from these notes”).
- **Next transition step.** Moving to written prep takes three meetings (see [the meeting guide](references/mochary-meetings.md)). Recommend the step this team should take next, and up to three concrete changes for next week. If people still present updates aloud, that’s Meeting 1. If the notes don’t show how the team prepares, ask.
- **Draft agenda for next week.** Match the transition step you recommended, separate written prep from live discussion, carry forward unresolved issues as **Issue and Proposed Solution (IPS)** items and list every action with one owner and a due date. Mark any missing owner, due date or proposer’s own part in a problem as `MISSING` and note who to ask.

## When the audit is ready

The audit is finished when every signal has a finding backed by evidence (or “Can’t tell from these notes”), every missing owner, due date or personal contribution is marked `MISSING` with who to ask, and next week’s agenda matches the team’s transition step.

Keep the report to about a page, plus the agenda. Lead with what to change, and don’t repeat a point the table already makes. Return both as drafts. Don’t post, send or save them in any app until the user confirms the exact content, where it will go and who will see it. Offer to format the agenda for a Google Doc. Offer `setup-defacto` (if installed) **only** if the user asks for help running meetings this way every week.

## If the user works with Defacto

Proceed only under the privacy rules above, when Defacto is connected and the user asks to work with an authorized meeting.

1. Pull the meeting’s items and comments with `get_meeting` and `list_meeting_items`.
2. Show the user the exact proposed actions, IPS issues and where they will go. Call `create_item` only after the user explicitly confirms both. Remember that `create_item` can’t link child actions to a parent; leave that step to the user.
3. If a write is interrupted, check the result with the user before trying again.
