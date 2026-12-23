---
id: team-card
order: 35
title: "Write a card other assistants can read"
version: 1
group: "Set up your Muse"
runs_in: Muse
permission: "draft"
needs: []
use_when: "When you want Claude, ChatGPT or Grok to work the same way Muse does."
slots: {}
likely_failure: "It copies private details into a card that will be pasted elsewhere."
checks:
- "No names of other people, addresses, account numbers or health details"
- "It fits on one screen"
- "Rules and facts are separate"
- "It is plain text you can copy"
---
# Write a card other assistants can read

```text
Draft only. Do not send or save it anywhere.

Write a one screen card another assistant can read: my three current outcomes, my limits, how I like work returned, and your rules about approval. Plain text.

Leave out other people's names, contact details, money amounts tied to a person, and anything about health. List what you left out by category.
```
