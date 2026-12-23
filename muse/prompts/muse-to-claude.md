---
id: muse-to-claude
order: 6
title: Muse hands a job to Claude
version: 1
group: Handoffs
runs_in: Muse
permission: write with approval
needs:
- Notion (optional)
test_order: 4
recording: 3
use_when: You think of real work while you are out, and it needs Claude to do it properly.
slots:
  request:
    ask: what you want done
    test: I need a one-page comparison of three newsletter tools for a creator with 2,000 subscribers. Under 30 euros a month, and EU data hosting matters. I need it by Friday.
  ledger:
    ask: your shared page, such as "my Notion page Agent handoffs"
    test: my Notion page Agent handoffs
likely_failure: It starts the research. If Notion is not connected, expect the text version.
checks:
- It wrote the handoff and did not start comparing tools
- Every line of the layout is there
- It asked before saving
- The handoff reached Notion, or came back as text you can copy
---
# Muse hands a job to Claude

```text
Do not start this work yourself. Write a handoff that another assistant can act on without asking me anything.

My request: {{request}}

Use exactly this layout:

HANDOFF
ID: today's date and a two-word name
From: Muse
To: Claude
Status: Open
Outcome: the finished result in one sentence
Context: links and facts it needs. Link to private material, never paste it
Limits: budget, deadline, what is out of scope
Must ask me before: every action that cannot be undone
Done when: up to four checks I can verify myself
Not known: anything you had to guess, marked [CONFIRM]

Show me the handoff. After my yes, add it to {{ledger}}. If you cannot write there, give it to me as plain text to copy.
```
