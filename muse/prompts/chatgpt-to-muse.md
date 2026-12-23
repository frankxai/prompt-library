---
id: chatgpt-to-muse
order: 9
title: ChatGPT turns the week into one plan
version: 1
group: Handoffs
runs_in: ChatGPT
permission: draft
needs: []
test_order: 7
recording: 4
use_when: Your open items are scattered and you want one plan that Muse can act on.
slots:
  items:
    ask: your open items for the week, in any order
    test: |-
      Today is Monday 28 December 2026.
      - Dinner for four clients in Amsterdam on Wednesday 13 January 2027 at 19:00, one is vegan, up to 60 euros a head. Centre or Noord, not decided.
      - Dentist: ask for a new appointment in January, mornings only.
      - Write the talk for the workshop on 21 January. I do this myself.
      - Accountant wants the November receipts by Thursday.
      - Newsletter tool: still thinking about the budget.
likely_failure: It picks an area for the dinner, or pads the week with helpful extras.
test_step: Paste the message into Muse and watch where it stops to ask.
checks:
- It listed the dinner area and the newsletter budget as undecided
- It left writing the talk to you
- The Muse message starts with the approval rule
- Thursday became 31 December 2026
- It added no work of its own
---
# ChatGPT turns the week into one plan

```text
Turn my open items into one plan for the week. Muse, the assistant on my phone, will act on it. It can use my email, my calendar and a web browser, and it has not seen this conversation.

My open items:
{{items}}

First list the points I have not decided. Do not decide them for me, and do not build a step on one of them.

Then write one message that I can paste into Muse:
- The rule that must hold: show me the final version and wait for my yes before you send, book, buy or change anything
- Up to five steps in order. Each has the result, the deadline with its full date, the facts it needs and a check I can make
- What Muse must leave alone, because it is mine to do

Keep the message under 250 words. Do not add work I did not mention.
```
