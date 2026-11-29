# analyze_claims

Use Analyze Claims before fact-checking an article, vendor claim, or case study. It quotes the source, ranks checkable claims by testability, and names the evidence that would resolve each one. The base format is a four-section Markdown worksheet. The Claude variant marks source boundaries with XML tags, and the GPT variant returns strict JSON for downstream parsing. The examples are hand-written. A credential-free fixture run checks the output contract. Model performance and cross-model comparison are pending.

- [Fabric source and revision](https://github.com/danielmiessler/Fabric/blob/77d64dece8814f88d1371940a963d0e3b8d966bc/data/patterns/analyze_claims/system.md)
- [Fabric MIT license](https://github.com/danielmiessler/Fabric/blob/77d64dece8814f88d1371940a963d0e3b8d966bc/LICENSE)
- Deterministic fixtures run from the repository root with `node --test prompts/analyze_claims/evals/contract.test.cjs`.
