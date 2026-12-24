# OpenClaw & Hermes Setup (Always-On AI Chief of Staff)

Running `mochary-skills` inside an always-on agent like **OpenClaw** or **Hermes** turns single-shot audits into a proactive weekly executive operating rhythm delivered over WhatsApp, Telegram, or Slack.

## 1. Install the skills

```bash
git clone https://github.com/Mochary-Method/mochary-skills.git ~/mochary-skills

# OpenClaw
~/mochary-skills/bin/install --target openclaw

# Hermes
~/mochary-skills/bin/install --target hermes
```

To run a **team** meeting using Google Workspace, Slack and Linear without a Defacto account, invoke [setup-defacto](../skills/setup-defacto/SKILL.md). Install its [coordinator](../skills/setup-defacto/references/stack-mapping.md) separately. The personal schedules below do not send team reminders.

## 2. Optional: Connect MCP servers for live grounding & team sync

Add either or both MCP servers to your agent configuration:

- **Mochary Curriculum MCP** (live search & full-text fetch across Matt Mochary's living Google Docs):
  - Endpoint: `https://mcp.dfcto.com/mcp`
- **Defacto MCP** (read/write your team's live goals, issues, actions, pre-writes, and meetings):
  - Endpoint: `https://app.dfcto.com/mcp` (OAuth or personal `defacto_` token)

## 3. Enable weekly executive cron hooks

Copy any schedules from [`cron-templates.yaml`](cron-templates.yaml) into your OpenClaw or Hermes scheduler:

- **Sunday 18:00** — `ceo-weekly-cadence` (Energy Audit + Calendar Audit + Top Goal check for the week ahead)
- **Optional, not in the cron file:** 30 min before Exec Staff / 1:1s — `meeting-prep-async` or `magic-questions`
- **Post-meeting (daily 17:30)** — `meeting-waste-audit` on new transcripts
- **Friday 15:00** — `agreement-review` (close out overdue actions and send 3 appreciations)
