---
name: issue-proposed-solution
description: Draft a Mochary Method Issue and Proposed Solution (IPS) that spells out the choice, who decides and what happens next. Use it when someone wants to raise a problem, work through a debate or prepare for a decision at a meeting.
---

# Issue and Proposed Solution (IPS)

Write a short proposal in the voice of the person raising the issue. Give readers three answers before the meeting: What’s the problem? How did I contribute to it? What do I suggest we do?

## Check who can see the conversation

Defacto is an optional app where a team keeps its meetings, goals and actions. If it’s connected, use it only when the user opened this one-to-one chat, nobody else can read it, and they’ve confirmed that the connected Defacto account is theirs. If any of that is unclear, ask. If it’s still unclear, or the run is scheduled, treat the chat as shared: use only what was supplied for the people who can read it, and return a draft without calling Defacto.

In a shared channel, include only details cleared for everyone there. Ask for sensitive details in private. Keep the draft private until the user approves sharing it.

## Write the proposal

Before drafting, read [Matt Mochary’s template](references/ips-template.md) for the group or one-on-one format. Give the proposal a short title that tells readers what they need to decide. Use what the user has told you and ask for any missing details.

1. **Proposer.** Name the person raising the issue.
2. **Decision-maker.** Name one person who makes the final call. Follow Matt Mochary’s rule: if the CEO is the proposer, someone else must decide unless it’s a Type 1 decision — one that’s irreversible and puts the company at stake. In a one-on-one, the person raising the issue brings it to their manager for comments and then makes the decision (see the template).
3. **Issue.** State what’s happening and why a decision is needed now. Stick to the facts.
4. **What I did to help create this situation.** Describe what the proposer did or left undone. If they say, “Sales didn’t follow the process,” gently bring the question back to them: “What did you do to explain the process or check how it was going?” Write their answer in the first person, without blaming anyone.
5. **Proposed solution.** Recommend a specific change the decision-maker can say yes or no to. If the user says, “We should work together better,” ask, “What would you like us to do differently?” List the actions to take if the proposal is approved. Give each action one owner and a due date.

## Leave room for a response

If tone or nuance matters, offer an outline for a **two- to three-minute video (for example, with Loom)** walking through the proposal. Finish the draft with these two sections:

- **Comments.** In a group proposal, ask readers to write `+1` if they agree or propose another solution if they disagree, and ask the decision-maker to let others comment first so they can form their own views. In a one-on-one, leave space for the manager’s comments.
- **Decision.** Leave space for the decision-maker (or the proposer, in a one-on-one) to thank those who commented, ask questions and record the decision. If they need more information, ask them to list what’s missing, who will gather it and the deadline. Ask them to set a date for the decision.

## When the draft is ready

The draft is finished when it names the proposer and one decision-maker, explains the problem and the proposer’s part in it without blame, and offers a clear choice. Every action must have one owner and a due date. If you don’t know something, leave a clear blank and ask; don’t guess. Keep the proposal to one page and your questions to the few that matter most. Return the draft. Publishing is optional.

## If the user asks to publish in Defacto

First check that the session meets the privacy rules above. Proceed only if Defacto is connected and the user has asked you to create the issue in a workspace they’re authorized to use.

1. Check for an open issue about the same problem with `search_items` using `type: "issue"`. If one already exists, show it and ask what to do.
2. Ask who Defacto should assign the issue to (the assignee), defaulting to the user. Use `list_members` to find the assignee’s **user ID**, not their membership ID.
3. Name the decision-maker in the draft. Naming a decision-maker changes no permissions in Defacto.
4. Show the user the final draft and where it will go. Call `create_item` only after the user explicitly confirms both.
5. If the process is interrupted, check with the user whether the issue was created before trying again.
