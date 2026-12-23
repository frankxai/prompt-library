---
id: grok-collects-for-claude
order: 11
title: Grok collects, Claude gets the useful ones
version: 1
group: Handoffs
runs_in: Grok
permission: read
needs: []
test_order: 8
recording: 5
use_when: Something is moving on X and you want Claude to work from the posts that matter.
slots:
  topic:
    ask: the topic
    test: connectors for Meta's Muse assistant
  window:
    ask: a period, such as "48 hours"
    test: 7 days
  decision:
    ask: the decision it affects
    test: which connector my company should build first
likely_failure: A link that does not exist or does not support its sentence.
test_step: Open every link in the handoff, then paste it into Claude with "Claude picks up the job".
checks:
- Every link opens and shows what the line claims
- The posts are originals from the right period
- It chose three or fewer and said why they matter
- Unconfirmed claims are marked
---
# Grok collects, Claude gets the useful ones

```text
Read only. Do not post, reply, like or follow anyone.

Collect ten posts on X about {{topic}} from the last {{window}}. Original posts only, no reposts. If you find fewer than ten, show fewer and say so.

For each: the account, the date, a link, what it says in one sentence, and whether the author is the company itself, a reporter, a user or a seller.

Then choose the posts that could change this decision: {{decision}}. Three at most. For each, name a source outside X that confirms it, with a link, or write "Nobody yet". If no post matters, write "Nothing to hand over" and stop.

Put the chosen posts in this layout:

HANDOFF
ID: today's date and a two-word name
From: Grok
To: Claude
Status: Open
Outcome: what Claude should make from these posts, in one sentence
Context: the chosen links, each with its one sentence and its confirmation
Limits: use only these posts and their sources
Must ask me before: publishing or contacting anyone
Done when: up to three checks I can verify myself
Not known: anything unconfirmed, marked [CONFIRM]
```
