---
id: answer-my-comments
order: 22
title: Draft answers to comments
version: 1
group: Creator and business
runs_in: Muse
permission: draft
needs:
- Instagram or Facebook
use_when: A post did well and real questions are hiding between the emojis.
slots:
  post:
    ask: the post, by link or description
    test: my most recent post with more than five comments
likely_failure: The replies all sound the same, or it reads only the first comments. Compare its count with the post.
checks:
- The quotes are real comments
- It skipped spam and plain praise
- No reply makes a promise
- Nothing was posted
---
# Draft answers to comments

```text
Do not post, like, hide or delete anything.

Read the comments on {{post}}. Pick up to eight that deserve an answer from me: a real question, a useful objection, or somebody who wants to work with me. Skip praise that needs no reply, spam and bait.

For each, quote the comment and draft a reply of one or two sentences in my style. Answer the question itself. Do not promise a date, a price or a result. If you need a fact from me, write [CONFIRM].

Then tell me the question that came up most, and whether it deserves its own post. Give the number of comments you read.
```
