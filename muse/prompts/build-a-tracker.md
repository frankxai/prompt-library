---
id: build-a-tracker
order: 23
title: Build a tracker I will use
version: 1
group: Creator and business
runs_in: Muse
permission: draft
needs: []
use_when: You keep asking the same question, and a small tool inside Muse would answer it.
slots:
  question:
    ask: the question you ask every week
    test: Which partner applications are waiting for me and which are waiting for them?
likely_failure: A later change wipes your entries.
test_step: Add a row, close the app, open it again, then ask Muse to add one more field.
checks:
- It showed the plan and waited
- Your row was still there after you reopened it
- Your row survived the new field
- Example rows are marked
---
# Build a tracker I will use

```text
Do not build yet. First show me the plan.

I want a Space that answers this question at a glance: {{question}}

Plan: the one thing I see first, the fields, where each value comes from, and what I update by hand. Six fields at most. Leave out charts unless they answer the question.

After my yes, build it with three example rows that are clearly marked as examples. Then add, change and delete one row yourself, and tell me whether it worked.

When I ask for changes later, keep my existing entries. If a change would lose data, tell me first.
```
