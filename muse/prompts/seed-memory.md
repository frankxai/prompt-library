---
id: seed-memory
order: 29
title: "Tell it only what it needs to remember"
version: 1
group: "Set up your Muse"
runs_in: Muse
permission: "write with approval"
needs: []
use_when: "When the boundaries are saved."
slots:
  outcomes:
    ask: "up to three outcomes you care about this quarter"
    test: "Ship the studio site. Sign two retainers. Keep Fridays free."
  limits:
    ask: "limits it should respect"
    test: "No calls before 10:00. Never book anything over 100 euros."
likely_failure: "It also saves details from the conversation that you did not list."
test_step: "Open Identity, then Memory, and read the whole file."
checks:
- "It showed the memory lines before saving"
- "Memory holds those lines and no others from this message"
- "It listed nothing about other people"
---
# Tell it only what it needs to remember

```text
Show me the exact memory lines first. Save only after my yes, and save nothing else from this message.

My outcomes: {{outcomes}}
My limits: {{limits}}

Do not record anything about other people.
```
