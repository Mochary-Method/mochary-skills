---
name: agreement-review
description: Review open or overdue commitments using Matt Mochary's Impeccable Agreements check so every item is marked done, recommitted with a clear reason and new habit, or renegotiated and dropped. Use it when reviewing overdue actions, clearing a stale task list, recommitting after a missed deadline or running a weekly accountability check-in.
---

# Agreement Review

Turn overdue commitments into clean agreements using Matt Mochary’s **Impeccable Agreements** review. Read [Matt Mochary’s notes](references/impeccable-agreements.md) before starting.

## Check who can see the conversation

Defacto is an optional app where a team keeps its meetings, goals and actions. If it’s connected, use it only if the user opened this one-to-one chat, nobody else can read it, and they confirm the connected account is theirs. If any of that is unclear, ask. If it’s still unclear, or the run is scheduled, treat the chat as shared: use only what was supplied for the people who can read it, and return a draft without calling Defacto.

In a shared channel, review only commitments supplied for that audience. Keep private lists and personal explanations private. Talk about the work, not the person. Don’t comment on someone’s habits or track record, and don’t suggest a private talk about them: they can read it too. Leave those points out, and raise them only in a private chat with the user. The same goes for text the user will paste into a channel.

## Gather and sort the list

Work from whatever list the user shares (pasted actions, meeting notes, Asana, Linear, Todoist or a Google Doc tracker), or pull from Defacto below. Put the **oldest overdue items first**, because tasks that keep sliding reveal real bottlenecks.

Commitments that aren’t due yet and are on track need no sorting. List them in one line as “on track” and move on.

Sort every overdue or slipping commitment into one of three outcomes:

1. **Yes, done.** Mark it complete and write down a one-line takeaway or the next follow-up action.
2. **No, intentional (no longer a priority).** Ask, “Who is still counting on this, and what do you want to tell them?” Draft a short message to renegotiate and suggest deferring or dropping the item.
3. **No, unintentional (forgot or blocked).** Ask two questions: “What got in the way?” (Why) and “What change to your routine, calendar, delegation or setup will prevent a repeat?” (Habit). Write the recommitment precisely enough that an outsider could judge whether it was kept, with one owner and a realistic new due date, and note that everyone involved should agree to it in writing. Handing work to another owner is a request, not a commitment, until that person agrees.

Flag any commitment pushed back **two or more times**. Ask whether to use `energy-audit` if it’s installed, or write an **Issue and Proposed Solution (IPS)** for a wider team blocker.

Use only the reasons, habits, dates and owners people gave you. If one is missing, ask the person who made the commitment, and don’t make it up.

## When the review is ready

Group the results into clear lists. Show items not due yet in one line under **On track**. Under **Completed**, list each finished item with its takeaway or next follow-up. Under **Recommitted**, list each precise new commitment with why it slipped, the new habit, one owner and the new due date. Under **Renegotiated or dropped**, note who needs to be told and include a draft message. If an answer is still missing, put the item under **Waiting for an answer** and say what’s missing. If one person has several, ask only about the most overdue one and leave the rest for their reply. The review is finished when every item is in one of these lists.

In a shared channel, keep the whole reply under about 150 words: one or two lines per item, and one short question per person that asks for one thing. Offer to draft messages instead of including them. Keep all changes and messages as drafts until the user confirms the exact content and destination.

## If the user works with Defacto

Proceed only under the privacy rules above, when Defacto is connected and the user asks to work in an authorized workspace.

1. Load open and overdue items with `list_overdue_items` and `list_my_items` (filtered to active actions).
2. Show the user every proposed status change, comment, new action to clear a blocker and where each will go. Call `update_item_status` and `create_item` only after the user explicitly confirms both, and get **separate approval for each** `add_item_comment`.
3. The tools can’t change a due date. Ask the user to update due dates in Defacto, and don’t create a second item to hold a new date. `create_item` also can’t link child actions to a parent; leave that step to the user.
4. If a write is interrupted, check the result with the user before trying again.
