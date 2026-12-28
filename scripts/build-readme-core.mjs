#!/usr/bin/env node
// Generate the core-features block of README.md from features.json.
//
//   node scripts/build-readme-core.mjs          # rewrite the block
//   node scripts/build-readme-core.mjs --check  # exit 1 if the block is stale
//
// features.json is the source of truth:
//   - `core: true` marks an entry as a core feature;
//   - `coreOrder` lists the core items in README order — an id may be a real
//     entry or a `coreGroups` virtual item (e.g. "model-settings" bundles
//     reasoning + context-window into one section);
//   - each item's copy lives in its `readme` object {intro, points, note};
//   - `readmeSection` names the README section an entry belongs to; when
//     several core items share one section, the first renders under the "##"
//     heading and the rest as "###" sub-blocks.
//
// Do not hand-edit the generated block; edit features.json and re-run this.

import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const readmePath = path.join(root, 'README.md');
const data = JSON.parse(readFileSync(path.join(root, 'features.json'), 'utf8'));

const START = '<!-- core-features:start — generated from features.json by scripts/build-readme-core.mjs; do not edit by hand -->';
const END = '<!-- core-features:end -->';

const checkOnly = process.argv.includes('--check');

function fail(message) {
  console.error(`build-readme-core: ${message}`);
  process.exit(1);
}

const byId = new Map(data.features.map((f) => [f.id, f]));

function itemFor(id) {
  const group = data.coreGroups && data.coreGroups[id];
  if (group) {
    const first = byId.get(group.members[0]);
    if (!first) fail(`core group "${id}" has unknown member "${group.members[0]}"`);
    if (!group.readme) fail(`core group "${id}" has no readme copy`);
    return { title: first.readmeSection, blocks: [{ name: null, ...group.readme }] };
  }
  const entry = byId.get(id);
  if (!entry) fail(`coreOrder lists unknown feature "${id}"`);
  if (!entry.core) fail(`coreOrder lists "${id}" but it is not marked core`);
  if (!entry.readme) fail(`core feature "${id}" has no readme copy`);
  return { title: entry.readmeSection, blocks: [{ name: null, ...entry.readme }] };
}

function renderBlock(block) {
  const lines = [];
  if (block.intro) lines.push(block.intro, '');
  for (const p of block.points || []) lines.push(`- ${p}`);
  if (block.points && block.points.length) lines.push('');
  if (block.note) lines.push(block.note, '');
  while (lines.length && lines[lines.length - 1] === '') lines.pop();
  return lines.join('\n');
}

function render() {
  const order = data.coreOrder;
  if (!Array.isArray(order) || !order.length) fail('features.json has no coreOrder');

  // Group consecutive items that share a section title.
  const sections = [];
  for (const id of order) {
    const item = itemFor(id);
    const last = sections[sections.length - 1];
    if (last && last.title === item.title) {
      for (const block of item.blocks) last.blocks.push({ ...block, name: byId.get(id)?.name ?? null });
    } else {
      sections.push({ title: item.title, blocks: item.blocks.map((b, i) => (i === 0 ? b : { ...b, name: b.name })) });
    }
  }

  const out = [];
  for (const section of sections) {
    out.push(`## ${section.title}`, '');
    section.blocks.forEach((block, i) => {
      if (i > 0) {
        if (!block.name) fail('a grouped section member has no entry name for its sub-heading');
        out.push(`### ${block.name}`, '');
      }
      out.push(renderBlock(block), '');
    });
    while (out.length && out[out.length - 1] === '') out.pop();
    out.push('');
  }
  while (out.length && out[out.length - 1] === '') out.pop();
  return `${START}\n${out.join('\n')}\n\n${END}`;
}

const readme = readFileSync(readmePath, 'utf8');
const startAt = readme.indexOf(START);
const endAt = readme.indexOf(END);
if (startAt === -1 || endAt === -1 || endAt < startAt) {
  fail(`README.md is missing the ${START.split(' ')[0]} … ${END} markers`);
}
const before = readme.slice(0, startAt);
const after = readme.slice(endAt + END.length);
const generated = render();
const current = readme.slice(startAt, endAt + END.length);

if (current === generated) {
  console.log(`build-readme-core: ${checkOnly ? '' : 'OK — '}README.md core block is up to date.`);
  process.exit(0);
}
if (checkOnly) {
  console.error('build-readme-core: FAIL — README.md core block is stale; run node scripts/build-readme-core.mjs');
  process.exit(1);
}
writeFileSync(readmePath, before + generated + after, 'utf8');
console.log('build-readme-core: wrote the README.md core block.');
