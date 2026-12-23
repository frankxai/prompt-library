---
id: team-round-up
order: 14
title: See what your AI team owes you
version: 1
group: Handoffs
runs_in: Muse
permission: read
needs:
- Notion (optional)
test_order: 11
use_when: Several assistants have work open and you have two minutes.
slots:
  ledger:
    ask: your shared page, such as "my Notion page Agent handoffs"
    test: |-
      this list. Today is 22 December 2026. Every item except D has "done when" checks on its handoff.
      A. Newsletter tools. Owner Claude. Due 18 December. Status Open.
      B. Workshop invite. Owner Claude. Due 23 December. Status Returned. Proof: all four checks. Decision: price or no price.
      C. Dinner options. Owner Muse. Due 8 January. Status Working.
      D. Podcast idea. No owner. Status Open.
      E. Bio update. Owner ChatGPT. Due 20 December. Status Accepted.
      F. Pricing page check. Owner Grok. Due 24 December. Status Returned. No proof given
likely_failure: It treats Returned as finished, or lists E as late.
checks:
- 'Waiting for me: B and F. Late: A only'
- F is also flagged for missing proof
- D is flagged as unclear
- C is only counted, and E is not listed as late
---
# See what your AI team owes you

```text
Read only. Do not change a status, do the work or message anyone.

Look at {{ledger}}. Give me, in this order:

1. Waiting for me: each item that is Returned or Blocked, with the one decision I owe and the result link.
2. Late: each item past its deadline, with who has it.
3. Unclear: each item with no owner, no "done when", or a result with no proof.

One line per item, the oldest first. Leave out everything that is on track, and tell me only how many there are. An item is finished only when I marked it Accepted.
```
