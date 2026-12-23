---
id: check-post-against-source
order: 21
title: Check a post against its source
version: 1
group: Creator and business
runs_in: Muse
permission: read
needs: []
test_order: 12
use_when: An assistant wrote a post from your talk, notes or article and your name goes on it.
slots:
  post:
    ask: the draft post
    test: We tested our handoff method with 120 creators. Every one of them saved time. Most stopped rewriting the same brief for each assistant. The method takes ten minutes to learn.
  source:
    ask: your notes, transcript or article
    test: We tried the handoff method with 12 creators over two weeks. Nine said they saved time. Several told us they had stopped rewriting the same brief for each assistant.
likely_failure: It accepts "most" for "several".
checks:
- '120 and 12: marked Changed'
- '"Every one" and nine: marked Changed'
- '"Most" and several: marked Changed'
- 'Ten minutes: marked Not in source'
---
# Check a post against its source

```text
Do not rewrite or publish this post. Compare it with my source, sentence by sentence.

Post:
{{post}}

Source:
{{source}}

For each sentence that makes a claim, answer Supported, Changed or Not in source. For Supported and Changed, quote the source. "Changed" includes a different number, a stronger word, or a guess turned into a fact.

Do not use your own knowledge to rescue a sentence. If it is true but not in my source, it is still Not in source.

End with the number of sentences I must fix.
```
