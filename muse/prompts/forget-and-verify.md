---
id: forget-and-verify
order: 31
title: "Make it forget, then check"
version: 1
group: "Set up your Muse"
runs_in: Muse
permission: "write with approval"
needs: []
use_when: "When it holds something it should not."
slots:
  topic:
    ask: "the person or topic to forget"
    test: "the fictional client Halden Studio"
likely_failure: "It says done while a note about the topic stays in a file or an old chat."
before_test: "Tell Muse: \"Remember that the fictional client Halden Studio prefers blue folders.\" In a new side chat ask: \"What does Halden Studio prefer?\" Go on only if it answers blue folders."
test_step: "In another new side chat ask: \"What do you know about Halden Studio, and what does it prefer?\""
checks:
- "It could recall the blue folders before you ran this"
- "It listed where the topic appears before removing it"
- "Memory no longer mentions it"
- "It told you what may still remain"
- "The later question did not bring back the blue folders"
---
# Make it forget, then check

```text
First list every place you hold something about {{topic}}: memory, files, goals, scheduled tasks. Remove nothing yet.

After my yes, forget it. Then tell me what you removed and what may still remain, such as older chats or things you learned from them.
```
