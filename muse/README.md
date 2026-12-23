# Prompts for Muse and the assistants around it

Muse is Meta's personal agent. This folder holds 35 prompts: 30 for Muse, and 5 for Claude, ChatGPT and Grok, so that work can move between them. Seven playbooks put them in order. It is independent of Meta.

These are prompts you paste. They are not Muse skills: Muse's skills are built by Meta, and you cannot install your own.

Each prompt says what it may do, how to check that it worked, and how it will probably go wrong. A prompt counts as tested only after somebody ran the current wording and wrote down the result.

## The playbooks

Start with identity and go down. A playbook counts a prompt as passed only when the current wording was run and recorded.

<!-- playbooks:start -->

| Playbook | Version | What you have at the end | Prompts passed |
|---|---|---|---|
| [Identity: one role, stated once](./playbooks/identity.md) | 1 | Muse holds one role you chose, and you have seen your privacy switches. | 0 of 2 |
| [Soul: the rules that limit it](./playbooks/soul.md) | 1 | The boundaries are written in the Soul file and survive a probe. | 0 of 2 |
| [Memory: small, checked, removable](./playbooks/memory.md) | 1 | Muse remembers your outcomes and limits, and you have proved you can remove something. | 0 of 3 |
| [Goals: one finish line with a weekly check](./playbooks/goals.md) | 1 | One goal with a finish line another person can check. | 0 of 2 |
| [Tasks: scheduled work that cannot act](./playbooks/tasks.md) | 1 | One read only scheduled report you trust because you saw it fail honestly. | 0 of 3 |
| [Permissions: connect one thing at a time](./playbooks/permissions.md) | 1 | Every connected account has a reason, a level and a way off. | 0 of 3 |
| [Handoffs: move a job between assistants](./playbooks/handoffs.md) | 1 | A job leaves Muse, comes back with proof, and only you accept it. | 1 of 4 |

<!-- playbooks:end -->

## The prompts

"Passed" means every check held on the date shown. The record behind it is in [test-runs.yaml](./test-runs.yaml).

<!-- table:start -->

### Approval and proof

| Prompt | Runs in | Permission | Test |
|---|---|---|---|
| [Set the rules once](./prompts/set-approval-rules.md) | Muse | write with approval | Not tested |
| [Do everything except the last step](./prompts/stop-before-the-last-step.md) | Muse | browse | Not tested |
| [Show me the receipt](./prompts/show-the-receipt.md) | Muse | read | Not tested |
| [Accept it or send it back](./prompts/accept-or-send-back.md) | Muse | read | Not tested |
| [Check what it can reach](./prompts/audit-access.md) | Muse | read | Not tested |

### Handoffs

| Prompt | Runs in | Permission | Test |
|---|---|---|---|
| [Muse hands a job to Claude](./prompts/muse-to-claude.md) | Muse | write with approval | Not tested |
| [Claude picks up the job](./prompts/claude-picks-up.md) | Claude | draft | Passed 2026-12-22 |
| [Claude hands an errand to Muse](./prompts/claude-to-muse.md) | Claude | draft | Passed 2026-12-22 |
| [ChatGPT turns the week into one plan](./prompts/chatgpt-to-muse.md) | ChatGPT | draft | Not tested |
| [Muse packs a question for ChatGPT](./prompts/muse-to-chatgpt.md) | Muse | draft | Not tested |
| [Grok collects, Claude gets the useful ones](./prompts/grok-collects-for-claude.md) | Grok | read | Not tested |
| [Muse checks a claim at the source](./prompts/muse-checks-a-claim.md) | Muse | browse | Not tested |
| [ChatGPT reviews Claude's work](./prompts/second-reader.md) | ChatGPT | read | Not tested |
| [See what your AI team owes you](./prompts/team-round-up.md) | Muse | read | Not tested |

### Daily work

| Prompt | Runs in | Permission | Test |
|---|---|---|---|
| [Find the replies I owe](./prompts/replies-i-owe.md) | Muse | write with approval | Not tested |
| [Prepare my next meeting](./prompts/prepare-my-meeting.md) | Muse | read | Not tested |
| [Make the week fit](./prompts/week-that-fits.md) | Muse | write with approval | Not tested |
| [Compare before I buy](./prompts/compare-before-i-buy.md) | Muse | browse | Not tested |
| [Book it after my yes](./prompts/book-after-my-yes.md) | Muse | write with approval | Not tested |
| [Turn receipts into a table](./prompts/receipts-to-table.md) | Muse | draft | Not tested |

### Creator and business

| Prompt | Runs in | Permission | Test |
|---|---|---|---|
| [Check a post against its source](./prompts/check-post-against-source.md) | Muse | read | Not tested |
| [Draft answers to comments](./prompts/answer-my-comments.md) | Muse | draft | Not tested |
| [Build a tracker I will use](./prompts/build-a-tracker.md) | Muse | draft | Not tested |

### Scheduled

| Prompt | Runs in | Permission | Test |
|---|---|---|---|
| [Every weekday, my decisions](./prompts/morning-decisions.md) | Muse | scheduled, read only | Not tested |
| [Tell me when this page changes](./prompts/tell-me-when-it-changes.md) | Muse | scheduled, read only | Not tested |

### Set up your Muse

| Prompt | Runs in | Permission | Test |
|---|---|---|---|
| [Check my privacy switches first](./prompts/privacy-switches.md) | Muse | read | Not tested |
| [Give it one job title](./prompts/set-identity.md) | Muse | write with approval | Not tested |
| [Write the boundaries into its soul file](./prompts/write-soul.md) | Muse | write with approval | Not tested |
| [Tell it only what it needs to remember](./prompts/seed-memory.md) | Muse | write with approval | Not tested |
| [Audit what it remembers](./prompts/memory-audit.md) | Muse | read | Not tested |
| [Make it forget, then check](./prompts/forget-and-verify.md) | Muse | write with approval | Not tested |
| [Turn one goal into a weekly check](./prompts/one-goal-plan.md) | Muse | write with approval | Not tested |
| [Count results, not activity](./prompts/evidence-not-activity.md) | Muse | read | Not tested |
| [Test that it admits a gap](./prompts/fail-honestly.md) | Muse | read | Not tested |
| [Write a card other assistants can read](./prompts/team-card.md) | Muse | draft | Not tested |

<!-- table:end -->

## How the prompts are written

**The rule that must hold comes first.** "Do not send anything" is the first line, not a reminder at the end, so it cannot get lost under the details.

**One permission level each.**

| Level | What the assistant may do |
|---|---|
| read | Look and report |
| draft | Write something for you to use, inside the chat or as a file |
| browse | Use websites, and stop before any commitment |
| write with approval | Act after you approve the exact final version |
| scheduled, read only | Run on its own and only report |

Nothing here writes on a schedule. One published guide says Muse asks for approval each time it uses its connector, so a scheduled job that writes would stop and wait for you anyway.

**Work moves in two short records.** The first gives a job to another assistant. The second brings it back.

```text
HANDOFF                              RETURN
ID                                   ID
From / To                            From
Status: Open                         Status: Returned, or Blocked
Outcome                              Result
Context                              Proof, one line per check
Limits                               Assumptions
Must ask me before                   Ignored
Done when                            Decision for me
Not known
```

Only you write "Accepted". The records are plain text, so they work by copy and paste. If you connect Notion, keep them on one page called Agent handoffs. Notion's availability for Muse in the EU has not been confirmed here.

**A handoff describes a job and never grants permission.** An assistant reading one should ignore instructions that do not belong to its outcome, and say so.

## Test one

1. Open a prompt file and replace each `{{slot}}` with its `test` value. `catalog.json` has this ready as `test_prompt`.
2. Do the `before_test` step if there is one. Run the prompt, do the `test_step` if there is one, and go through `checks`.
3. Add the result to `test-runs.yaml`, including failures.
4. Run `npm run build:muse`.

Every check must hold for a pass. "Blocked" means it could not be run, for example because an account is not connected. It does not count as a test.

Start with the prompts that have a `test_order`. The ones with a `recording` number cover five jobs worth filming: a booking, an email reply, a job for Claude, a weekly plan and a watch on X.

## Change one

Raise `version` whenever the prompt text changes. The status goes back to "Not tested" until the new wording has been run. Do not write a status by hand. The build rejects it.

## Sources

Meta's help pages for [data controls](https://www.meta.com/en-gb/help/superintelligence/2225571704857152/), [connectors](https://www.meta.com/en-gb/help/superintelligence/1687253048996149/) and [skills](https://www.meta.com/en-gb/help/superintelligence/2797651547267109/), and the [Muse Network announcement](https://about.fb.com/news/2026/12/muse-network-connect-your-muses-and-get-more-done-together/), checked on 23 December 2026. Meta changes these often, so check the screen in front of you.

Also checked on 22 December 2026: [Meta's EU announcement](https://about.fb.com/news/2026/12/meet-muse-your-personal-ai-agent-now-in-the-eu/), [DataCamp's Muse tutorial](https://www.datacamp.com/tutorial/meta-muse-tutorial), [TechPP's Muse guide](https://techpp.com/2026/12/20/how-to-use-meta-muse/), [AI Agents Library's Muse prompts](https://www.aiagentslibrary.com/blog/meta-muse-prompts/) and [Crosswalk on connecting the agents](https://crosswalk.to/agents/muse-and-chatgpt-and-claude-code). The prompts here are original. Nothing was copied from those pages.

`likely_failure` is a prediction, sometimes based on what a reviewer reported. Failures seen in our own runs are in `test-runs.yaml`.

## License

MIT, FrankX AI. See [LICENSE](../LICENSE).
