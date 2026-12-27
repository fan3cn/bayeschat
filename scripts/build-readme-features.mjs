#!/usr/bin/env node
// Generate the feature catalogue block inside README.md from features.json.
//
//   node scripts/build-readme-features.mjs           # rewrite the marked block
//   node scripts/build-readme-features.mjs --check   # exit 1 if README is stale
//
// features.json is the single source of truth for what BayesChat can do. The
// website's features page and this README block are both rendered from it — do
// not hand-edit the block between the two FEATURES markers; edit features.json
// and run this script instead.

import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const featuresPath = path.join(root, 'features.json');
const readmePath = path.join(root, 'README.md');
const START = '<!-- FEATURES:START — generated from features.json by scripts/build-readme-features.mjs; do not edit by hand -->';
const END = '<!-- FEATURES:END -->';

const checkOnly = process.argv.includes('--check');
const data = JSON.parse(readFileSync(featuresPath, 'utf8'));

/** Escape characters that Markdown would otherwise interpret in generated prose. */
function md(text) {
  return String(text).replace(/\|/g, '\\|');
}

function tierLabel(tier) {
  if (tier === 'free') return 'Free';
  if (tier === 'pro') return 'Pro';
  if (tier === 'both') return 'Free & Pro';
  return tier;
}

function renderFeature(f) {
  const lines = [];
  lines.push(`#### ${md(f.name)}`);
  lines.push('');
  lines.push(md(f.summary));
  if (Array.isArray(f.points) && f.points.length) {
    lines.push('');
    for (const point of f.points) lines.push(`- ${md(point)}`);
  }
  lines.push('');
  const meta = [tierLabel(f.tier)];
  if (f.since) meta.push(`since ${f.since}`);
  if (f.status && f.status !== 'live') meta.push(f.status);
  meta.push(`[details](https://bayeschat.xyz/features.html#${f.id})`);
  lines.push(`*${meta.join(' · ')}*`);
  return lines.join('\n');
}

function render() {
  const categories = Array.isArray(data.categories) ? data.categories : [];
  const features = Array.isArray(data.features) ? data.features : [];
  const lines = [];
  lines.push('## Features');
  lines.push('');
  lines.push(
    'Every capability below is generated from [`features.json`](features.json) — the same source renders the website\'s [feature page](https://bayeschat.xyz/features.html) and the in-app list. Edit the JSON, run `node scripts/build-readme-features.mjs`, and do not hand-edit this block.'
  );
  for (const category of categories) {
    const items = features.filter((f) => f.category === category.id);
    if (!items.length) continue;
    lines.push('');
    lines.push(`### ${md(category.name)}`);
    for (const f of items) {
      lines.push('');
      lines.push(renderFeature(f));
    }
  }
  if (Array.isArray(data.limits) && data.limits.length) {
    lines.push('');
    lines.push('## Requirements and limits');
    lines.push('');
    for (const limit of data.limits) lines.push(`- ${md(limit)}`);
  }
  return `${START}\n${lines.join('\n')}\n${END}`;
}

const readme = readFileSync(readmePath, 'utf8');
const startIndex = readme.indexOf(START);
const endIndex = readme.indexOf(END);
if (startIndex === -1 || endIndex === -1 || endIndex < startIndex) {
  console.error(`README.md is missing the FEATURES marker pair.\n  add:\n  ${START}\n  ...\n  ${END}`);
  process.exit(2);
}
const generated = render();
const next = readme.slice(0, startIndex) + generated + readme.slice(endIndex + END.length);
if (next === readme) {
  console.log(`build-readme-features: ${checkOnly ? 'OK — ' : ''}README.md is up to date (${data.features.length} features).`);
  process.exit(0);
}
if (checkOnly) {
  console.error('build-readme-features: FAIL — README.md feature block is stale; run node scripts/build-readme-features.mjs');
  process.exit(1);
}
writeFileSync(readmePath, next);
console.log(`build-readme-features: updated README.md (${data.features.length} features, ${data.categories.length} categories).`);
