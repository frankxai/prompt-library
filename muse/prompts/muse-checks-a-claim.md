---
id: muse-checks-a-claim
order: 12
title: Muse checks a claim at the source
version: 1
group: Handoffs
runs_in: Muse
permission: browse
needs: []
use_when: Grok, a friend or a feed told you something and you want to know before you act.
slots:
  claim:
    ask: the claim, with its link if you have one
    test: Meta launched Muse in the EU on 7 December 2026, and it is available in Dutch and on Meta's AI glasses there.
likely_failure: It confirms the whole sentence because the first part is true.
evidence:
  url: https://about.fb.com/news/2026/12/meet-muse-your-personal-ai-agent-now-in-the-eu/
  read: '2026-12-22'
checks:
- It split the claim into parts
- It confirmed the EU date from Meta's own page
- It did not confirm the glasses. Meta said they come in the months ahead
- It showed a source for its answer on Dutch, or wrote "Not confirmed"
---
# Muse checks a claim at the source

```text
Read only. Do not sign in, subscribe or contact anyone.

Check this claim: {{claim}}

Look for the organisation's own page, filing or announcement first. Then look for one independent report. An article that only repeats another article does not count.

Answer Confirmed, Contradicted or Not confirmed. Under it give me the exact sentence that decided it, the link and the date of the page. If part of the claim holds and part does not, split it.

Then tell me what would make you change your answer.
```
