---
name: meeting-waste-audit
description: Audit meeting transcripts or notes against the Mochary Method for talk-time balance, status-update waste, decision velocity, and missing DRIs. Use when the user shares a transcript or notes, says meetings feel long or unfocused, or wants to optimize an exec or team meeting.
---

# Meeting Waste Audit (Mochary Method)

Diagnose synchronous meeting waste against Matt Mochary's meeting rules and deliver concrete fixes for the next occurrence.

Read [references/mochary-meetings.md](references/mochary-meetings.md) for the exact Mochary Method rules and canonical doc links before scoring.

**Defacto access:** Use personal MCP tools only in a verified private session with the connection owner. In shared, scheduled or uncertain contexts, use only information supplied for that audience and return a draft without calling Defacto. After an interrupted write, check the result with the user before trying again.

## Workflow

1. **Ingest the meeting artifact(s)**
   - Accept pasted transcripts (Granola, Zoom, Google Meet, Fireflies, Fathom), meeting notes, or a folder of recent occurrences.
   - If Defacto MCP is connected and the user requests access to an authorized meeting in private, pull the meeting's items and comments (`get_meeting`, `list_meeting_items`) alongside the transcript.
   - Confirm meeting type (Exec Staff, 1:1, Department Review, Board, or ad-hoc), duration, and participant count.

2. **Measure the 5 Mochary Method waste signals**
   - **Talk-time balance**: Estimate speaker share (% of lines or words). Flag if the CEO/host speaks >35% in a group meeting or if >2 attendees say almost nothing.
   - **Async-eligible waste**: Quantify minutes spent reciting status updates, reading slides/docs aloud, or sharing context that belonged in written pre-writes and pre-reads.
   - **Decision velocity**: Count issues raised vs. explicit decisions made with a named Decision-Maker vs. topics left hanging in circles.
   - **Action & DRI discipline**: Count commitments made vs. actions with both a single **DRI (Directly-Responsible Individual)** and a **due date**.
   - **Structural gaps**: Check for a declared **Meeting Owner**, written **Desired Outcome**, time-boxed agenda, and end-of-meeting written feedback.

3. **Deliver the Meeting Waste Scorecard**
   Work privately when notes or quotes are confidential. In a shared channel, use only material cleared for that audience. Output a concise, candid report with:
   - **Executive Summary** (3 bullets: biggest leak, estimated reclaimable minutes per meeting, annualized exec hours saved).
   - **5-Signal Scorecard** (table with evidence quoted directly from the transcript).
   - **What Matt Would Change Before Next Week** (top 3 structural changes mapped to the 3-meeting transition ladder in [references/mochary-meetings.md](references/mochary-meetings.md)).
   - **Ready-to-Use Next Agenda**: Draft a clean, discussion-only agenda carrying forward unresolved issues (formatted as IPS) and actions with DRIs and due dates.

4. **Offer the next step**
   - If Defacto MCP is connected, show the proposed actions, IPS issues and destination before offering to create them (`create_item`, only after explicit confirmation).
   - Otherwise, offer to format the next agenda for their Google Doc or, if `setup-defacto` is installed, offer its team setup guidance.

## Completion Criteria

Every scored signal cites concrete evidence from the supplied transcript/notes, every extracted action names a single DRI and due date (or explicitly flags `MISSING`), and the next-week agenda separates async pre-work from synchronous discussion.
