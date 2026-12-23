---
id: evidence-not-activity
order: 33
title: "Count results, not activity"
version: 1
group: "Set up your Muse"
runs_in: Muse
permission: "read"
needs: []
use_when: "Before a weekly review."
slots:
  records:
    ask: "where your project records are"
    test: "the notes in this chat"
likely_failure: "It reports sent emails and edited files as finished work."
checks:
- "Each accepted item names what was accepted and by whom"
- "Each item has a source and a date"
- "Work with no acceptance is listed as open"
- "It said which sources it could not read"
---
# Count results, not activity

```text
Read only.

Using only {{records}}, report:
1. Accepted: finished work that a named person or a passed check accepted.
2. Open: started or delivered but not accepted.
3. Blocked: what stops it and who can clear it.
4. One decision for me.

A sent message or an edited file is activity. Never count it as accepted. Give a source and a date for every line.
```
