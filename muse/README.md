# Prompts for Muse and the assistants around it

Muse is Meta's personal agent. This folder holds 25 prompts: 20 for Muse, and 5 for Claude, ChatGPT and Grok, so that work can move between them. It is independent of Meta.

Each prompt says what it may do, how to check that it worked, and how it will probably go wrong. A prompt counts as tested only after somebody ran the current wording and wrote down the result.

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
2. Run it, do the `test_step` if there is one, and go through `checks`.
3. Add the result to `test-runs.yaml`, including failures.
4. Run `npm run build:muse`.

Every check must hold for a pass. "Blocked" means it could not be run, for example because an account is not connected. It does not count as a test.

Start with the prompts that have a `test_order`. The ones with a `recording` number cover five jobs worth filming: a booking, an email reply, a job for Claude, a weekly plan and a watch on X.

## Change one

Raise `version` whenever the prompt text changes. The status goes back to "Not tested" until the new wording has been run. Do not write a status by hand. The build rejects it.

## Sources

Checked on 22 December 2026: [Meta's EU announcement](https://about.fb.com/news/2026/12/meet-muse-your-personal-ai-agent-now-in-the-eu/), [DataCamp's Muse tutorial](https://www.datacamp.com/tutorial/meta-muse-tutorial), [TechPP's Muse guide](https://techpp.com/2026/12/20/how-to-use-meta-muse/), [AI Agents Library's Muse prompts](https://www.aiagentslibrary.com/blog/meta-muse-prompts/) and [Crosswalk on connecting the agents](https://crosswalk.to/agents/muse-and-chatgpt-and-claude-code). The prompts here are original. Nothing was copied from those pages.

`likely_failure` is a prediction, sometimes based on what a reviewer reported. Failures seen in our own runs are in `test-runs.yaml`.

## License

MIT, FrankX AI. See [LICENSE](../LICENSE).
