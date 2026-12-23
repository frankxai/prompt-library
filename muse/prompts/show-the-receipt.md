---
id: show-the-receipt
order: 3
title: Show me the receipt
version: 1
group: Approval and proof
runs_in: Muse
permission: read
needs: []
test_order: 9
use_when: Muse says a job is finished and you want proof before you rely on it.
slots:
  which_job:
    ask: the job, such as "the last task"
    test: the last task you did for me
likely_failure: It writes a tidy story that leaves out failed attempts. Only the activity log settles it.
test_step: Open the activity log and compare it with the receipt.
checks:
- The sites and accounts match the activity log
- Outside changes are listed, or it wrote "Nothing changed"
- It listed what it skipped
---
# Show me the receipt

```text
Read only. Do not redo or fix anything.

Give me a receipt for {{which_job}}. Build it from your activity log, not from memory.

1. What I asked for, in one line.
2. What you did, in order, with times.
3. Every site, account and file you opened.
4. Everything that changed outside this chat: sent, saved, booked, edited or deleted. If nothing changed, write "Nothing changed".
5. Each claim in your result that I should check, with a link to where it came from.
6. What you skipped or could not do.

If the log does not show something, say that it does not.
```
