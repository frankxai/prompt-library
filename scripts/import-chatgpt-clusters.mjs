#!/usr/bin/env node
// Import private ChatGPT prompt clusters into pattern-shaped folders.
//
// Input: the cluster export produced from a ChatGPT data export
// (prompt-library-export-*.json: { meta, clusters[] }).
// Output: one folder per recurring-ask cluster, each with a pattern.md
// carrying provenance marked private.
//
// The output directory must live OUTSIDE this repository: the library is a
// public corpus and personal prompts are never committed here. This script
// refuses to write inside the repo for that reason.
//
// Usage:
//   node scripts/import-chatgpt-clusters.mjs --input <clusters.json> --output <dir>

import { parseArgs } from "node:util";
import { mkdir, writeFile, readFile, access } from "node:fs/promises";
import path from "node:path";

const { values } = parseArgs({
  options: {
    input: { type: "string", short: "i" },
    output: { type: "string", short: "o" },
  },
});

if (!values.input || !values.output) {
  console.error("usage: node scripts/import-chatgpt-clusters.mjs --input <clusters.json> --output <dir>");
  process.exit(1);
}

const repoRoot = path.resolve(import.meta.dirname, "..");
const outPath = path.resolve(values.output);
if (outPath === repoRoot || outPath.startsWith(repoRoot + path.sep)) {
  console.error(`refusing to write inside the repository: ${outPath}`);
  console.error("personal prompts are private; the output directory must be outside this repo.");
  process.exit(1);
}

const slugify = (s) =>
  String(s).toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 40);

const fmEscape = (s) => String(s ?? "").replace(/"/g, '\\"');

let data;
try {
  data = JSON.parse(await readFile(values.input, "utf8"));
} catch (e) {
  console.error(`cannot read input: ${e.message}`);
  process.exit(1);
}
const clusters = Array.isArray(data.clusters) ? data.clusters : [];
if (!clusters.length) {
  console.error("no clusters[] in input");
  process.exit(1);
}

await mkdir(outPath, { recursive: true });
let written = 0;
const pad = String(clusters.length).length;

for (let i = 0; i < clusters.length; i++) {
  const c = clusters[i];
  const exemplar = c.exemplar || {};
  const slug = slugify((c.top_terms || []).join("-")) || slugify(exemplar.title) || "untitled";
  const dir = path.join(outPath, `cluster_${String(i + 1).padStart(pad, "0")}_${slug}`);
  await mkdir(dir, { recursive: true });

  const title = exemplar.title || slug;
  const span = [c.first_seen, c.last_seen].filter(Boolean).join(" .. ") || "unknown";
  const terms = (c.top_terms || []).join(", ");
  const members = (c.member_titles || []).map((t) => `- ${t}`).join("\n");

  const front = [
    "---",
    `id: cluster_${slug}`,
    "version: 0.1.0",
    `title: "${fmEscape(title)}"`,
    `description: Recurring ask (x${c.size ?? "?"}, ${span}) from Frank's private ChatGPT export; top terms: ${terms}.`,
    "lane: private",
    "category: cluster",
    `tags: [${(c.top_terms || []).slice(0, 6).map((t) => JSON.stringify(String(t))).join(", ")}]`,
    "provenance:",
    "  source: ChatGPT data export 2026-11-28 (private corpus)",
    `  source_conversation: ${exemplar.conversation_id || "unknown"}`,
    `  source_date: ${exemplar.date || "unknown"}`,
    '  attribution: "Frank, private"',
    '  license: "Private — do not publish"',
    "created: 2026-11-30",
    "updated: 2026-11-30",
    "---",
  ].join("\n");

  const body = [
    "",
    `# ${title}`,
    "",
    `Recurring ask: ${c.size ?? "?"} conversations, ${span}. Top terms: ${terms}.`,
    "",
    "## The ask (exemplar)",
    "",
    (exemplar.prompt_excerpt || "").trim(),
    "",
    "## Best answer on record (excerpt)",
    "",
    (c.best_answer_excerpt || "").trim(),
    "",
    "## Other conversations in this cluster",
    "",
    members || "(none recorded)",
    "",
  ].join("\n");

  await writeFile(path.join(dir, "pattern.md"), front + body, "utf8");
  written++;
}

console.log(`wrote ${written} cluster folders to ${outPath}`);
console.log(`meta: ${data.meta?.recurring_clusters ?? written} recurring clusters, ` +
  `${data.meta?.openers_total ?? "?"} conversations scanned, method: ${data.meta?.method ?? "unknown"}`);
