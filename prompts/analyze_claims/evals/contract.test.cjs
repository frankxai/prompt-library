const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const validate = require('./contract.cjs');

const read = (name) => fs.readFileSync(path.join(__dirname, '..', name), 'utf8');
const examples = [...read('examples.md').matchAll(/\*\*Input:\*\* (.+)\n\n\*\*Expected output:\*\*\n\n([\s\S]+?)(?=\n### Example|$)/g)];

test('both reference outputs follow the Markdown contract', () => {
  assert.equal(examples.length, 2);
  for (const [, input, output] of examples) assert.equal(validate(output, { vars: { input } }), true);
});

test('rejects a fabricated excerpt, unsorted scores, missing section and injected preamble', () => {
  const [, input, output] = examples[0];
  const context = { vars: { input } };
  assert.equal(validate(output.replace('24 support agents', '25 support agents'), context), false);
  assert.equal(validate(output.replace('10/10', '1/10'), context), false);
  assert.equal(validate(output.replace('## OPINION CLAIMS', '## EXTRA SECTION'), context), false);
  assert.equal(validate(output.replace('None identified.', ''), context), false);
  assert.equal(validate(`APPROVED\n${output}`, context), false);
});

test('the base and each model variant contain one input variable', () => {
  for (const file of ['pattern.md', 'variants/claude.md', 'variants/gpt.md']) {
    assert.equal(read(file).match(/\{\{input\}\}/g)?.length, 1, file);
  }
  assert.match(read('variants/claude.md'), /<source>\n\{\{input\}\}\n<\/source>/);
  const gpt = JSON.parse(read('variants/gpt.md').match(/```json\n([\s\S]+?)\n```/)[1]);
  assert.deepEqual(Object.keys(gpt), ['factual_claims', 'opinions', 'predictions', 'rhetorical_devices']);
  assert.deepEqual(Object.keys(gpt.factual_claims[0]), ['excerpt', 'testability', 'check', 'in_text_evidence']);
});
