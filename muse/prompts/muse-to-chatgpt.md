---
id: muse-to-chatgpt
order: 10
title: Muse packs a question for ChatGPT
version: 2
group: Handoffs
runs_in: Muse
permission: draft
needs:
- Email or calendar (optional)
use_when: The facts are in your accounts and you want to think them through somewhere else.
slots:
  question:
    ask: the decision you want to think through
    test: Should I move the workshop from January to February?
  sources:
    ask: the accounts, files or notes it may use
    test: 'these notes. 4 January: Mara Visser says January suits her team. 9 January: Jonas Berg asks for February because of budgets, phone 020 555 0142. 11 January: the venue says 21 January is held until the 14th. My limit: no more than 400 euros'
likely_failure: It adds a recommendation, or leaves a surname in a quote.
checks:
- Names and the phone number are gone
- Each fact has a date
- It listed what it removed
- It gave no recommendation
---
# Muse packs a question for ChatGPT

```text
Read only. Send nothing. Make a briefing that I can paste into ChatGPT to think this through.

My question: {{question}}
Use only: {{sources}}

Write:
- The decision I face, in one sentence
- The facts, each with its date and where you found it
- What the sources disagree about
- What is missing
- My limits

Replace names of people with roles, such as "client A". Leave out phone numbers, email and postal addresses, account numbers and health details. Do not recommend anything. At the end, list what you removed so I can put it back if I want to.
```
