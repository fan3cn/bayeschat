#!/usr/bin/env node
// Generate FEATURES.md (the full feature catalogue) from features.json.
//
//   node scripts/build-features-page.mjs           # rewrite FEATURES.md
//   node scripts/build-features-page.mjs --check   # exit 1 if FEATURES.md is stale
//
// features.json is the single source of truth: the website's /features.html,
// this Markdown page and the README core summaries all point at it. Do not
// hand-edit FEATURES.md; edit features.json and run this script.

import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const featuresPath = path.join(root, 'features.json');
const outPath = path.join(root, 'FEATURES.md');
const START = '<!-- generated from features.json by scripts/build-features-page.mjs; do not edit by hand -->';

const checkOnly = process.argv.includes('--check');
const data = JSON.parse(readFileSync(featuresPath, 'utf8'));

function tierLabel(tier) {
  if (tier === 'free') return 'Free';
  if (tier === 'pro') return 'Pro';
  if (tier === 'both') return 'Free & Pro';
  return tier;
}

function slug(text) {
  return String(text)
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function render() {
  const categories = data.categories || [];
  const features = data.features || [];

  const lines = [];
  lines.push(START);
  lines.push('# BayesChat features');
  lines.push('');
  lines.push(
    'BayesChat is a native iOS BYOK (bring your own API key) AI chat app for iPhone and iPad with MCP support. ' +
      'This is the complete feature catalogue; the same data renders [bayeschat.xyz/features.html](https://bayeschat.xyz/features.html).'
  );
  lines.push('');
  lines.push(
    'For the core capabilities in depth see [README.md](README.md); for release history see [WHATS_NEW.md](WHATS_NEW.md).'
  );
  lines.push('');
  lines.push('## Contents');
  lines.push('');
  for (const category of categories) {
    lines.push(`- [${category.name}](#${slug(category.name)})`);
  }
  lines.push('- [Requirements and limits](#requirements-and-limits)');
  lines.push('');
  lines.push('---');

  for (const category of categories) {
    const items = features.filter((f) => f.category === category.id);
    if (!items.length) continue;
    lines.push('');
    lines.push(`## ${category.name}`);
    for (const f of items) {
      lines.push('');
      lines.push(`<a id="${f.id}"></a>`);
      lines.push(`### ${f.name}`);
      lines.push('');
      lines.push(f.summary);
      if (Array.isArray(f.points) && f.points.length) {
        lines.push('');
        for (const point of f.points) lines.push(`- ${point}`);
      }
      lines.push('');
      const meta = [tierLabel(f.tier)];
      if (f.since) meta.push(`since ${f.since}`);
      if (f.status && f.status !== 'live') meta.push(f.status);
      meta.push(`[details](https://bayeschat.xyz/features.html#${f.id})`);
      if (f.homeAnchor) meta.push(`[see it in action](https://bayeschat.xyz/${f.homeAnchor})`);
      lines.push(`*${meta.join(' · ')}*`);
    }
  }

  if (Array.isArray(data.limits) && data.limits.length) {
    lines.push('');
    lines.push('## Requirements and limits');
    lines.push('');
    for (const limit of data.limits) lines.push(`- ${limit}`);
  }
  lines.push('');
  return lines.join('\n');
}

const generated = render();
let current = '';
try {
  current = readFileSync(outPath, 'utf8');
} catch {
  // missing file is treated as stale below
}

if (current === generated) {
  console.log(`build-features-page: ${checkOnly ? 'OK — ' : ''}FEATURES.md is up to date (${data.features.length} features).`);
  process.exit(0);
}
if (checkOnly) {
  console.error('build-features-page: FAIL — FEATURES.md is stale; run node scripts/build-features-page.mjs');
  process.exit(1);
}
writeFileSync(outPath, generated);
console.log(`build-features-page: wrote FEATURES.md (${data.features.length} features, ${data.categories.length} categories).`);
