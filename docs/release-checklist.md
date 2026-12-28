# Publishing a release's capabilities

What moves when a release changes what the app can do, and which script checks
each step. The capability data lives in one place — `features.json` in the app
repo (MyChatGPT) — and everything public is generated from it.

```
MyChatGPT/features.json  ──sync-public-repo.mjs──▶  bayeschat-facade + bayeschat-landing
        (canonical)                                      │                        │
                                        build-readme-core.mjs            build-features.py & co.
                                        build-features-page.mjs          (features.html ×6 langs)
                                                │                        │
                                            README.md + FEATURES.md   bayeschat.xyz
```

## 1. App repo (MyChatGPT)

Edit `features.json` while developing the release:

- New or changed capability → add/update its entry: `id`, `name`, `summary`,
  `points`, `tier`, `since` (the release version), `status`, and the
  `translations.<lang>` copies when they exist.
- **Decide whether it is core.** Core features are marked `core: true`, listed
  in `coreOrder` (README order), and carry a `readme` object
  `{intro, points, note}` — the intro **must equal the summary** (check-features
  enforces it: the README intro IS the summary). A core feature that renders
  inside another feature's README section (like `asks-before-writes`) needs no
  separate section; give it the same `readmeSection`.
- Several features can share one README section; a `coreGroups` entry bundles
  them under one heading (e.g. `model-settings` = reasoning + context-window).
- Non-core features still belong in the catalogue — they render in FEATURES.md
  and features.html under their `readmeSection` ("Everything else" is fine).
- CHANGELOG.md and `release-notes/<version>.txt` as usual.

## 2. Sync to the public repos

```bash
node scripts/sync-public-repo.mjs
```

Copies `features.json` and `release-notes/` verbatim to both public repos and
writes `release.json` (version + build) into the facade repo.

## 3. Facade repo (fan3cn/bayeschat)

```bash
node scripts/build-readme-core.mjs    # regenerates the README core block
node scripts/build-features-page.mjs  # regenerates FEATURES.md
node scripts/build-whatsnew-page.mjs  # regenerates WHATS_NEW.md
node scripts/check-release.mjs        # new-feature triage + sync + retired-claim scan
node scripts/check-features.mjs       # full catalogue + README alignment rails
node scripts/check-readme.mjs         # README header, badges, screenshots
```

`check-release.mjs` lists every feature whose `since` equals the current
version — that is the "有没有新增功能" triage list; decide `core` for each before
publishing. Commit and push when green.

## 4. Landing repo (bayeschat-landing)

`features.json` is already synced. Rebuild the pages and check:

```bash
python3 scripts/build-features.py     # features.html ×6 languages
node scripts/check-features.mjs       # catalogue ↔ generated pages
node scripts/check-site.mjs           # crawl dist/ at three widths (after build-deploy-dir.py)
```

Then commit, push and deploy per the landing README.

## 5. Translations (when ready)

- `features.json`: fill `translations.<lang>` per feature (`name`, `summary`,
  `points`); missing translations fall back to English, and check-features
  fails on gaps for languages that are expected.
- `README.zh-CN.md` is still hand-written — its core sections are updated by
  hand when the English copy changes; the retired-claim scan keeps the old
  privacy wording out of it in the meantime.
