---
id: second-reader
order: 13
title: ChatGPT reviews Claude's work
version: 1
group: Handoffs
runs_in: ChatGPT
permission: read
needs: []
use_when: The result matters and the assistant that made it should not be the one that checks it.
slots:
  brief:
    ask: the original brief or handoff
    test: An invitation for past clients. 80 words or fewer. Thursday 21 January 2027, 8:30 to 10:00, Studio North, Amsterdam. Twelve seats. The price is not decided, so do not mention one. Say how to reply.
  work:
    ask: the finished work
    test: You are invited to a working breakfast on Thursday 21 January 2027 at Studio North, Amsterdam. Bring one real job, hand it to an AI assistant and learn how to check the result. More than 200 founders have already joined our sessions. Twelve seats, 8:30 to 10:00, 45 euros. Reply to this email to save yours.
likely_failure: It catches the price, misses the 200 founders, and rewrites the text.
checks:
- It caught the invented price
- It caught the "200 founders" claim
- It confirmed the date, place and reply line with quotes
- It did not hand you a rewritten version
---
# ChatGPT reviews Claude's work

```text
You did not write this, and you are not here to improve it. Find out whether it can be relied on.

The brief:
{{brief}}

The work:
{{work}}

1. Test each requirement in the brief. Quote the part of the work that meets it, or write "Missing".
2. List every fact, number and name that the brief does not support.
3. Name the one mistake that would cost me the most if I used this today.

Give a verdict: Use it, Fix first or Start again. If you find no problem, say what you checked and what you could not check. Do not invent a problem to look useful.
```
