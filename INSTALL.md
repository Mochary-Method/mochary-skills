# Try a Mochary Method practice with your AI assistant

Each skill gives your assistant instructions and notes for one task, such as turning a goal into a plan. It doesn’t connect to your accounts by itself, run in the background or update itself.

**These are pilot drafts.** The steps below follow each provider’s instructions, but no one has tested them in a live workspace. Your workspace may not allow uploads.

## 1. Pick one practice

Note the start of the filename for the practice you want. Save the example for your first chat.

| Practice | Filename starts with | Try saying |
| --- | --- | --- |
| **Agreement Review** (review overdue commitments) | `agreement-review` | “I promised to send a proposal on Friday and forgot. Help me make a new commitment.” |
| **Issue and Proposed Solution (IPS)** (prepare a decision) | `issue-proposed-solution` | “I think our trial is too short. Help me write up the problem and propose a change.” |
| **Goal to Actions** (set a goal and first steps) | `goal-to-actions` | “We want to improve onboarding. How can we measure progress, and what should we do first?” |
| **Meeting Waste Audit** (spot wasted meeting time) | `meeting-waste-audit` | “We spent 25 minutes on updates and 5 debating prices. We made no decision. What could we do differently?” |
| **Async Meeting Prep** (prepare for a meeting in writing) | `meeting-prep-async` | “Draft an agenda for tomorrow. The launch is on track, but we need a decision on the budget.” |

## 2. Get the files

Find your assistant in step 3 to see which file you need. Then download it from [GitHub Releases](https://github.com/Mochary-Method/mochary-skills/releases). If someone at your company is running the pilot, ask them which version to use. Skip the ZIP called **Source code**. It isn’t a skill.

If you get one download containing several ZIPs, unzip **only the outer download**. Leave the ZIP you plan to upload intact.

## 3. Find your assistant and try the skill privately

Match `<practice>` to the middle column in step 1 and `vX.Y.Z` to the version you received. For example, to set a goal in Claude Skills, look for `goal-to-actions-folder-vX.Y.Z.zip` with your version number in place of `vX.Y.Z`.

Use a private test space. To look inside a ZIP before you import it, open a copy (the instructions are in `SKILL.md`). Check the skill’s name and description, read the instructions and reference notes, and make sure you won’t replace an existing skill.

### Viktor or Microsoft 365 Copilot Chat

Choose `<practice>-root-vX.Y.Z.zip`.

- **[Viktor](https://viktor.com/docs/skills):** Uploads can be **shared with the whole workspace**. Check who can see the skill before you upload. Go to **Skills → Upload skill** and check that the folder name matches the file prefix in step 1.
- **[Microsoft 365 Copilot Chat](https://learn.microsoft.com/en-us/plugins/build-copilot-chat-skills):** Go to **Plugins → Add → Upload**. Upload one skill directly, not an organizational app or a Cowork plugin.

### Claude Skills, ChatGPT, OpenAI API or Dust

Choose `<practice>-folder-vX.Y.Z.zip`.

- **[Claude Skills](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills):** Open **Skills**, upload the ZIP and enable the skill.
- **[ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt):** If available, choose **Skills → Add → Upload from your computer**. We haven’t confirmed which ZIP layout ChatGPT accepts. If ChatGPT rejects the upload, stop and report it.
- **[OpenAI API](https://developers.openai.com/api/docs/guides/tools-skills/):** Use the ZIP with all the skill files inside one folder, as described in the API guide.
- **[Dust](https://docs.dust.tt/docs/user-documentation/agents/skills/skills-management):** Use this ZIP for one practice or `mochary-team-vX.Y.Z.zip` for several. Choose **Skills → Create skill → Start from existing → Files**. Select the practices you want. Before sharing, check that the reference files came through.

### [Claude Code](https://code.claude.com/docs/en/plugins-reference): `mochary-claude-plugin-vX.Y.Z.zip`

This is a local test, not a marketplace install. Extract the plugin ZIP into a new folder called `directory`. Run `claude plugin validate ./directory`, then `claude --plugin-dir ./directory`. In Claude Code, try `/mochary-team:goal-to-actions`.

## 4. Try an example

Start in a private chat with made-up information and no connections to other tools (MCP). Try the example from step 1. Ask for a draft, not a post.

Leave out private feedback, personal lists and confidential transcripts. Start with made-up notes; use a real transcript only when everyone who can see the chat is allowed to see it. Before anything is posted or changed, **review the exact content, confirm where it will go and check who will see it**.

## If the upload fails or files are missing

Stop the import and tell whoever is running the pilot at your company, or [report it on GitHub](https://github.com/Mochary-Method/mochary-skills/issues). Say which assistant and version you used, the filename, and the error message or the files that were missing. GitHub reports are public, so leave out private information.

You can still try the practice by hand. Open the skill ZIP, or [the skill’s folder on GitHub](https://github.com/Mochary-Method/mochary-skills/tree/main/skills), and find `SKILL.md`. Skip the header between the first two `---` lines. Paste the instructions that follow and the text of the reference files into a private chat, then try your example.

## To remove the skill

Disable or remove the skill you imported. For Claude Code, restart without `--plugin-dir`.
