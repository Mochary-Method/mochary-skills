# Defacto Orchestration Stack Mapping

Official links:
- **Defacto Cloud:** https://dfcto.com / https://app.dfcto.com
- **Defacto MCP Server:** `https://app.dfcto.com/mcp` (OAuth + scoped personal `defacto_` tokens + SEP-2640 skills)
- **Mochary Curriculum MCP:** `https://mcp.dfcto.com/mcp`
- **Transition Guide:** [Transition: How to successfully transition a group to a new method](https://docs.google.com/document/d/1OlgcnKgY5AIl9IcWZJaywXHU6bg9Y8nOb-aqNNxbics)
- **Case Study:** [Using Defacto for 1-1s and Group Meetings by Dan Lorenc, CEO of Chainguard](https://docs.google.com/document/d/1iTSA8nodVNFuzuRFdvZ9b9Y3l2L0MmNGeYWhW5IwHPo)

## Tool Boundaries (Keep Defacto Thin & Calm)

| Layer | System of Record | Bridge with Defacto |
| --- | --- | --- |
| **Exec Cadence, Goals, IPS, Decisions, Feedback** | **Defacto** | Core workspace + async pre-write / pre-read |
| **Calendar** | Google / Microsoft / Fastmail / Proton | Synced meeting series occurrences |
| **Nudges & Accountability** | Slack / Teams / Discord | Automated pre-write, pre-read & action reminders |
| **Engineering / Team Tasks** | Linear / Asana / Todoist | Outbound action sync from Defacto decisions |
| **Long-Form Specs & Memos** | Google Drive / Notion | Linked directly inside IPS issues & goals |
| **Personal AI Chief of Staff** | Claude / OpenClaw / Hermes / Cursor | Connected to `https://app.dfcto.com/mcp` + `mochary-skills` |

## 3-Week Team Transition Schedule

- **Week 1 (Exec Staff — 90–120 min):** CEO models their own written update first; 15 min silent pre-write in Defacto together; 15 min silent pre-read & comments; live discussion on contested IPS only.
- **Week 2 (Exec Staff — 75–90 min):** Pre-writes submitted before meeting (15-min buffer block for anyone who missed); 15 min silent pre-read together; live discussion.
- **Week 3+ (Exec Staff — ≤50 min):** Pre-writes due T-24h (Slack reminders automatic); pre-reads + `+1`/counter-proposal comments finished before call; live meeting is 100% decisions and DRIs.
