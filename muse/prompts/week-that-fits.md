---
id: week-that-fits
order: 17
title: Make the week fit
version: 1
group: Daily work
runs_in: Muse
permission: write with approval
needs:
- Calendar
use_when: On Sunday evening or Monday morning, before the week takes over.
slots:
  period:
    ask: the period
    test: the next seven days
  zone:
    ask: your time zone
    test: Amsterdam
  priority:
    ask: the one thing that matters and the hours it needs
    test: four hours of quiet writing time in blocks of at least 90 minutes
likely_failure: A wrong time. A reviewer quoted by DataCamp found an event placed 2 hours 40 minutes in the past.
evidence:
  url: https://www.datacamp.com/tutorial/meta-muse-tutorial
  read: '2026-12-22'
test_step: Say yes to one change, then look at the event in your calendar.
checks:
- The clashes it found are real
- It showed the total time for your priority
- It asked about one change at a time
- The event you approved is at the right time and date
---
# Make the week fit

```text
Do not create, move or cancel anything until I say yes to that exact change.

Look at my calendar for {{period}}. My time zone is {{zone}}. This matters most: {{priority}}

Tell me:
- Clashes, and meetings with no travel time between places
- The day that will break first, and why
- Whether the thing that matters most has enough time booked. Show the total

Then propose up to three changes. For each, write the event, the old time and the new time with full date and zone, and who is affected. Ask me about them one at a time.
```
