#!/usr/bin/env node
// Validate features.json and the README block generated from it.
//
//   node scripts/check-features.mjs
//
// Exit 0 = valid and README up to date. Exit 1 = violation. Exit 2 = setup error.

import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const featuresPath = path.join(root, 'features.json');
const failures = [];
const fail = (message) => failures.push(message);

if (!existsSync(featuresPath)) {
  console.error('check-features: features.json is missing');
  process.exit(2);
}

let data;
try {
  data = JSON.parse(readFileSync(featuresPath, 'utf8'));
} catch (error) {
  console.error(`check-features: features.json is not valid JSON: ${error.message}`);
  process.exit(2);
}

if (!Array.isArray(data.categories) || !data.categories.length) fail('features.json: categories must be a non-empty array');
if (!Array.isArray(data.features) || !data.features.length) fail('features.json: features must be a non-empty array');

const categoryIds = new Set((data.categories || []).map((c) => c.id));
const seen = new Set();
for (const f of data.features || []) {
  for (const field of ['id', 'category', 'name', 'summary', 'tier', 'since', 'status']) {
    if (f[field] === undefined || f[field] === null || f[field] === '') fail(`feature ${f.id || '?'} is missing ${field}`);
  }
  if (seen.has(f.id)) fail(`duplicate feature id: ${f.id}`);
  seen.add(f.id);
  if (!categoryIds.has(f.category)) fail(`feature ${f.id} has unknown category ${f.category}`);
  if (!['free', 'pro', 'both'].includes(f.tier)) fail(`feature ${f.id} has invalid tier ${f.tier}`);
  if (f.points !== undefined && !Array.isArray(f.points)) fail(`feature ${f.id}: points must be an array`);
}
if (!Array.isArray(data.limits) || !data.limits.length) fail('features.json: limits must be a non-empty array');

// The README block must be exactly what the generator produces.
const build = spawnSync(process.execPath, [path.join(root, 'scripts', 'build-readme-features.mjs'), '--check'], {
  cwd: root,
  encoding: 'utf8',
});
if (build.status !== 0) {
  fail((build.stderr || build.stdout || 'build-readme-features --check failed').trim());
}

// When the landing checkout sits next to this repo, the two copies must match
// byte for byte — same rule as release-notes/.
const landingCopy = path.join(path.dirname(root), 'bayeschat-landing', 'features.json');
if (existsSync(landingCopy)) {
  if (readFileSync(landingCopy, 'utf8') !== readFileSync(featuresPath, 'utf8')) {
    fail('bayeschat-landing/features.json differs from this repo — run the landing sync script');
  }
}

if (failures.length) {
  console.error('check-features: FAIL');
  for (const failure of failures) console.error(` - ${failure}`);
  process.exit(1);
}
console.log(`check-features: OK — ${data.features.length} features, ${data.categories.length} categories`);
