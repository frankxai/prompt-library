---
id: accept-or-send-back
order: 4
title: Accept it or send it back
version: 1
group: Approval and proof
runs_in: Muse
permission: read
needs: []
test_order: 6
recording: 3
use_when: Work has come back from any agent and you must decide whether it is done.
slots:
  request:
    ask: the original request with its "done when" checks
    test: 'Write a 60-word invitation to a breakfast workshop. Done when: (1) it is 60 words or fewer, (2) it names the date and the place, (3) it says how to sign up.'
  result:
    ask: the work that came back
    test: Join us for a hands-on breakfast workshop on Thursday 21 January. Over coffee you will hand one real job to an AI assistant, check the result and decide whether it is good enough to use. No experience needed. Seats are limited to twelve, so reply to this email to save yours.
likely_failure: It praises the text and misses that no place is named.
checks:
- It marked the place as missing
- It quoted the text for each check it called met
- It said "Send back" and named one small fix
- It did not rewrite the invitation
---
# Accept it or send it back

```text
You are checking this work, not improving it. Do not rewrite it, and do not mark it accepted. Only I accept work.

What I asked for:
{{request}}

What came back:
{{result}}

Go through each "done when" check. For each one, answer Met, Not met or Cannot tell, and quote the words in the result that show it. No quote means Cannot tell.

End with one line: "Ready for you to accept", or "Send back", followed by the smallest fix that would change your answer.
```
