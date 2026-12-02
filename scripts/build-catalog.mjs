#!/usr/bin/env node
// Prompt Library Catalog Generator
// Builds a machine-readable catalog from all pattern.md frontmatter, bodies, and derived AEO data.
//
// Usage:
//   node scripts/build-catalog.mjs [--out <dir>] [--strict-eval]
//
// Outputs:
//   <out>/catalog.json  full catalog: metadata + body + examples + readme + derived AEO
//   <out>/index.json    slim catalog: metadata + derived AEO only (fast list rendering)
//
// Exit 1 on any pattern error (missing required frontmatter, unknown lane/category,
// missing provenance/license, or, with --strict-eval, eval score below 4.0).
// Dependencies: node builtins + the `yaml` package already declared in package.json.

import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';

const WORK_DIR = process.cwd();
const PROMPTS_DIR = path.join(WORK_DIR, 'prompts');
const TAXONOMY_DIR = path.join(WORK_DIR, 'taxonomy');

const REQUIRED_FIELDS = ['title', 'lane', 'category', 'tags', 'provenance'];

function parseArgs(argv) {
  const args = { out: 'dist', strictEval: false };
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--out' && argv[i + 1]) {
      args.out = argv[i + 1];
      i += 1;
    } else if (argv[i] === '--strict-eval') {
      args.strictEval = true;
    } else if (argv[i] === '--help' || argv[i] === '-h') {
      console.log('Usage: node scripts/build-catalog.mjs [--out <dir>] [--strict-eval]');
      process.exit(0);
    }
  }
  return args;
}

function readYaml(file) {
  return YAML.parseDocument(fs.readFileSync(file, 'utf-8')).toJS();
}

function readMarkdownFrontmatter(file) {
  const raw = fs.readFileSync(file, 'utf-8').replace(/\r\n/g, '\n');
  const lines = raw.split('\n');
  if (lines[0].trim() !== '---') throw new Error('missing frontmatter (file must start with ---)');
  const end = lines.findIndex((l, i) => i > 0 && /^---[ \t]*$/.test(l));
  if (end === -1) throw new Error('unterminated frontmatter (no closing ---)');
  const doc = YAML.parseDocument(lines.slice(1, end).join('\n'), { uniqueKeys: true });
  if (doc.errors.length > 0) throw new Error(`invalid YAML frontmatter: ${doc.errors[0].message.split('\n')[0]}`);
  return { front: doc.toJS(), body: lines.slice(end + 1).join('\n') };
}

function deriveAEO(front, laneDescriptions) {
  const faq = [];
  const qa = (question, answer) => {
    if (answer && String(answer).trim()) faq.push({ question, answer: String(answer).trim() });
  };

  const title = front.title || 'this prompt';

  qa('What does this prompt do?', front.description);
  qa(
    'Which model family is it optimized for?',
    laneDescriptions.get(front.lane) || `Lane: ${front.lane || 'unknown'}`
  );
  if (front.provenance?.attribution) {
    const license = front.provenance.license ? ` License: ${front.provenance.license}.` : '';
    qa('What is its provenance and license?', `${front.provenance.attribution}.${license}`);
  }
  if (front.eval) {
    const cases = Number(front.eval.test_count) || 0;
    const score = front.eval.score;
    qa(
      'How is it evaluated?',
      cases === 0
        ? 'Evaluation pending: no promptfoo cases have been recorded for this pattern yet.'
        : score === null || score === undefined
          ? `A promptfoo eval exists with ${cases} case${cases === 1 ? '' : 's'}; the score has not been recorded yet.`
          : `Promptfoo score ${score} across ${cases} cases${front.eval.last_run ? `, last run ${front.eval.last_run}` : ''}.`
    );
  }

  const keywordSource = [
    front.title || '',
    ...(front.tags || []),
    front.category || '',
    front.lane || '',
    'prompt',
  ];

  return {
    derived: true,
    question: `What does the "${title}" prompt do?`,
    keywords: Array.from(
      new Set(
        keywordSource
          .join(' ')
          .toLowerCase()
          .replace(/[^a-z0-9\s-]/g, ' ')
          .split(/\s+/)
          .filter(Boolean)
      )
    ).slice(0, 12),
    faq,
  };
}

function main() {
  const args = parseArgs(process.argv.slice(2));

  if (!fs.existsSync(PROMPTS_DIR)) {
    throw new Error(`prompts directory not found: ${PROMPTS_DIR}`);
  }

  const taxonomy = {
    lanes: readYaml(path.join(TAXONOMY_DIR, 'lanes.yaml'))?.lanes || [],
    categories: readYaml(path.join(TAXONOMY_DIR, 'categories.yaml'))?.categories || [],
    techniques: readYaml(path.join(TAXONOMY_DIR, 'techniques.yaml'))?.techniques || [],
  };
  const laneIds = new Set(taxonomy.lanes.map((l) => l.id));
  const categoryIds = new Set(taxonomy.categories.map((c) => c.id));
  const laneDescriptions = new Map(taxonomy.lanes.map((l) => [l.id, l.description]));

  const folders = fs
    .readdirSync(PROMPTS_DIR)
    .filter((name) => !name.startsWith('.') && fs.statSync(path.join(PROMPTS_DIR, name)).isDirectory())
    .sort();

  const errors = [];
  const patterns = [];

  for (const id of folders) {
    try {
      const { front, body } = readMarkdownFrontmatter(path.join(PROMPTS_DIR, id, 'pattern.md'));

      for (const field of REQUIRED_FIELDS) {
        const value = front[field];
        const empty =
          value === null ||
          value === undefined ||
          (typeof value === 'string' && value.trim() === '') ||
          (Array.isArray(value) && value.length === 0) ||
          (typeof value === 'object' && !Array.isArray(value) && Object.keys(value).length === 0);
        if (empty) throw new Error(`missing required frontmatter field: ${field}`);
      }

      if (!laneIds.has(front.lane)) throw new Error(`lane "${front.lane}" not in taxonomy/lanes.yaml`);
      if (!categoryIds.has(front.category)) throw new Error(`category "${front.category}" not in taxonomy/categories.yaml`);
      if (!front.provenance?.license) throw new Error('provenance.license is required');
      if (!front.provenance?.attribution) throw new Error('provenance.attribution is required');
      if (front.id && front.id !== id) throw new Error(`frontmatter id "${front.id}" does not match folder "${id}"`);

      if (args.strictEval) {
        const score = Number(front.eval?.score);
        if (!Number.isFinite(score) || score < 4.0) {
          throw new Error(`eval.score ${front.eval?.score ?? 'missing'} is below the 4.0 publication floor`);
        }
      }

      const examplesPath = path.join(PROMPTS_DIR, id, 'examples.md');
      const readmePath = path.join(PROMPTS_DIR, id, 'README.md');
      const evalsPath = path.join(PROMPTS_DIR, id, 'evals', 'promptfoo.yaml');

      patterns.push({
        id,
        version: front.version || '0.0.0',
        title: front.title,
        description: front.description || '',
        lane: front.lane,
        category: front.category,
        tags: front.tags || [],
        techniques: front.techniques || [],
        provenance: front.provenance,
        eval: front.eval || null,
        redTeam: front.red_team || null,
        psyche: front.psyche || null,
        created: front.created || null,
        updated: front.updated || null,
        hasEvals: fs.existsSync(evalsPath),
        body,
        examples: fs.existsSync(examplesPath) ? fs.readFileSync(examplesPath, 'utf-8') : null,
        readme: fs.existsSync(readmePath) ? fs.readFileSync(readmePath, 'utf-8') : null,
        aeo: deriveAEO(front, laneDescriptions),
      });
    } catch (err) {
      errors.push(`${id}: ${err.message}`);
    }
  }

  const counts = {
    patterns: patterns.length,
    errors: errors.length,
    withEvals: patterns.filter((p) => p.hasEvals).length,
    evaluated: patterns.filter((p) => Number(p.eval?.test_count) > 0).length,
    byLane: {},
    byCategory: {},
  };
  for (const p of patterns) {
    counts.byLane[p.lane] = (counts.byLane[p.lane] || 0) + 1;
    counts.byCategory[p.category] = (counts.byCategory[p.category] || 0) + 1;
  }

  const catalog = {
    schemaVersion: '1.0.0',
    generatedAt: new Date().toISOString(),
    generator: 'scripts/build-catalog.mjs',
    source: {
      repo: 'frankxai/prompt-library',
      path: 'prompts/',
      taxonomy: 'taxonomy/',
    },
    counts,
    taxonomy,
    patterns,
  };

  const outDir = path.resolve(WORK_DIR, args.out);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'catalog.json'), JSON.stringify(catalog, null, 2), 'utf-8');

  const index = {
    schemaVersion: catalog.schemaVersion,
    generatedAt: catalog.generatedAt,
    source: catalog.source,
    counts,
    patterns: patterns.map((p) => ({
      id: p.id,
      title: p.title,
      description: p.description,
      lane: p.lane,
      category: p.category,
      tags: p.tags,
      techniques: p.techniques,
      version: p.version,
      hasEvals: p.hasEvals,
      eval: p.eval,
      redTeam: p.redTeam,
      provenance: p.provenance,
      aeo: p.aeo,
    })),
  };
  fs.writeFileSync(path.join(outDir, 'index.json'), JSON.stringify(index, null, 2), 'utf-8');

  console.log(`catalog.json: ${patterns.length} patterns (${counts.withEvals} with eval files, ${counts.evaluated} evaluated)`);
  console.log(`index.json:   ${index.patterns.length} patterns`);
  console.log(`by lane:      ${JSON.stringify(counts.byLane)}`);

  if (errors.length > 0) {
    console.error(`\n${errors.length} pattern(s) failed validation:`);
    for (const err of errors) console.error(`  - ${err}`);
    process.exit(1);
  }
}

try {
  main();
} catch (err) {
  console.error(`build-catalog failed: ${err.message}`);
  process.exit(1);
}