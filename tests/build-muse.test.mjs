import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let dir;

beforeEach(() => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), 'build-muse-'));
  fs.cpSync(path.join(repo, 'muse'), dir, { recursive: true });
});
afterEach(() => fs.rmSync(dir, { recursive: true, force: true }));

const build = (...args) => spawnSync(process.execPath, [path.join(repo, 'scripts', 'build-muse.mjs'), ...args, dir], { encoding: 'utf8' });
// The fixture already holds a catalog, so a failed build would leave a stale one to read.
const buildOk = () => {
  const r = build();
  assert.equal(r.status, 0, r.stderr);
};
const file = (name) => path.join(dir, name);
const edit = (name, from, to) => {
  const text = fs.readFileSync(file(name), 'utf8');
  assert.ok(text.includes(from), `fixture lost "${from}"`);
  fs.writeFileSync(file(name), text.replace(from, to));
};
const addRun = (lines) => fs.appendFileSync(file('test-runs.yaml'), `- ${lines.join('\n  ')}\n`);
const entry = (id) => JSON.parse(fs.readFileSync(file('catalog.json'), 'utf8')).prompts.find((p) => p.id === id);
const run = (result, date = '2026-12-22') => ['prompt: show-the-receipt', 'version: 1', `date: ${date}`, 'app: Muse', 'run_by: Tester', `result: ${result}`, 'note: x'];

test('a prompt with no run is untested', () => {
  buildOk();
  assert.equal(entry('show-the-receipt').status, 'untested');
});

test('the latest run decides the status', () => {
  addRun(run('passed', '2026-12-21'));
  addRun(run('failed'));
  buildOk();
  assert.deepEqual([entry('show-the-receipt').status, entry('show-the-receipt').tested_on], ['failed', '2026-12-22']);
});

test('a blocked run is not a test', () => {
  addRun(run('blocked'));
  buildOk();
  assert.equal(entry('show-the-receipt').status, 'untested');
});

test('changing the version clears an earlier pass', () => {
  edit('prompts/claude-picks-up.md', 'version: 1', 'version: 2');
  buildOk();
  assert.equal(entry('claude-picks-up').status, 'untested');
});

test('a status written by hand is rejected', () => {
  edit('prompts/show-the-receipt.md', 'version: 1', 'version: 1\nstatus: passed');
  const r = build();
  assert.equal(r.status, 1);
  assert.match(r.stderr, /worked out from test-runs/);
});

test('a slot that is not described is rejected', () => {
  edit('prompts/show-the-receipt.md', '{{which_job}}', '{{which_jobs}}');
  assert.match(build().stderr, /{{which_jobs}} is not described/);
});

test('a future run is rejected', () => {
  addRun(run('passed', '2999-01-01'));
  assert.match(build().stderr, /real past date/);
});

test('a date that is not in the calendar is rejected', () => {
  addRun(run('passed', '2026-02-31'));
  assert.match(build().stderr, /real past date/);
});

test('a quoted run version is rejected, not ignored', () => {
  addRun(run('failed').map((line) => (line === 'version: 1' ? "version: '1'" : line)));
  assert.match(build().stderr, /version must be a whole number/);
});

test('a slot named like a built-in property still needs a description', () => {
  edit('prompts/show-the-receipt.md', 'Read only.', 'Read only. {{toString}}');
  assert.match(build().stderr, /{{toString}} is not described/);
});

test('--check fails when generated files are out of date', () => {
  buildOk();
  assert.equal(build('--check').status, 0);
  edit('prompts/show-the-receipt.md', 'title: Show me the receipt', 'title: Receipt');
  const r = build('--check');
  assert.equal(r.status, 1);
  assert.match(r.stderr, /catalog\.json, README\.md/);
});

const book = (id) => JSON.parse(fs.readFileSync(file('catalog.json'), 'utf8')).playbooks.find((p) => p.id === id);

test('seven playbooks cover identity, soul, memory, goals, tasks, permissions and handoffs', () => {
  buildOk();
  const ids = JSON.parse(fs.readFileSync(file('catalog.json'), 'utf8')).playbooks.map((p) => p.id);
  assert.deepEqual(ids, ['identity', 'soul', 'memory', 'goals', 'tasks', 'permissions', 'handoffs']);
});

test('a playbook that names a missing prompt fails the build', () => {
  edit('playbooks/soul.md', '- write-soul', '- write-nothing');
  const result = build();
  assert.equal(result.status, 1);
  assert.match(result.stderr, /unknown prompt write-nothing/);
});

test('an untested prompt is never counted as passed in a playbook', () => {
  buildOk();
  assert.equal(book('identity').tested, 0);
  assert.equal(book('handoffs').tested, 1);
});
