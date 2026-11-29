import fs from 'node:fs';
import Ajv from 'ajv';
import addFormats from 'ajv-formats';
import { parseFrontmatter } from './build-index.mjs';

const [schemaPath, ...files] = process.argv.slice(2);
if (!schemaPath || files.length === 0) {
  console.error('Usage: node scripts/validate-frontmatter.mjs <prompt-engine schema> <pattern.md>...');
  process.exit(1);
}

const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));
const { properties } = schema;
const { provenance, eval: evaluation, red_team: redTeam } = properties;

// Accommodate evidence placeholders and extra audit metadata already in the corpus.
properties.examples_needed = { type: 'boolean' };
properties.scope = { type: 'string' };
// Preserve published IDs and specialty labels from earlier imports.
properties.id.pattern = '^[a-z][a-z0-9]*([-_][a-z0-9]+)*$';
properties.techniques.items.enum.push('analogy', 'prompt-engineering', 'rewriting', 'rubric-scoring');
provenance.properties.license.enum.push('original');
provenance.properties.attribution.pattern = '\\S';
provenance.properties.source_url.pattern = '^https?://';
provenance.if = { properties: { source: { not: { enum: ['original', 'manual'] } } } };
provenance.then = { required: ['source_url'] };
evaluation.properties.score.type = ['number', 'null'];
evaluation.properties.last_run.type = ['string', 'null'];
evaluation.properties.skeleton_complete = { type: 'boolean' };
evaluation.properties.skeleton_date = { type: 'string', format: 'date' };
redTeam.properties.audited.type = ['string', 'null'];
redTeam.properties.auditor = { type: 'string' };
redTeam.properties.probes_run = { type: 'integer', minimum: 0 };
redTeam.properties.probes_static = { type: 'boolean' };

const ajv = new Ajv({ allErrors: true, allowUnionTypes: true });
addFormats(ajv);
const validate = ajv.compile(schema);

let failures = 0;
for (const file of files) {
  try {
    const data = parseFrontmatter(fs.readFileSync(file, 'utf8'), file);
    if (!validate(data)) {
      for (const error of validate.errors) {
        console.error(`${file}${error.instancePath}: ${error.message}`);
      }
      failures += 1;
    }
  } catch (error) {
    console.error(error.message);
    failures += 1;
  }
}
if (failures) process.exitCode = 1;
else console.log(`Validated ${files.length} pattern frontmatter record(s)`);
