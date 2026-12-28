#!/usr/bin/env node
// Rails for features.json, FEATURES.md, WHATS_NEW.md and the README.
//
//   node scripts/check-features.mjs
//
// Verifies that:
//   1. features.json is valid and complete;
//   2. FEATURES.md and WHATS_NEW.md match what the generators produce now;
//   3. README.md links to both generated pages and carries the same summary
//      sentence for each core feature as features.json;
//   4. when the landing checkout sits next to this repo, features.json is
//      byte-identical to it.
//
// Exit 0 = OK, 1 = violation, 2 = setup error.

import { existsSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const failures = [];
const fail = (message) => failures.push(message);

const featuresPath = path.join(root, 'features.json');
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

for (const script of ['scripts/build-features-page.mjs', 'scripts/build-whatsnew-page.mjs']) {
  const build = spawnSync(process.execPath, [path.join(root, script), '--check'], { cwd: root, encoding: 'utf8' });
  if (build.status !== 0) {
    fail((build.stderr || build.stdout || `${script} --check failed`).trim());
  }
}

// README: restore-to-core layout with aligned summaries and links to the two pages.
const readmePath = path.join(root, 'README.md');
if (!existsSync(readmePath)) {
  fail('README.md is missing');
} else {
  const readme = readFileSync(readmePath, 'utf8');
  for (const needle of ['FEATURES.md', 'WHATS_NEW.md']) {
    if (!readme.includes(needle)) fail(`README.md does not link to ${needle}`);
  }
  // The core layout is derived from features.json, not hardcoded here:
  // `coreOrder` lists the core items in README order and `coreGroups` bundles
  // several features under one section (e.g. model-settings = reasoning +
  // context-window). Every core feature's summary must appear verbatim — the
  // README intro IS the summary — and every section heading must exist.
  const byId = new Map((data.features || []).map((f) => [f.id, f]));
  const coreOrder = data.coreOrder || [];
  if (!coreOrder.length) fail('features.json has no coreOrder');
  const groups = data.coreGroups || {};
  const sectionCount = new Map();
  for (const id of coreOrder) {
    const group = groups[id];
    const members = group ? group.members : [id];
    const first = byId.get(members[0]);
    if (!first) {
      fail(`coreOrder lists unknown feature "${members[0]}"`);
      continue;
    }
    const sectionTitle = first.readmeSection;
    const seen = sectionCount.get(sectionTitle) || 0;
    sectionCount.set(sectionTitle, seen + 1);
    if (seen === 0 && !readme.includes(`## ${sectionTitle}`)) {
      fail(`README.md is missing core heading: ## ${sectionTitle}`);
    }
    if (group) {
      if (group.readme && !readme.includes(group.readme.intro)) {
        fail(`README.md core group "${id}" does not match its readme intro`);
      }
      continue;
    }
    for (const mid of members) {
      const f = byId.get(mid);
      if (!f) {
        fail(`features.json is missing README core feature ${mid}`);
        continue;
      }
      if (!readme.includes(f.summary)) {
        fail(`README.md core section ${mid} does not match features.json summary`);
      }
      // A later item sharing the section renders as a ### sub-block.
      if (seen > 0 && !readme.includes(`### ${f.name}`)) {
        fail(`README.md is missing sub-heading: ### ${f.name}`);
      }
    }
  }
  if (readme.includes('CHANGELOG.md')) fail('README.md still mentions CHANGELOG.md (it lives only in the app repo)');
}

// When the landing checkout sits next to this repo, the two copies of
// features.json must match byte for byte.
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
console.log(
  `check-features: OK — ${data.features.length} features, FEATURES.md + WHATS_NEW.md + README aligned`
);
