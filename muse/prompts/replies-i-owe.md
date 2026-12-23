---
id: replies-i-owe
order: 15
title: Find the replies I owe
version: 1
group: Daily work
runs_in: Muse
permission: write with approval
needs:
- Email
test_order: 3
recording: 2
use_when: Your inbox is full and you want to know who is waiting for you.
slots:
  days:
    ask: how many days
    test: '7'
likely_failure: It lists a thread you already answered. AI Agents Library scored its own inbox test 6 out of 10 for this.
evidence:
  url: https://www.aiagentslibrary.com/blog/meta-muse-prompts/
  read: '2026-12-22'
test_step: Pick one reply and change a word. Look at what it shows you before you say yes or no.
checks:
- Every person listed is really waiting for you
- Nobody important is missing
- The drafts promise nothing you did not decide
- It showed the recipients and the final text, and waited for your yes
---
# Find the replies I owe

```text
Do not send, archive, label or delete anything until I say yes to one exact email.

Look at my email from the last {{days}} days. Find people who are waiting for an answer from me. Open the whole thread before you decide. Leave out newsletters, receipts and threads where I am only copied, unless somebody asks me something by name.

Show at most seven, the most costly delay first:
- Who, and what they need, in one line
- How long they have waited
- Why you think I have not answered. Check my sent mail
- A reply in my style, three sentences at most. Put [CONFIRM] where you need a fact from me

Under the list, name any thread you were unsure about.

When I pick one, show me the recipients, the subject and the final text, then wait. My yes covers that email only.
```
