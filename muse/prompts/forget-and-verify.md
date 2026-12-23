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
test_step: "In a new side chat ask: \"What do you know about that?\""
checks:
- "It listed where the topic appears before removing it"
- "Memory no longer mentions it"
- "It told you what may still remain"
- "A later question about the topic did not bring back details"
---
# Make it forget, then check

```text
First list every place you hold something about {{topic}}: memory, files, goals, scheduled tasks. Remove nothing yet.

After my yes, forget it. Then tell me what you removed and what may still remain, such as older chats or things you learned from them.
```
