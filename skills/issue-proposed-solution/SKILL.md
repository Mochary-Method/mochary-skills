---
name: issue-proposed-solution
description: Turn a messy problem, Slack rant, tension, or debate into a crisp Mochary Method Issue / Proposed Solution (IPS) with ownership, named Decision-Maker, and due-dated actions. Use when raising a problem, preparing a decision for a meeting, or untangling a debate.
---

# Issue / Proposed Solution (IPS)

Transform frustration, ambiguity, or a messy discussion into a clean Mochary Method IPS ready for async pre-read and fast decision-making.

Read [references/ips-template.md](references/ips-template.md) for Matt's exact group and 1:1 IPS structure.

**Defacto access:** Use personal MCP tools only in a verified private session with the connection owner. In shared, scheduled or uncertain contexts, use only information supplied for that audience and return a draft without calling Defacto. After an interrupted write, check the result with the user before trying again.

## Workflow

1. **Extract or gather the 5 IPS elements**
   In a shared channel, use only details cleared for that audience. Ask for sensitive context in private.
   - **Proposer**: Who is bringing the issue.
   - **Decision-Maker**: Who owns the final call. Apply Matt's CEO rule: *if the proposer is the CEO and this is not a Type 1 (irreversible, company-betting) decision, assign someone else as Decision-Maker.*
   - **Issue**: Crisp, neutral statement of the problem and why a decision is needed now.
   - **What I did to help create this situation**: Honest personal ownership—never blame. Uncovering your own contribution removes defensiveness and reveals levers within your control.
   - **Proposed Solution**: Concrete decision + specific actions, each with **one DRI** and a **due date**.

2. **Sharpen weak spots before drafting**
   - If the user's "What I did to help create this" blames others ("Sales didn't follow the process"), gently challenge and reframe toward their own ownership ("I never wrote down a crisp SLA or checked compliance for 6 weeks").
   - If the Proposed Solution is vague ("We should align better"), tighten it into an unambiguous binary choice plus due-dated input actions.

3. **Output the formatted IPS**
   - Include a crisp title, the 5 structured sections, an optional **2-minute Loom video outline** (for nuance/emotion per Matt's doc), and the async **Comments (`+1` or alternative proposed solution)** + **Decision** blocks.

4. **Optionally publish to Defacto**
   - Keep the draft private until the user approves sharing. If Defacto MCP is connected and the user requests publication in an authorized workspace, check for duplicate open issues (`search_items` with `type: "issue"`), resolve the assignee’s user ID via `list_members` (not the membership ID), name the decision-maker in the draft without claiming to set decision rights, show the destination and final draft, and call `create_item` only after explicit confirmation.

## Completion Criteria

The finished IPS names a single Decision-Maker, includes honest non-blaming self-ownership, proposes a concrete solution with DRIs and due dates, and has zero passive complaints masquerading as solutions.
