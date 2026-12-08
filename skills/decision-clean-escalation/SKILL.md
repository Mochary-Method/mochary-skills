---
name: decision-clean-escalation
description: Resolve a stalled decision or cross-team disagreement using Matt Mochary's Decision-Making methods (Type 1 vs. Type 2, RAPID, Agree/Disagree & Commit) and Clean Escalation to the Apex Manager. Use when two leaders disagree, a decision goes in circles, or someone cannot commit.
---

# Decision-Making & Clean Escalation (Mochary Method)

Unblock stalled decisions and replace backchannel complaining ("dirty escalations") with Matt Mochary's Decision-Making and Clean Escalation protocols.

Read [references/rapid-and-clean-escalation.md](references/rapid-and-clean-escalation.md) before starting.

## Workflow

1. **Classify the decision & name the single Decision-Maker**
   - **Type 1 (one-way door / irreversible / company-betting):** CEO or senior exec is Decision-Maker; invest time in Method 2 or Method 3 for high buy-in.
   - **Type 2 (two-way door / reversible):** Push Decision-Maker down to the closest DRI; move fast (Method 1 or 2).
   - Pick the buy-in level intentionally from Matt's 3 Methods (Announce vs. Written Straw Man vs. Blank-Slate Brainstorm + Async Proposal).

2. **Check if this is a Dirty Escalation**
   - If one leader is complaining to the CEO/manager about another leader behind their back: **stop the dirty escalation** and switch to **Clean Escalation**.
   - Identify the **Apex Manager** (the lowest manager with hire/fire authority over *both* parties—not automatically the CEO).

3. **Build the Decision or Clean Escalation Artifact**
   - **For a stuck team decision (RAPID / IPS):** Name `Recommend`, `Agree`, `Perform`, `Input`, and the single `Decide` owner; capture written positions and explicit team reactions (`Agree & Commit`, `Disagree & Commit`, or `Disagree & Don't Commit`—which triggers immediate escalation, never silent sabotage).
   - **For a Clean Escalation:** Draft the **joint brief** for the Apex Manager containing:
     1. Confirmation that Party A and Party B already attempted direct resolution.
     2. **Neutral shared problem statement** both sides agree is fair.
     3. **Party A's written position + proposed solution** (facts, trade-offs, actions).
     4. **Party B's written position + proposed solution**.
     5. **Decision Meeting Protocol:** Both read silently → Apex Manager asks clarifying questions → Apex Manager decides *or* invokes **at most one mulligan** (naming exact missing info, DRI, and second meeting date where a final decision is mandatory).

4. **Optionally sync to Defacto**
   - If Defacto MCP is connected, offer to create or update the Issue with the explicit Decision-Maker and written positions (`create_item` / `add_item_comment`, after confirmation).

## Completion Criteria

One explicit Decision-Maker (or Apex Manager) is named, both sides' positions are represented neutrally without dirty-escalation blame, and the output specifies the exact decision date and commitment check.
