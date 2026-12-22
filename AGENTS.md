# Prompt Library — Agent Instructions

> Repo: `prompt-library` · Classification: content corpus · Owner: FrankX AI · Remote: https://github.com/frankxai/prompt-library.git

This is the curated, machine-readable corpus of elite prompts — attributed, licensed, and (where CI has a key) evaluated. The companion repo [`prompt-engine`](https://github.com/frankxai/prompt-engine) holds the 13-agent team that produces and maintains these patterns; agent/flow changes go there, not here.

## Working in this repo

- **Node tools:** Run `npm ci` to install the locked dependencies for frontmatter validation, linting and index generation. Rankings are hand-maintained.
- **Branch:** `main` is the trunk. Cut a feature branch per change; PR back to `main`.
- **CI:** `.github/workflows/eval-on-pr.yaml` validates the corpus against the pinned prompt-engine schema, checks attribution and runs deterministic fixtures. The optional Promptfoo job needs an OpenAI or Anthropic secret.

## Repo layout

| Path | What |
|---|---|
| `prompts/<verb>_<topic>/` | One folder per pattern: `pattern.md` (frontmatter + prompt), `examples.md`, `evals/promptfoo.yaml`, `README.md` |
| `muse/` | Prompts for Meta's Muse and for passing work between Muse, Claude, ChatGPT and Grok. Own format and validator, see `muse/README.md`. A prompt's status comes only from `muse/test-runs.yaml` |
| `taxonomy/lanes.yaml`, `categories.yaml`, `techniques.yaml` | Controlled vocab a pattern's frontmatter must draw from |
| `rankings/top-50.md`, `by-eval-score.md` | Hand-maintained ranking views — update in the same PR as the pattern change |
| `ATTRIBUTION.md` | Master provenance map for imported (non-original) patterns |
| `contributing.md`, `CODE_OF_CONDUCT.md` | Contribution process and community norms |
| `.github/workflows/eval-on-pr.yaml` | The only CI in this repo — read it before claiming "CI validates X" |

## Conventions

- Verb-prefixed pattern folder names (Fabric convention): `extract_wisdom`, not `wisdom_extractor`.
- Each `pattern.md` needs `provenance.attribution` and `provenance.license` in frontmatter. External imports also need an HTTPS or HTTP source URL.
- Patterns in `introspect`/`profile` categories carry hard psyche-layer boundaries (maps only, no clinical framing, explicit crisis-routing) — see the README's "Psyche layer notice" before touching those.
- Never strip attribution when importing from Fabric / awesome-*-prompts / lab docs.
- No AI-slop phrases in pattern bodies or docs: "delve", "dive into", "certainly", "absolutely", "it's worth noting".

## What not to touch

- Don't invent or claim automation (build scripts, CI gates, package scripts) that doesn't exist in this tree — verify against `.github/workflows/` and top-level files before documenting a command.
- `.asph-wip/` is another harness's scratch state — never stage it.
