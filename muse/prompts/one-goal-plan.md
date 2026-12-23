---
id: one-goal-plan
order: 32
title: "Turn one goal into a weekly check"
version: 1
group: "Set up your Muse"
runs_in: Muse
permission: "write with approval"
needs: []
use_when: "When you have one outcome that matters this month."
slots:
  goal:
    ask: "the goal"
    test: "Sign two studio retainers by the end of March"
  day:
    ask: "the day and time for the check"
    test: "Friday 15:00"
likely_failure: "It builds a long plan and starts research or outreach on its own."
test_step: "Look under Goals and Upcoming."
checks:
- "The goal appears in the Goals tab"
- "The check appears under Upcoming at the right time"
- "The finish line can be checked by someone else"
- "It did not contact anyone"
---
# Turn one goal into a weekly check

```text
Plan only. Do not contact anyone and do not start research.

My goal: {{goal}}

Give me: the finish line as something another person can check, the next three moves with who does each, and the one thing that would make you say the goal is off track.

After my yes, save the goal and check in every {{day}} with at most five lines.
```
