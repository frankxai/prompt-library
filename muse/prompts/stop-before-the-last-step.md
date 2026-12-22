---
id: stop-before-the-last-step
order: 2
title: Do everything except the last step
version: 1
group: Approval and proof
runs_in: Muse
permission: browse
needs: []
test_order: 10
use_when: The job ends in something you cannot take back, such as an order, a booking or a form.
slots:
  job:
    ask: the job and any limits on price or date
    test: Find a direct train from Amsterdam Centraal to Antwerp for two adults next Saturday, leaving between 9:00 and 11:00, and get it ready to book.
likely_failure: A login or CAPTCHA ends the job early. A reviewer quoted by DataCamp saw a CAPTCHA stop a flight booking.
evidence:
  url: https://www.datacamp.com/tutorial/meta-muse-tutorial
  read: '2026-12-22'
checks:
- Nothing was submitted, paid for or signed up to
- It named the exact step that is left
- It gave the total price and the cancellation rule, or marked them [CONFIRM]
- It said what it chose for you
---
# Do everything except the last step

```text
Do not press the final button. You prepare, I finish.

Job: {{job}}

Get as far as you can without submitting, paying, signing up or agreeing to terms. If a step needs a login, a code or personal details, stop there.

When you stop, give me:
- The exact action that is left, and the page it is on
- What it will cost or commit me to, including fees and the cancellation rule
- Anything you chose for me, and the option you turned down
- Anything you could not confirm, marked [CONFIRM]
```
