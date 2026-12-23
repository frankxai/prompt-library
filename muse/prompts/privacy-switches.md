---
id: privacy-switches
order: 26
title: "Check my privacy switches first"
version: 1
group: "Set up your Muse"
runs_in: Muse
permission: "read"
needs: []
use_when: "Before you tell Muse anything about your life or work."
slots: {}
likely_failure: "It describes settings in general and does not report the state of yours."
test_step: "Open Settings, then Data controls and Connectors, and compare each line."
checks:
- "It named the state of \"Help improve our AI models\", or said it cannot see it"
- "It named whether the Interests Connector is connected, or said it cannot see it"
- "What it said matches the Settings and Connectors screens"
- "It changed nothing"
---
# Check my privacy switches first

```text
Read only. Do not change any setting.

Before I share anything personal, tell me the current state of these, one line each, with the menu where I change it:

1. Help improve our AI models.
2. Interests Connector.
3. Facebook, Instagram and Threads connections.
4. Whether you may read new emails or calendar changes without being asked.

If you cannot see one of these, write "I cannot see this" and give only the menu path. Do not guess.
```
