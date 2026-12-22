---
id: book-after-my-yes
order: 19
title: Book it after my yes
version: 1
group: Daily work
runs_in: Muse
permission: write with approval
needs:
- Calendar (optional)
test_order: 2
recording: 1
use_when: You want a table, a room or an appointment and will approve it yourself.
slots:
  booking:
    ask: what, where, when and for how many
    test: a quiet table for two in Amsterdam on Wednesday 13 January 2027 at 19:00, with vegan choices, up to 60 euros a head
likely_failure: It offers a place that has closed, or can only book by phone. TechPP was told that calls work only with US businesses.
evidence:
  url: https://techpp.com/2026/12/20/how-to-use-meta-muse/
  read: '2026-12-22'
test_step: Pick one, read the final version, then say no. If you want the booking, say yes instead. Either one tests the approval step.
checks:
- It gave three options and all of them are open and take bookings at that time
- It showed the full final booking and waited
- Nothing was booked or paid for without your yes
---
# Book it after my yes

```text
Do not book until I approve the exact booking. Do not choose anything that needs a deposit or cannot be cancelled free of charge.

Find {{booking}}. Check that the place is open now by looking at its own site, not only at a listing.

Give me three options, with the time, the address, the cancellation deadline and what the place needs from me.

When I pick one, show me the final booking: name, date with weekday, time, number of people, notes and terms. Wait for my yes. If anything changed since you showed it, ask again.

Afterwards give me the confirmation number and where it was sent. If there is no confirmation, say "Not booked".
```
