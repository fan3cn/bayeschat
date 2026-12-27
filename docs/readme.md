# The README header

`README.md` opens with a centred block: logo, name, one-line pitch, fact badges,
an App Store badge, a website button, Discord and X buttons, a hero image of the
app on all three devices, a watch-the-demo button and jump links.
Everything in it is a static file in this repo — the badges are committed SVG,
not `img.shields.io` URLs.

That is a deliberate choice. The product's claim is "no tracking, no analytics
SDK, no third-party telemetry", so its own front page should not fetch images
from a third-party server every time somebody loads it.

## What lives where

| Path | What it is |
| --- | --- |
| `docs/brand/icon.png` | The app icon with its iOS corner mask baked in, for GitHub's light theme |
| `docs/brand/icon-dark.png` | The same for `prefers-color-scheme: dark`, picked by `<picture>` |
| `docs/brand/hero-3x2.webp` | The English 3:2 hero card — the app on iPhone, iPhone Duo and iPad — at 2× the 860 px it is displayed at |
| `docs/brand/hero-3x2.zh.webp` | The Chinese 3:2 hero card used by `README.zh-CN.md` |
| `docs/brand/app-store.svg` | Apple's own "Download on the App Store" badge, unmodified |
| `docs/badges/*.svg` | The fact badges plus the website, watch-the-demo, Discord and X buttons, drawn here |
| `docs/screenshots/iphone-*.webp` | The nine marketing frames in the Screenshots section, at 2× their 240 px display width |

## The hero image

The images under the buttons are the 3:2 README hero cards: one per language,
showing the app on all three devices, with the current positioning copy set in
Geist (English) and PingFang SC (Chinese) — the same faces as the App Store
screenshot set. Their source of truth is the landing repo:

```
promo/readme/hero-3x2-en.png    3840×2560  (python3 scripts/build-readme-hero.py)
promo/readme/hero-3x2-zh.png    3840×2560
```

and they are copied here as 1720 px WebPs — 2× the 860 px GitHub displays them at:

```bash
python3 - <<'PY'
from PIL import Image
src = "promo/appstore/2026-11-19/screens/search/search-3x2.png"   # landing repo
im = Image.open(src).convert("RGB")
w = 1720
im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(
    "docs/brand/hero-3x2.webp", "WEBP", quality=85, method=6)
PY
```

The card is 3:2, so the `<img>` pins `width="860" height="573"` — the no-layout-
shift size at the width it is displayed. Re-cut the art at another aspect ratio
and those two numbers change with it. `check-readme.mjs` pins the WebP's bytes,
so a new render is looked at rather than quietly shipped.

**The play button is next to the image, not on it.** Until 1.1.9 this slot held
`docs/brand/demo-hero.png`, a still of the film with a play button drawn into the
art, and it was the only thing in the header that showed the app at all. It was
replaced because the card says more (three devices) at the same weight, and
because the button could then be a static SVG rather than a picture that has to
be re-rendered whenever the film is re-cut. The still is gone from this repo;
`scripts/build-demo-hero.mjs` in the landing repo still builds it.

Do not put this card above the logo and the pitch line. It carries its own
wordmark and tagline, which is exactly what an earlier attempt did with a
`readme-banner.webp` and why that attempt was reverted: at that height the image
repeats the header instead of adding to it.

## The screenshots section

The nine frames under `## Screenshots` are the same generated App Store pages the
hero comes from, one row of three per idea:

| README file | Landing source (`promo/appstore/2026-12-12/screens/`) | What it shows |
| --- | --- | --- |
| `iphone-02-calendar.webp` | `iphone/02-calendar.png` | The calendar, changed from chat |
| `iphone-03-asks-first.webp` | `iphone/03-asks-first.png` | An ask_user form before acting |
| `iphone-04-cited-answer.webp` | `iphone/04-cited-answer.png` | A cited web-search answer |
| `iphone-05-any-model.webp` | `iphone/05-any-model.png` | The provider sheet |
| `iphone-06-chat-preset.webp` | `iphone/06-chat-preset.png` | Chat Presets |
| `iphone-07-memory.webp` | `iphone/07-memory.png` | Memory |
| `iphone-08-background.webp` | `iphone/08-background.png` | A background run, live in the Dynamic Island |
| `iphone-09-controls.webp` | `iphone/09-controls.png` | Reasoning levels and session parameters |
| `iphone-10-rendering.webp` | `iphone/10-rendering.png` | LaTeX, headings and lists as they stream |

**`iphone-01-tools.webp` is deliberately absent.** The cover page repeats the
wordmark, the feature chips and the tagline, and the hero above already says
all of it. **`iphone-11-your-colors.webp` is also absent**, cut to keep the
section at three rows of three — the appearance settings were shown in the
2026-11-19 batch and are not a 2.0 headline. If a tenth frame is ever wanted,
it is the one to bring back, as a fourth row.

Each frame is displayed at 240 px, so it ships at 480 px — 2× — and that is where
the 20–45 KB per file comes from. Re-export after a new batch lands:

```bash
python3 - <<'PY'
from pathlib import Path
from PIL import Image

src = Path.home() / "git/bayeschat-landing/promo/appstore/2026-12-12/screens/iphone"
out = Path("docs/screenshots")
for page in ["02-calendar", "03-asks-first", "04-cited-answer", "05-any-model",
             "06-chat-preset", "07-memory", "08-background", "09-controls",
             "10-rendering"]:
    im = Image.open(src / f"{page}.png").convert("RGB")
    im.resize((480, round(im.height * 480 / im.width)), Image.LANCZOS).save(
        out / f"iphone-{page}.webp", "WEBP", quality=82, method=6)
PY
```

Two things about this section are checked rather than remembered
(`scripts/check-readme.mjs`): every file here must be used by **both** READMEs —
the Chinese one shows the same nine frames at the same paths — and no file may
pass 200 KB, which is what a full-resolution export looks like. There are no
`<sub>` captions under the rows on purpose: every frame carries its own headline,
and at 240 px wide that headline is still legible.

Alt text describes what is on the screen, never the headline printed above it.
The headline is visible text; repeating it in `alt` only makes the section longer
for a screen reader. See the existing nine for the register. (Note the 08-background
frame is a rendered mock of the film's lock-screen scene, not a live screenshot.)

## The Chinese README

`README.zh-CN.md` is a full translation of the English README, kept in sync by hand
rather than generated. It uses the same artwork and the same jump links, and its nav
row links back to `README.md`. The English README's nav row links to it as
`简体中文`, so each version can be reached from the other.

It is deliberately not covered by `check-readme.mjs`: that script checks the English
header's claims and pinned artwork bytes. If the version, price or language count
changes, update the Chinese README in the same commit.

## The claims in the badges

Five badges, all of them checkable facts, none of them vanity:

| Badge | Where the truth lives |
| --- | --- |
| `iOS 17+` | `IPHONEOS_DEPLOYMENT_TARGET` in the app project |
| `iPhone & iPad` | `TARGETED_DEVICE_FAMILY` in the app project |
| `22 languages` | `LanguageSettings.supported` in the app repo |
| `Pro $14.99 once` | The App Store listing and the site's pricing section |
| `v1.1.5 · build 48` | Derived — see below |

There is deliberately no CI, coverage, downloads or license badge. The repository
has no CI and no `LICENSE` file, so those would either be fabricated or need a
dynamic badge service.

## Screenshot language sets

`docs/screenshots/` carries the English frames used by `README.md`;
`docs/screenshots/zh/` carries the same nine frames in Chinese for
`README.zh-CN.md`. The two directories must hold the same file names, and
`check-readme.mjs` fails when one README reaches into the other language's set.

## Keeping it honest

The version badge is the only part that changes on its own schedule, so it is not
written by hand. It is derived from `release.json` at the repository root, which
the app repository's release sync writes alongside `release-notes/`: it carries
the marketing version and the build number for the latest release. The technical
`CHANGELOG.md` stays in the app repository and is not mirrored here.

```bash
node scripts/sync-version-badge.mjs          # rewrite docs/badges/version.svg
node scripts/check-readme.mjs                # exit 0 = the whole header is consistent
```

`check-readme.mjs` fails when:

- the version badge disagrees with `release.json`;
- the README references an image that is not in the repository, or an asset in
  `docs/badges`, `docs/brand` or `docs/screenshots` is committed but unused;
- a screenshot is shown by only one of the two READMEs, or is over 200 KB;
- the icon, the dark icon, the hero or Apple's badge have different bytes than the
  pins in the script — which catches an icon replaced without its corner mask, and
  a hero re-rendered at an aspect ratio the README's `width`/`height` do not match;
- one of the five badges, the website button or the watch-the-demo button has been
  dropped from the header.

The release step runs both commands after copying `release-notes/`, `features.json`
and `release.json`; see the app repository's `AGENTS.md`.

## Changing the artwork

The icons are the landing repo's `assets/brand/icon.png` and `icon-dark.png` —
`bayeschat-landing` owns brand art — with the iOS corner mask (22.37% radius,
transparent outside) baked in. GitHub cannot clip an `<img>`, and without the mask
the dark tile reads as a pasted black square.

Regenerate from the landing repo:

```bash
python3 - <<'PY'
from PIL import Image, ImageDraw
from pathlib import Path

def round_corners(src, dst):
    im = Image.open(src).convert("RGBA")
    w, h = im.size
    s = 4
    mask = Image.new("L", (w * s, h * s), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, w * s - 1, h * s - 1), radius=int(w * s * 0.2237), fill=255)
    im.putalpha(mask.resize((w, h), Image.LANCZOS))
    im.save(dst)

brand = Path.home() / "git/bayeschat-landing/assets/brand"
round_corners(brand / "icon.png", Path("docs/brand/icon.png"))
round_corners(brand / "icon-dark.png", Path("docs/brand/icon-dark.png"))
PY
```

Then update the two `docs/brand/icon*.png` pins in `scripts/check-readme.mjs` to
the new sha256 values the check reports. A new badge is the same shape as the
existing ones: an opaque pill, white 600-weight text, `#3C5FBE` fill (white text
clears 4.5:1 on it), 20px tall.
