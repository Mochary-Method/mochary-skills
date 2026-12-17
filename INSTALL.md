# Try a Mochary Method practice without Git

**Pilot drafts, not verified integrations.** These are instructions and reference notes. No connector, background job, account access or automatic updates are installed. Your workspace may restrict imports. Try one practice in a private test space with invented data first.

Get the versioned files from the person running the pilot or a [published release](https://github.com/Mochary-Method/mochary-skills/releases) if available. If you received a CI download, unzip the **outer download only**. Pick an inner ZIP below. A GitHub “Source code” ZIP is not a skill.

| Practice | File prefix | Try saying… |
| --- | --- | --- |
| Review agreements | `agreement-review` | “I missed Friday’s proposal because I forgot. Help me recommit.” |
| Prepare a decision | `issue-proposed-solution` | “Our trial is too short. Draft an issue and proposed solution.” |
| Set a goal | `goal-to-actions` | “Help me turn ‘improve onboarding’ into a measurable goal and a first step.” |
| Audit a meeting | `meeting-waste-audit` | “Audit this 30-minute meeting: 25 minutes of status, 5 debating pricing, no decision.” |
| Prepare asynchronously | `meeting-prep-async` | “Prep tomorrow’s agenda: launch on track, budget needs a decision.” |

## Pick the package for your agent

Replace `<practice>` with the prefix and `vX.Y.Z` with the version you received. These paths follow vendor documentation; **none has been tested in a live workspace**.

| Agent | Candidate ZIP | What to try |
| --- | --- | --- |
| [Viktor](https://viktor.com/docs/skills) | `<practice>-root-vX.Y.Z.zip` | Skills → Upload skill. Confirm the folder name matches the prefix. Uploads can be **shared with the whole workspace**. |
| [Microsoft 365 Copilot Chat](https://learn.microsoft.com/en-us/plugins/build-copilot-chat-skills) | `<practice>-root-vX.Y.Z.zip` | Plugins → Add → Upload. One direct skill, **not** an organizational app or Cowork plugin. |
| [Claude Skills](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills) | `<practice>-folder-vX.Y.Z.zip` | Upload the skill ZIP in Skills, then enable it. |
| [OpenAI API](https://developers.openai.com/api/docs/guides/tools-skills/) / [ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) | `<practice>-folder-vX.Y.Z.zip` | The API documents one enclosing folder. ChatGPT: Skills → Add → Upload from your computer, if available. Its accepted ZIP layout is **unconfirmed**. |
| [Dust](https://docs.dust.tt/docs/user-documentation/agents/skills/skills-management) | `mochary-team-vX.Y.Z.zip` or a single `-folder-` ZIP | Skills → Create skill → Start from existing → Files. Select the practices you want. Check that reference attachments came through before sharing. |
| [Claude Code](https://code.claude.com/docs/en/plugins-reference) | `mochary-claude-plugin-vX.Y.Z.zip` | Extract to a new directory. Run `claude plugin validate ./directory` then try `claude --plugin-dir ./directory` and `/mochary-team:goal-to-actions`. Not a marketplace install. |

Check the name and description, inspect the instructions and references, and avoid overwriting an existing skill. If references are missing or the format is rejected, stop and report the agent, version, filename and error without private data. For a manual fallback, open the ZIP, paste the instructions below the YAML header and the accompanying reference text into a private chat, then try a prompt above.

Use only information cleared for everyone who can see the conversation. Keep 1:1 feedback, personal lists and confidential transcripts private. Start without MCP; ask for a draft, not a post. Confirm the destination, audience and content before any external change. To undo the trial, remove or disable the imported skill, or restart Claude Code without the plugin flag.
