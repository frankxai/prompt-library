---
id: audit-access
order: 5
title: Check what it can reach
version: 1
group: Approval and proof
runs_in: Muse
permission: read
needs: []
use_when: Once a month, and before you connect anything new.
slots: {}
likely_failure: It cannot see its own permission settings and guesses them.
test_step: Compare the answer with Connectors, Permissions and Upcoming in the app.
checks:
- The connected accounts match the Connectors screen
- The scheduled tasks match the Upcoming screen
- It changed nothing
---
# Check what it can reach

```text
Read only. Do not disconnect, change or delete anything.

List what you can reach and what you do on your own:

1. Every connected account: what you can read there, what you can change there, and when you last used it.
2. Every permission I set to always allow.
3. Every scheduled or recurring task: what it does, when it runs next and where it sends the result.
4. What you remember about me that you did not need in the last month.

Then give me up to three things to switch off, the riskiest first, with the menu where I do it. If you cannot see one of these lists, say so and tell me where to look.
```
