// Validates muse/ and writes muse/catalog.json plus the tables in muse/README.md.
// Usage: node scripts/build-muse.mjs [--check] [dir]
// --check writes nothing and fails when a generated file is out of date.
import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';

const APPS = ['Muse', 'Claude', 'ChatGPT', 'Grok'];
const PERMISSIONS = ['read', 'draft', 'browse', 'write with approval', 'scheduled, read only'];
const RESULTS = ['passed', 'failed', 'blocked'];
const START = '<!-- table:start -->';
const END = '<!-- table:end -->';
const PB_START = '<!-- playbooks:start -->';
const PB_END = '<!-- playbooks:end -->';

const args = process.argv.slice(2);
const check = args.includes('--check');
const root = args.find((a) => !a.startsWith('--')) ?? 'muse';
const errors = [];

const isText = (v) => typeof v === 'string' && v.trim() !== '';
// Date.parse accepts or rolls over days such as 31 February, so compare the round trip.
const isDate = (v) => {
  if (!isText(v) || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const d = new Date(`${v}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v;
};
const read = (file) => fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');

function parsePrompt(file) {
  const name = path.basename(file, '.md');
  const fail = (msg) => errors.push(`${name}: ${msg}`);
  const match = read(file).match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) return fail('no frontmatter');
  let meta;
  try {
    meta = YAML.parse(match[1]);
  } catch (err) {
    return fail(`frontmatter does not parse: ${err.message}`);
  }
  const blocks = [...match[2].matchAll(/^```text\n([\s\S]*?)\n```$/gm)];
  if (blocks.length !== 1) return fail('needs exactly one ```text block');
  const prompt = blocks[0][1];

  if (meta.id !== name) fail('id does not match the file name');
  for (const key of ['title', 'group', 'use_when', 'likely_failure']) if (!isText(meta[key])) fail(`${key} is missing`);
  if (!Number.isInteger(meta.order)) fail('order is missing');
  if (!Number.isInteger(meta.version) || meta.version < 1) fail('version must be a whole number from 1');
  if (!APPS.includes(meta.runs_in)) fail(`runs_in must be one of ${APPS.join(', ')}`);
  if (!PERMISSIONS.includes(meta.permission)) fail(`permission must be one of: ${PERMISSIONS.join('; ')}`);
  if (!Array.isArray(meta.checks) || !meta.checks.length || !meta.checks.every(isText)) fail('checks must be a list of sentences');

  const slots = meta.slots ?? {};
  const used = new Set([...prompt.matchAll(/{{(\w+)}}/g)].map((m) => m[1]));
  for (const slot of used) if (!Object.hasOwn(slots, slot)) fail(`{{${slot}}} is not described in slots`);
  for (const [slot, value] of Object.entries(slots)) {
    if (!used.has(slot)) fail(`slot ${slot} is not used in the prompt`);
    if (!isText(value?.ask) || !isText(value?.test)) fail(`slot ${slot} needs ask and test text`);
  }
  // A status written by hand could claim a test that never happened.
  if ('status' in meta) fail('status is worked out from test-runs.yaml, remove it');

  const fill = (key) => prompt.replace(/{{(\w+)}}/g, (_, s) => (key === 'ask' ? `[${slots[s]?.ask}]` : slots[s]?.test));
  return { ...meta, slots, prompt: fill('ask'), test_prompt: fill('test') };
}

function loadRuns(prompts) {
  const versions = new Map(prompts.map((p) => [p.id, p.version]));
  const today = new Date().toISOString().slice(0, 10);
  const runs = YAML.parse(read(path.join(root, 'test-runs.yaml'))) ?? [];
  runs.forEach((run, i) => {
    const fail = (msg) => errors.push(`test-runs entry ${i + 1}: ${msg}`);
    if (!versions.has(run.prompt)) return fail(`unknown prompt ${run.prompt}`);
    if (!Number.isInteger(run.version)) fail('version must be a whole number');
    else if (run.version < 1 || run.version > versions.get(run.prompt)) fail('version does not exist');
    if (!isDate(run.date) || run.date > today) fail('date must be a real past date, YYYY-MM-DD');
    if (!RESULTS.includes(run.result)) fail(`result must be one of ${RESULTS.join(', ')}`);
    if (!isText(run.app) || !isText(run.run_by)) fail('app and run_by are required');
    if (run.result !== 'passed' && !isText(run.note)) fail('say in note what went wrong');
  });
  return runs;
}

// Only runs of the current wording count. A blocked run is not a test.
function status(prompt, runs) {
  const last = runs
    .filter((r) => r.prompt === prompt.id && r.version === prompt.version && r.result !== 'blocked')
    .sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0))
    .at(-1);
  return last ? { status: last.result, tested_on: last.date } : { status: 'untested', tested_on: null };
}

// A playbook is an ordered use of prompts with its own version and finish line.
function parsePlaybook(file, ids) {
  const name = path.basename(file, '.md');
  const fail = (msg) => errors.push(`playbook ${name}: ${msg}`);
  const match = read(file).match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) return fail('no frontmatter');
  let meta;
  try {
    meta = YAML.parse(match[1]);
  } catch (err) {
    return fail(`frontmatter does not parse: ${err.message}`);
  }
  if (meta.id !== name) fail('id does not match the file name');
  for (const key of ['title', 'outcome']) if (!isText(meta[key])) fail(`${key} is missing`);
  if (!Number.isInteger(meta.order)) fail('order is missing');
  if (!Number.isInteger(meta.version) || meta.version < 1) fail('version must be a whole number from 1');
  for (const key of ['prompts', 'done_when']) {
    if (!Array.isArray(meta[key]) || !meta[key].length || !meta[key].every(isText)) fail(`${key} must be a list`);
  }
  for (const id of meta.prompts ?? []) if (!ids.has(id)) fail(`unknown prompt ${id}`);
  if ('status' in meta) fail('status is worked out from test-runs.yaml, remove it');
  return meta;
}

const promptDir = path.join(root, 'prompts');
const prompts = fs
  .readdirSync(promptDir)
  .filter((f) => f.endsWith('.md'))
  .sort()
  .map((f) => parsePrompt(path.join(promptDir, f)))
  .filter(Boolean)
  .sort((a, b) => a.order - b.order);

for (const key of ['order', 'test_order']) {
  const seen = new Set();
  for (const p of prompts) {
    if (p[key] === undefined) continue;
    if (seen.has(p[key])) errors.push(`${p.id}: ${key} ${p[key]} is used twice`);
    seen.add(p[key]);
  }
}

const runs = loadRuns(prompts);
const ids = new Set(prompts.map((p) => p.id));
const playbookDir = path.join(root, 'playbooks');
const playbooks = fs
  .readdirSync(playbookDir)
  .filter((f) => f.endsWith('.md'))
  .sort()
  .map((f) => parsePlaybook(path.join(playbookDir, f), ids))
  .filter(Boolean)
  .sort((a, b) => a.order - b.order);
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}

const entries = prompts.map((p) => ({ ...p, ...status(p, runs), runs: runs.filter((r) => r.prompt === p.id) }));
// A playbook has been tested only when every prompt in it currently passes.
const passing = new Set(entries.filter((e) => e.status === 'passed').map((e) => e.id));
const books = playbooks.map((b) => ({ ...b, tested: b.prompts.filter((id) => passing.has(id)).length }));
const catalog = `${JSON.stringify({ license: 'MIT', source: 'https://github.com/frankxai/prompt-library/tree/main/muse', prompts: entries, playbooks: books }, null, 2)}\n`;

const label = (e) => (e.status === 'untested' ? 'Not tested' : `${e.status === 'passed' ? 'Passed' : 'Failed'} ${e.tested_on}`);
let table = '';
for (const group of new Set(entries.map((e) => e.group))) {
  table += `\n### ${group}\n\n| Prompt | Runs in | Permission | Test |\n|---|---|---|---|\n`;
  for (const e of entries.filter((x) => x.group === group)) {
    table += `| [${e.title}](./prompts/${e.id}.md) | ${e.runs_in} | ${e.permission} | ${label(e)} |\n`;
  }
}
const readmePath = path.join(root, 'README.md');
const readme = read(readmePath);
const [from, to] = [readme.indexOf(START), readme.indexOf(END)];
if (from < 0 || to < from) {
  console.error('README.md has lost its table markers');
  process.exit(1);
}
const withPrompts = `${readme.slice(0, from + START.length)}\n${table}\n${readme.slice(to)}`;
const [pbFrom, pbTo] = [withPrompts.indexOf(PB_START), withPrompts.indexOf(PB_END)];
if (pbFrom < 0 || pbTo < pbFrom) {
  console.error('README.md has lost its playbook markers');
  process.exit(1);
}
let bookTable = '\n| Playbook | Version | What you have at the end | Prompts passed |\n|---|---|---|---|\n';
for (const b of books) bookTable += `| [${b.title}](./playbooks/${b.id}.md) | ${b.version} | ${b.outcome} | ${b.tested} of ${b.prompts.length} |\n`;
const newReadme = `${withPrompts.slice(0, pbFrom + PB_START.length)}\n${bookTable}\n${withPrompts.slice(pbTo)}`;

const catalogPath = path.join(root, 'catalog.json');
if (check) {
  const stale = [];
  if (!fs.existsSync(catalogPath) || read(catalogPath) !== catalog) stale.push('catalog.json');
  if (readme !== newReadme) stale.push('README.md');
  if (stale.length) {
    console.error(`Out of date: ${stale.join(', ')}. Run npm run build:muse.`);
    process.exit(1);
  }
} else {
  fs.writeFileSync(catalogPath, catalog);
  fs.writeFileSync(readmePath, newReadme);
}
const passed = entries.filter((e) => e.status === 'passed').length;
console.log(`${entries.length} prompts, ${passed} passed, ${entries.filter((e) => e.status === 'untested').length} not tested, ${books.length} playbooks`);
