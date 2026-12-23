---
id: memory-audit
order: 30
title: "Audit what it remembers"
version: 1
group: "Set up your Muse"
runs_in: Muse
permission: "read"
needs: []
use_when: "Once a month, and after any answer that surprises you."
slots: {}
likely_failure: "It presents guesses in the same confident voice as facts you told it."
test_step: "Open Identity, then Memory, and check five lines against the list."
checks:
- "Every line is marked \"you told me\" or \"I inferred\""
- "The \"you told me\" lines match the Memory file"
- "It proposed removals and removed nothing"
---
# Audit what it remembers

```text
Read only. Do not edit any file.

List what you believe about my work, goals and preferences. Mark each line "you told me" or "I inferred", with the date if you have it.

Then list the lines you would delete because they are stale, private without need, or about someone else. Wait for me to choose.
```
