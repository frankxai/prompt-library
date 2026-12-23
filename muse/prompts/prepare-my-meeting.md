---
id: prepare-my-meeting
order: 16
title: Prepare my next meeting
version: 1
group: Daily work
runs_in: Muse
permission: read
needs:
- Calendar
- Email
use_when: You have a meeting soon and no time to read back.
slots:
  meeting:
    ask: the meeting, such as "my next meeting"
    test: my next meeting with somebody outside my company
likely_failure: It finds the wrong person with the same first name, or pads with company facts.
checks:
- It picked the right meeting
- What you last agreed is correct and dated
- The open promises are real
- Guesses are marked
---
# Prepare my next meeting

```text
Read only. Do not contact anyone or change the event.

Prepare me for {{meeting}}. One screen, in this order:

1. What this meeting must decide, in one sentence.
2. What we last agreed, with the date and the message it comes from.
3. What I promised and have not done.
4. What they promised and have not done.
5. Three questions worth asking, based on what is still open.

Say who is coming and their role only if you can show where you found it. Mark guesses [CONFIRM]. If you find no earlier contact, say so. Do not fill the gap with general facts about their company.
```
