#!/usr/bin/env node
// Rails for the README header: every fact and every file it points at.
//
//   node scripts/check-readme.mjs
//
// The header is a small set of static claims — OS floor, devices, language
// count, price, version — plus artwork. Nothing renders it in CI, so the ways
// it can rot are exactly the ways a human would not notice:
//
//   1. The version badge keeps saying v1.1.4 after the release moved on. It is
//      derived from release.json, so this check just re-derives it.
//   2. A badge or logo file is renamed or deleted and the README shows a broken
//      image on GitHub, where nobody reloads the page to look.
//   3. The icon is replaced with a new one that lost its baked-in iOS corner
//      mask. In dark mode that reads as a pasted black square, which is subtle
//      enough to ship. The hero is pinned for the same reason, one step weaker:
//      a re-render reflows type, and the README assumes its 3:2 shape (860×573)
//      to sit under the badges without pushing the first paragraph away.
//   4. An asset is added to docs/badges, docs/brand or docs/screenshots and
//      never referenced, or removed from the README and left behind. The
//      screenshots are also checked against the Chinese README — same nine
//      frames, same paths — and against a size cap, because a frame exported at
//      its full 1320 px instead of 2× its displayed width is a 1 MB regression
//      nobody notices until the page is slow.
//
// Exit 0 = the header can be trusted, 1 = something above is wrong.

import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readRelease, renderVersionBadge } from './sync-version-badge.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const readmePath = path.join(root, 'README.md');
const readme = readFileSync(readmePath, 'utf8');
const readmeZh = readFileSync(path.join(root, 'README.zh-CN.md'), 'utf8');
const releaseJson = readFileSync(path.join(root, 'release.json'), 'utf8');

/** A screenshot is displayed at 240 px, so it ships at 2× that; anything past
 *  this is a full-resolution export that slipped through. */
const SCREENSHOT_MAX_BYTES = 200 * 1024;

/** Artwork whose bytes are load-bearing, not just present. */
const PINS = {
  // Rounded corners baked in (iOS 22.37% mask, transparent outside). The
  // unrounded originals live in the landing repo's assets/brand; see
  // docs/readme.md for the regeneration command.
  'docs/brand/icon.png': '00b7729cd21594d2f374604f6afedc651d508b2d45bc420557c52ee497256d94',
  'docs/brand/icon-dark.png': 'e7e07501944acce924d8cde6e944711810598c4334203b16da4d632453a9ed9b',
  // The App Store search card, downscaled to 2× its 860px display width. Source
  // of truth is bayeschat-landing's promo/appstore/2026-11-19/screens/search/
  // search-3x2.png; see docs/readme.md for the resize command.
  'docs/brand/hero-3x2.webp': '0124a59d1ecebf7b2907a3d9e6d9a5969f0b61569845f90dbecafeb2d63d3a4a',
  // Apple's own "Download on the App Store" badge, unmodified.
  'docs/brand/app-store.svg': 'a26fc5b38380272c92e9019a2eb8b45542a66814b3e2b203772db8904b9fb99f',
};

const failures = [];
const fail = (message) => failures.push(message);

// 1. Version badge follows release.json.
const release = readRelease(releaseJson);
const badgeFile = 'docs/badges/version.svg';
if (!existsSync(path.join(root, badgeFile))) {
  fail(`${badgeFile} is missing`);
} else if (readFileSync(path.join(root, badgeFile), 'utf8') !== renderVersionBadge(release)) {
  fail(
    `${badgeFile} does not match release.json (v${release.version} · build ${release.build}); ` +
      'run node scripts/sync-version-badge.mjs'
  );
}

// 2. Every referenced image exists, and every shipped asset is referenced.
function imagesIn(text, label) {
  const found = new Set();
  for (const match of text.matchAll(/(?:src|srcset)="([^"]+)"/g)) {
    for (const candidate of match[1].split(',')) {
      const src = candidate.trim().split(/\s+/)[0];
      if (!src || /^(https?:)?\/\//.test(src) || src.startsWith('data:')) continue;
      found.add(src);
      if (!existsSync(path.join(root, src))) fail(`${label} references ${src}, which does not exist`);
    }
  }
  return found;
}

const referenced = imagesIn(readme, 'README.md');
const referencedZh = imagesIn(readmeZh, 'README.zh-CN.md');
const shipped = new Set([...referenced, ...referencedZh]);

for (const dir of ['docs/badges', 'docs/brand']) {
  for (const name of readdirSync(path.join(root, dir))) {
    const rel = `${dir}/${name}`;
    if (!shipped.has(rel)) fail(`${rel} is committed but no README image uses it`);
  }
}

// The Chinese README shows the same frames in Chinese, from docs/screenshots/zh.
// The two sets must carry the same file names (so they cannot drift apart) and
// each README must use only its own language's set and every file in it.
const shotsDir = path.join(root, 'docs/screenshots');
const zhShotsDir = path.join(shotsDir, 'zh');
const enShots = readdirSync(shotsDir).filter((name) => statSync(path.join(shotsDir, name)).isFile()).sort();
const zhShots = existsSync(zhShotsDir)
  ? readdirSync(zhShotsDir).filter((name) => statSync(path.join(zhShotsDir, name)).isFile()).sort()
  : [];
if (zhShots.join('\n') !== enShots.join('\n')) {
  fail('docs/screenshots/zh must hold the same file names as docs/screenshots/ — the Chinese set drifted');
}
for (const name of enShots) {
  const rel = `docs/screenshots/${name}`;
  if (!referenced.has(rel)) fail(`${rel} is committed but README.md does not use it`);
  if (referencedZh.has(rel)) fail(`README.zh-CN.md uses the English screenshot ${rel}; use docs/screenshots/zh/${name}`);
  const bytes = statSync(path.join(root, rel)).size;
  if (bytes > SCREENSHOT_MAX_BYTES) {
    fail(
      `${rel} is ${Math.round(bytes / 1024)} KB, over the ${SCREENSHOT_MAX_BYTES / 1024} KB cap.\n` +
        '    Screenshots ship at 2× their 240 px display width (480 px) — see docs/readme.md.'
    );
  }
}
for (const name of zhShots) {
  const rel = `docs/screenshots/zh/${name}`;
  if (!referencedZh.has(rel)) fail(`${rel} is committed but README.zh-CN.md does not use it`);
  if (referenced.has(rel)) fail(`README.md uses the Chinese screenshot ${rel}`);
  const bytes = statSync(path.join(root, rel)).size;
  if (bytes > SCREENSHOT_MAX_BYTES) {
    fail(
      `${rel} is ${Math.round(bytes / 1024)} KB, over the ${SCREENSHOT_MAX_BYTES / 1024} KB cap.\n` +
        '    Screenshots ship at 2× their 240 px display width (480 px) — see docs/readme.md.'
    );
  }
}

// 3. Artwork bytes are what the header assumes.
for (const [rel, expected] of Object.entries(PINS)) {
  const file = path.join(root, rel);
  if (!existsSync(file)) {
    fail(`${rel} is missing`);
    continue;
  }
  const actual = createHash('sha256').update(readFileSync(file)).digest('hex');
  if (actual !== expected) {
    fail(
      `${rel} changed (sha256 ${actual.slice(0, 12)}…).\n` +
        '    If the new art is intentional, update PINS in scripts/check-readme.mjs.\n' +
        '    If the icon was replaced, re-bake the corner mask first — see docs/readme.md.\n' +
        '    If the hero changed, check that it is still 3:2 and that width/height in README.md match.'
    );
  }
}

// 4. The claims that a machine can check here. The language count and the price
//    live in the app repo and the store listing, so they stay manual: pinning
//    them would only move the place where they go stale.
for (const [needle, why] of [
  ['docs/badges/ios.svg', 'the iOS floor badge'],
  ['docs/badges/device.svg', 'the device badge'],
  ['docs/badges/languages.svg', 'the language badge'],
  ['docs/badges/pro.svg', 'the price badge'],
  ['docs/brand/app-store.svg', 'the App Store badge'],
  ['docs/badges/demo.svg', 'the watch-the-demo button'],
  ['https://bayeschat.xyz', 'the website button'],
]) {
  if (!readme.includes(needle)) fail(`README no longer shows ${why} (${needle})`);
}

if (failures.length) {
  console.error('check-readme: FAIL');
  for (const failure of failures) console.error(` - ${failure}`);
  process.exit(1);
}

const images = [...readme.matchAll(/<img\s/g)].length;
console.log(
  `check-readme: OK — v${release.version} · build ${release.build}, ` +
    `${images} images, ${Object.keys(PINS).length} pinned files`
);
