---
id: tell-me-when-it-changes
order: 25
title: Tell me when this page changes
version: 1
group: Scheduled
runs_in: Muse
permission: scheduled, read only
needs: []
use_when: You keep checking the same page for a price, a date or a rule.
slots:
  page:
    ask: the page address
    test: https://platform.muse.ai/terms
  often:
    ask: how often, such as "weekday"
    test: weekday
  what:
    ask: the one thing you care about
    test: what a company may say about working with Muse
  end:
    ask: an end date
    test: 31 March 2027
likely_failure: It reports small layout changes, or goes silent because a run failed.
test_step: Compare the baseline with the page. Look for the task under Upcoming.
checks:
- The baseline matches the page word for word
- Upcoming shows the right frequency
- It runs without a tap from you
- It stayed quiet while nothing changed
---
# Tell me when this page changes

```text
This task only reads. Do not sign in, fill in forms or contact anyone.

Check {{page}} every {{often}}. I care about one thing: {{what}}

Right now, save what the page says about it, word for word, with today's date. Show it to me. That is the baseline.

On each check, compare with the last saved version. If it changed, send me the old words, the new words, the link and what it means for me in one sentence. If it did not change, stay quiet.

If the page does not load three times in a row, tell me once. On the first day of each month, tell me that you are still watching. Stop on {{end}}.
```
