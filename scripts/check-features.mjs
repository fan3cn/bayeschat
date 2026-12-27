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
  const CORE = {
    byok: '## BYOK: any provider, local or cloud',
    mcp: '## MCP: Plug in your AI into the real world',
    'chat-presets': '## Chat Presets: saved configuration, one tap to switch',
    memory: '## Memory: AI remembers you across chats',
    'background-tasks': '## Background tasks: leave the app, nothing stops',
    'built-in-tools': '## Built-in tools: sixteen that need no key and no server',
    citations: '## Citations: an answer that names the page it used',
    compact: '## Compact: fold a long conversation without losing it',
    'smart-titles': '## Smart titles: named for the conversation, not the first question',
    privacy: '## Privacy: your data stays on your device',
  };
  const byId = new Map((data.features || []).map((f) => [f.id, f]));
  for (const [id, heading] of Object.entries(CORE)) {
    const feature = byId.get(id);
    if (!feature) {
      fail(`features.json is missing README core feature ${id}`);
      continue;
    }
    if (!readme.includes(heading)) fail(`README.md is missing core heading: ${heading}`);
    if (!readme.includes(feature.summary)) fail(`README.md core section ${id} does not match features.json summary`);
  }
  for (const id of ['icloud-key-sync', 'icloud-backup']) {
    const feature = byId.get(id);
    if (feature && !readme.includes(feature.summary)) {
      fail(`README.md iCloud section does not match features.json summary for ${id}`);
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
