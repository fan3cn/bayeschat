#!/usr/bin/env node
// Generate WHATS_NEW.md (the readable release-notes page) from release-notes/*.txt.
//
//   node scripts/build-whatsnew-page.mjs           # rewrite WHATS_NEW.md
//   node scripts/build-whatsnew-page.mjs --check   # exit 1 if WHATS_NEW.md is stale
//
// release-notes/<version>.txt is the frozen, user-facing App Store copy for one
// release. This page renders those notes as a readable Markdown timeline; the
// raw release-notes/ directory stays as the App Store source and archive. The
// website's /whats-new.html renders the same files.

import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const notesDir = path.join(root, 'release-notes');
const featuresPath = path.join(root, 'features.json');
const outPath = path.join(root, 'WHATS_NEW.md');
const START = '<!-- generated from release-notes/*.txt by scripts/build-whatsnew-page.mjs; do not edit by hand -->';

const checkOnly = process.argv.includes('--check');
const features = JSON.parse(readFileSync(featuresPath, 'utf8')).features || [];

function semver(v) {
  return v.split('.').map(Number);
}
function compareVersions(a, b) {
  const x = semver(a);
  const y = semver(b);
  for (let i = 0; i < Math.max(x.length, y.length); i += 1) {
    const d = (x[i] ?? 0) - (y[i] ?? 0);
    if (d) return d;
  }
  return 0;
}

function parseNote(file) {
  const version = file.match(/^(\d+\.\d+\.\d+)\.txt$/)[1];
  const text = readFileSync(path.join(notesDir, file), 'utf8');
  let date = '';
  const highlights = [];
  const also = [];
  let mode = 'highlights';
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    if (line.toLowerCase().startsWith('release date:')) {
      date = line.split(':').slice(1).join(':').trim();
      continue;
    }
    const low = line.toLowerCase();
    if (low.includes('also in this')) {
      mode = 'also';
      continue;
    }
    if (['highlights', "english (what's new)", 'english'].includes(low.replace(/:$/, ''))) {
      mode = 'highlights';
      continue;
    }
    if (!line.startsWith('• ')) continue;
    const item = line.slice(2).trim();
    (mode === 'also' ? also : highlights).push(item);
  }
  return { version, date, highlights, also };
}

function splitTitle(item) {
  const idx = item.indexOf(' — ');
  if (idx === -1) return { title: null, body: item };
  return { title: item.slice(0, idx).trim(), body: item.slice(idx + 3).trim() };
}

function render() {
  if (!existsSync(notesDir)) {
    console.error('build-whatsnew-page: release-notes/ is missing');
    process.exit(2);
  }
  const files = readdirSync(notesDir).filter((f) => /^\d+\.\d+\.\d+\.txt$/.test(f));
  const notes = files.map(parseNote).sort((a, b) => compareVersions(b.version, a.version));

  const lines = [];
  lines.push(START);
  lines.push("# What's new in BayesChat");
  lines.push('');
  lines.push(
    'Release notes for every BayesChat version, newest first — new features, improvements and important fixes, written for users. ' +
      'The website renders the same notes at [bayeschat.xyz/whats-new.html](https://bayeschat.xyz/whats-new.html). ' +
      'For the full capability list see [FEATURES.md](FEATURES.md); the raw App Store copy stays in [release-notes/](release-notes/).'
  );
  lines.push('');
  lines.push('## Versions');
  lines.push('');
  for (const note of notes) {
    lines.push(`- [${note.version}](#${note.version.replace(/\./g, '')})${note.date ? ` — ${note.date}` : ''}`);
  }
  lines.push('');

  for (const note of notes) {
    const anchor = note.version.replace(/\./g, '');
    lines.push('');
    lines.push('---');
    lines.push('');
    lines.push(`<a id="${anchor}"></a>`);
    lines.push(`## ${note.version}${note.date ? ` — ${note.date}` : ''}`);
    if (note.highlights.length) {
      lines.push('');
      lines.push('### Highlights');
      lines.push('');
      for (const item of note.highlights) {
        const { title, body } = splitTitle(item);
        lines.push(title ? `- **${title}** — ${body}` : `- ${body}`);
      }
    }
    if (note.also.length) {
      lines.push('');
      lines.push('### Also in this update');
      lines.push('');
      for (const item of note.also) lines.push(`- ${item}`);
    }
    const added = features.filter((f) => f.since === note.version);
    if (added.length) {
      lines.push('');
      lines.push(
        `Features in this release: ${added.map((f) => `[${f.name}](FEATURES.md#${f.id})`).join(', ')}.`
      );
    }
  }
  lines.push('');
  return lines.join('\n');
}

const generated = render();
let current = '';
try {
  current = readFileSync(outPath, 'utf8');
} catch {
  // missing file is stale
}

if (current === generated) {
  console.log(`build-whatsnew-page: ${checkOnly ? 'OK — ' : ''}WHATS_NEW.md is up to date.`);
  process.exit(0);
}
if (checkOnly) {
  console.error('build-whatsnew-page: FAIL — WHATS_NEW.md is stale; run node scripts/build-whatsnew-page.mjs');
  process.exit(1);
}
writeFileSync(outPath, generated);
console.log('build-whatsnew-page: wrote WHATS_NEW.md.');
