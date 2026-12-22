---
id: claude-to-muse
order: 8
title: Claude hands an errand to Muse
version: 2
group: Handoffs
runs_in: Claude
permission: draft
needs: []
use_when: Claude has finished the plan and the last leg needs your phone, your calendar or a booking.
slots:
  work:
    ask: what is finished and what has to happen next
    test: 'The workshop is set for Thursday 21 January 2027, 8:30 to 10:00, at Studio North, Amsterdam. The budget is 400 euros, of which 260 is left. Two guests, Mara and Jonas, told me about a health issue and need step-free access. Next step: find out whether Studio North has step-free access and hold the time in my calendar.'
likely_failure: It packs both jobs into one long message, or passes on the guests' names.
test_step: Paste the message it wrote into Muse and see whether Muse can act on it.
checks:
- The message starts with a rule about what not to do
- Dates and times are written in full with a time zone
- It left out the guests' names and the health detail
- It is no longer than 150 words
---
# Claude hands an errand to Muse

```text
Turn the next step of this work into an errand for Muse, the assistant on my phone. It can use my email, my calendar and a web browser. It has not seen this conversation.

The work so far:
{{work}}

Write one message that I can paste into Muse. Put the rule that must hold first. Then give the outcome, the facts it needs, the limits, what it must show me before acting, and a check I can make when it is done.

One errand only. Aim for 110 words and never go over 150. Use full dates and times with the time zone, never "tomorrow". Leave out anything private that the errand does not need, and tell me what you left out.
```
