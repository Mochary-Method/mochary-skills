# Workspace, automation and rehearsal

One weekly leadership series, 2–12 people. The concrete runner is a standalone Google Apps Script with a private Slack bot. It creates Docs, tracks acknowledgments and sends reminders even when the agent is offline. The agent or facilitator handles conversations, comments, agenda judgment, decisions and approved Linear writes. This separation keeps a time trigger from speaking for people.

## Build the workspace

Use the owner's connected tools. Search by saved ID first, then confirm any existing matches before creating resources. Do not duplicate a calendar series, script project or trigger. For a new event, confirm the attendees, recurrence, IANA timezone, duration and invitation behavior before saving. Record the **recurring master event ID**, not the iCalUID or a single instance. Link the folder and participation instructions from the event only with permission.

1. In the owner's **My Drive**, create a dedicated restricted folder with exactly the approved participants as individual editors. No domain links, public links, groups, inherited broad access or unrelated files. Grant access only after approval. Check permissions as a participant and an outsider. For a roster change, pause first; review historical access, revoke leavers and use a fresh folder for new members who should not see history.
2. Outside that folder create an **owner-only** tracker spreadsheet. One tab per row below. Include the header row. Only the first five columns of open actions will be copied to the meeting audience. Put no private material in those columns. Write user content as literal text, never as spreadsheet formulas.

| Tab | Columns, in order |
| --- | --- |
| Setup | Calendar ID, series ID, timezone, owner, audience, IDs and links to resources, runtime, rollout stage, approvals, manual steps, next check |
| People | Email, name, Slack user ID, Linear user ID, required write, required read |
| Meetings | Occurrence key, local start, Doc URL, stage, submitted Slack IDs, read Slack IDs |
| Actions | Action, owner, due date, state (`Open` or `Done`), Linear URL, stable commitment key, source Doc, last verified |
| Goals | Measurable result, owner, due date, status, evidence |
| Decisions | Stable issue key, source Doc, decision-maker, outcome or missing input, rationale, commitments and dissent, next check |

3. Create an **owner-only Google Doc template**. Its first paragraph is reserved for the generated title. Replace prompts with the actual names, approved goal links and desired outcome. Repeat the participant block for each writer. Keep the final marker exactly once, in plain text. Leave live notes in the dated copies, never the template.

```text
Leadership meeting
Owner · Desired outcome · Note taker
Write in your section; others can read it immediately. Comment inline.
React ✅ on the corresponding Slack DM after each step.

Connection — personal and work highlights

[Participant name]
Previous actions — YES / NO → why, habit, renegotiate?
Goal · status · good · not good · evidence
Next actions · one owner and date each
Issue · my contribution · proposed solution · decision-maker

Agenda — desired outcome · decision-maker · minutes
Shared notes — observations, questions, counterproposals
Decisions — outcome, rationale, dissent or next decision date
Actions — commitment, owner, due date, ticket
Meeting feedback — outcome achieved? One improvement?
CARRY_FORWARD
```

Give participants a short guide with their actual Doc and approved private agent channel. For example:

> Open the dated Doc from your Slack DM. Write in your section, or privately ask your connected agent: “Run setup-defacto Participant for this meeting. Turn my text or voice update into a draft. Let me review it before publishing.” If you do not have that agent, type or use device dictation in a private draft. Copy only the approved text into the team Doc. React ✅ to the write DM once it is there. When the separate read DM arrives, read the updates, add comments and react ✅ to that DM too. The reminder bot does not read your messages or record audio.

## Install the coordinator

Use the installed `scripts/Coordinator.gs` ([source](https://github.com/Mochary-Method/mochary-skills/blob/main/skills/setup-defacto/scripts/Coordinator.gs)). If project creation or authorization is unavailable to the agent, guide the owner through those steps and verify the result together.

1. Create a **private standalone** project at [Apps Script](https://script.google.com/), not a script bound to a shared Sheet. Copy in the script. Enable **Services → Google Calendar API** (advanced service `Calendar`, v3). Use the calendar owner's account. Only the owner may edit the script or access its properties. No web app or inbound webhook is needed.
2. Use a workspace-approved Slack app with bot scopes `im:write`, `chat:write`, `reactions:read`. Verify each Slack ID against the calendar email. Have the owner enter the bot token directly as `SLACK_BOT_TOKEN` under **Project Settings → Script Properties**. Never put it in the document, tracker, chat, source or logs. Use a dedicated project and credential per trust boundary.
3. Set the `MEETING` script property to JSON like this, replacing all examples. Include the organizer and every human attendee. `owner` is the meeting owner's Slack ID. Participants default to both steps; set `write` or `read` to false for observers. Declined invitees receive no nudges.

```json
{
  "calendarId": "owner@example.com",
  "seriesId": "calendar-recurring-event-id",
  "zone": "America/New_York",
  "folderId": "restricted-drive-folder-id",
  "templateId": "template-doc-id",
  "trackerId": "private-sheet-id",
  "teamId": "T123",
  "owner": "U101",
  "stage": 1,
  "people": [
    {"email": "owner@example.com", "slack": "U101"},
    {"email": "peer@example.com", "slack": "U102"},
    {"email": "observer@example.com", "slack": "U103", "write": false}
  ]
}
```

4. Run `preview()` during the five days before an occurrence. Authorize only after reviewing permissions. Check the returned occurrence and audience. This does not send messages. After approval, run `install()` once and verify **Triggers → coordinate → every 15 minutes**. `coordinate()` runs a real tick immediately. `stop()` removes this project's coordinator trigger for the installing owner without deleting records. Revoke Slack access and delete the private credential when retiring the installation.
5. Monitor Apps Script execution failures. If a send was interrupted, `meeting:<event ID>` in Script Properties retains `pending`. Stop the trigger. Check the exact DM before retrying. If delivered, enter its `{channel, ts}` under `sent[pending.key]`; if definitely not sent, leave that receipt absent. Remove `pending` only after reconciliation, preserve the rest of the JSON, then restart. Never clear all state to fix one failure. Archive expired occurrence properties under the agreed retention policy.

## Timing and adoption

Each tick checks confirmed Calendar instances within five days. One Doc per event ID, not per title or start time. Moves reuse the Doc and notify previously contacted participants; cancellations stop future sends. No automatic deletion. Check the Meetings tab for links and acknowledgments. Calendar changes, missed runs and API failures can shift delivery by a tick. Times are elapsed hours, **including weekends**; review timing before enabling. Stage is pinned when the Doc is created. Update `MEETING.stage` before the next five-day window.

- **Stage 1:** No homework. One hour before, send the Doc for use together. Owner models a real update, everyone writes silently for 15 minutes and reads/comments for 15. Then discuss. Allow up to two hours.
- **Stage 2:** Invite writers 96 hours ahead. Reserve a 15-minute calendar buffer immediately before the meeting for missed writes. Read together for 15 minutes, then discuss. Allow 75–90 minutes.
- **Stage 3:** Invite at T−96h, due T−24h. In stages 2 and 3 only missing writers get a reminder two hours before their deadline. At the deadline or once everyone submits, send the pre-read. At T−2h remind only outstanding readers. The owner gets a private status report at the deadline and a final check at T−30m. Keep live time to 50 minutes if ready. If submissions are difficult, offer help and go back to stage 2 rather than shaming anyone.

A ✅ is the participant's attestation, not a machine evaluation of the text. The reader and writer DMs are distinct. No conversation bot? Tell participants to type or dictate directly into the Doc; they can draft privately first. Never advertise audio ingestion without testing it.

## Agent jobs and Linear

If a persistent agent is available, install these jobs **with approval**, scoped to this series and the private tracker ID. Use its native scheduler, confirm job IDs and next runs, and avoid duplicate jobs on repair. Re-resolve Calendar each time. Store each operation's occurrence key, result and next attempt. Otherwise give the owner these exact manual steps and mark them manual. These jobs do not send a second set of reminder DMs.

- Before the five-day window: “Run setup-defacto for this series. Read back each linked Linear issue and update the Actions register before the next copy. Flag missing access, changed dates or owners. Never equate a canceled issue with a completed action.”
- At T−30m: “Run setup-defacto Facilitate. Check the approved meeting's Doc and comments. Update only its agenda with contested issues, desired outcomes, decision-makers and timeboxes. Leave live notes untouched.”
- After the meeting: “Run setup-defacto Close. Prepare a private recap and proposed tickets for approval. Wait for the owner's decisions.”

For each action, use a stable key such as `eventID/action-03` retained through edits. Reuse its recorded Linear URL; otherwise search the confirmed team for that key and similar open work. Resolve ambiguity with the owner. On approval create one issue with the key and permitted context in its description, one verified assignee and an ISO due date. Never copy sensitive notes or link a restricted document into a broader audience. Read the issue back, record its URL and verify the next Doc contains the commitment. On timeout search by key before retrying. Without Linear access, retain the `Open` row and label it unsynced. The tracker snapshot is only as current as the last reconciliation.

## Rehearsal and evidence

Use three consenting test writers, a disposable series and a test Linear team. Use stage 3 to exercise all paths, then start the real rollout at stage 1. Run the offline suite with `node --test test/coordinator.test.mjs` from the repository root if available. A passing offline test is not proof of delivery.

- Verify the same Doc URL and one trigger after rerunning setup. A nonparticipant must be unable to open the Doc or tracker.
- One person types, one approves a transcribed update if enabled, and one waits. Only the last gets a write reminder. Verify the reader DM, an inline counterproposal and the resulting agenda. Verify private notes are absent.
- Record a decision, a single assigned ticket and feedback. Repeat closeout: still one ticket. Verify that the next dated Doc carries it forward once, without copying last week's notes.
- Move an occurrence, cancel another and check delivery history. Record verified links, receipts, next run and any manual steps. Pause the test trigger and clean up test data with approval.

Sources: [Matt's meeting instructions](https://docs.google.com/document/d/1m4tP-ZtTg2OkHgu8dih4qzNSXtp9zrwS5o_Blrs6_Sk), [team meeting template](https://docs.google.com/document/d/1hnVIVvcT-dcLw_NpHO9Q8huBZZ8bYAbDC7Y1tzO5DbE), [transition guide](https://docs.google.com/document/d/1OlgcnKgY5AIl9IcWZJaywXHU6bg9Y8nOb-aqNNxbics). The automation schedule is an implementation choice.
