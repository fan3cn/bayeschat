#!/usr/bin/env node
// Release-day rails: what changed in features.json, and whether the generated
// pages and the README core block are still in sync with it.
//
//   node scripts/check-release.mjs
//
// 1. Reports the features whose `since` equals the current release version —
//    for each one a human decides whether it joins `core` (and needs `readme`
//    copy and translations).
// 2. Re-runs the generator checks: the README core block and FEATURES.md.
// 3. Scans the public docs for claims the privacy correction retired, so the
//    old wording cannot come back through a hand-edit.
// 4. Scans features.json itself (every language) for the same retired claims.
// 5. Requires the privacy copy — every language — to name the built-in tools'
//    third-party services (Exa, Open-Meteo).

import { existsSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let failures = 0;
const fail = (message) => { console.error(` - ${message}`); failures += 1; };

// 1. New features in this release.
const release = JSON.parse(readFileSync(path.join(root, 'release.json'), 'utf8'));
const data = JSON.parse(readFileSync(path.join(root, 'features.json'), 'utf8'));
const fresh = data.features.filter((f) => f.since === release.version);
console.log(`check-release: release ${release.version} (build ${release.build})`);
if (!fresh.length) {
  console.log('  no feature carries this version in `since` — nothing new to triage.');
} else {
  console.log(`  features with since=${release.version} — for each, decide: core? readme copy? translations?`);
  for (const f of fresh) {
    console.log(`    ${f.core ? '[core]' : '      '} ${f.id} — ${f.name}`);
  }
}

// 2. Generated pages in sync with features.json.
for (const script of ['scripts/build-readme-core.mjs', 'scripts/build-features-page.mjs']) {
  const run = spawnSync(process.execPath, [path.join(root, script), '--check'], { cwd: root, encoding: 'utf8' });
  if (run.status !== 0) fail((run.stderr || run.stdout || `${script} --check failed`).trim());
}

// 3. Retired claims. The privacy correction (Dec 2026) replaced "requests go
// only to your provider and MCP servers" and friends with wording that names
// the third-party services the built-in tools contact. These phrases must not
// return by hand-edit; the generated block cannot contain them because its
// copy lives in features.json.
const RETIRED = [
  'go only to your provider and MCP servers',
  'only two that leave the device',
  'exactly two kinds of hosts',
  '请求只发给你配置的服务商和 MCP 服务器。',
  '请求只会发往两类主机',
];
for (const file of ['README.md', 'README.zh-CN.md', 'FEATURES.md']) {
  const p = path.join(root, file);
  if (!existsSync(p)) continue;
  const text = readFileSync(p, 'utf8');
  for (const phrase of RETIRED) {
    if (text.includes(phrase)) fail(`${file} still says "${phrase}"`);
  }
}

// 4. The same scan against features.json itself, every language included —
// the English copy was corrected but the translations drifted, and the
// generated features pages rendered the retired claim in five languages.
const strings = [];
const collect = (v) => {
  if (typeof v === 'string') strings.push(v);
  else if (Array.isArray(v)) v.forEach(collect);
  else if (v && typeof v === 'object') Object.values(v).forEach(collect);
};
collect(data);
for (const s of strings) {
  for (const phrase of RETIRED) {
    if (s.includes(phrase)) fail(`features.json still says "${phrase}"`);
  }
}

// 5. Privacy rail: the corrected claim names the built-in tools' third-party
// services. Every language must carry them too — a translation that only says
// "requests go to your provider and MCP servers" is the retired claim again.
const privacy = data.features.find((f) => f.id === 'privacy');
const enSlots = [['summary', privacy.summary], ['points[1]', privacy.points[1] || '']];
for (const [label, text] of enSlots) {
  for (const svc of ['Exa', 'Open-Meteo']) {
    if (!text.includes(svc)) fail(`privacy ${label} is missing "${svc}"`);
  }
}
for (const [lang, t] of Object.entries(privacy.translations || {})) {
  const tSlots = [['summary', t.summary || ''], ['points[1]', (t.points || [])[1] || '']];
  for (const [label, text] of tSlots) {
    for (const svc of ['Exa', 'Open-Meteo']) {
      if (!text.includes(svc)) fail(`privacy ${lang} ${label} is missing "${svc}"`);
    }
  }
}

if (failures) {
  console.error(`check-release: ${failures} problem(s).`);
  process.exit(1);
}
console.log('check-release: OK — generated pages in sync, no retired claims.');
