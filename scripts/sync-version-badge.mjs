#!/usr/bin/env node
// Regenerate docs/badges/version.svg from release.json.
//
// The technical CHANGELOG.md stays in the app repository and is not mirrored
// here. release.json is the one small release fact this repository carries:
// the marketing version and the build number for the latest release. The app
// repository's release sync writes it; reading both here means the badge cannot
// disagree with the release.
//
//   node scripts/sync-version-badge.mjs          # rewrite the badge
//   node scripts/sync-version-badge.mjs --check  # exit 1 if it is stale
//
// The SVG is hand-drawn, not a shields.io URL: the product sells "no third-party
// requests", so its own README should not fetch images from someone else's
// server on every view.

import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const releasePath = path.join(root, 'release.json');
const badgePath = path.join(root, 'docs/badges/version.svg');

const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const INK = '#24292F';

export function readRelease(releaseJson) {
  let data;
  try {
    data = JSON.parse(releaseJson);
  } catch (error) {
    throw new Error(`release.json is not valid JSON: ${error.message}`);
  }
  const version = String(data.version || '');
  const build = data.build;
  if (!/^\d+\.\d+\.\d+$/.test(version)) {
    throw new Error('release.json needs a semantic version such as "2.0.1"');
  }
  if (!Number.isInteger(build) || build < 1) {
    throw new Error('release.json needs an integer build number');
  }
  return { version, build };
}

function badgeSvg(text, { bg = INK, size = 11, height = 20, pad = 22, perChar = 6.4 } = {}) {
  const width = Math.round([...text].length * perChar + pad);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${text}">
  <title>${text}</title>
  <rect width="${width}" height="${height}" rx="5" fill="${bg}"/>
  <text x="${width / 2}" y="${height / 2}" font-family="${FONT}" font-size="${size}" font-weight="600"
        fill="#FFFFFF" text-anchor="middle" dominant-baseline="central" letter-spacing="0.2">${text}</text>
</svg>
`;
}

export function renderVersionBadge({ version, build }) {
  return badgeSvg(`v${version} \u00b7 build ${build}`);
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const check = process.argv.includes('--check');
  const release = readRelease(readFileSync(releasePath, 'utf8'));
  const expected = renderVersionBadge(release);
  let current = '';
  try {
    current = readFileSync(badgePath, 'utf8');
  } catch {
    // Missing badge is the same failure as a stale one, reported below.
  }

  if (current === expected) {
    console.log(`version badge OK: v${release.version} · build ${release.build}`);
  } else if (check) {
    console.error(
      `version badge is stale: release.json says v${release.version} · build ${release.build}.\n` +
        'Run: node scripts/sync-version-badge.mjs'
    );
    process.exit(1);
  } else {
    writeFileSync(badgePath, expected);
    console.log(`version badge written: v${release.version} · build ${release.build}`);
  }
}
