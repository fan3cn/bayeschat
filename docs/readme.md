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
| `docs/brand/hero-3x2.webp` | The App Store search card — the app on iPhone, iPhone Duo and iPad — at 2× the 860 px it is displayed at |
| `docs/brand/app-store.svg` | Apple's own "Download on the App Store" badge, unmodified |
| `docs/badges/*.svg` | The fact badges plus the website, watch-the-demo, Discord and X buttons, drawn here |

`docs/screenshots/*.webp` are the marketing frames shown further down the README.

## The hero image

The image under the buttons is the App Store's search-result card, not a
screenshot: it is the one piece of art that shows the app on all three devices at
once. Its source of truth is the landing repo:

```
promo/appstore/2026-11-19/screens/search/search-3x2.png    3840×2560
```

and it is copied here as a 1720 px WebP — 2× the 860 px GitHub displays it at:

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

## Keeping it honest

The version badge is the only part that changes on its own schedule, so it is not
written by hand. It is derived from `CHANGELOG.md`, which the release step copies
into this repository anyway: the newest `## [x.y.z]` heading gives the marketing
version, its metadata comment gives the build.

```bash
node scripts/sync-version-badge.mjs          # rewrite docs/badges/version.svg
node scripts/check-readme.mjs                # exit 0 = the whole header is consistent
```

`check-readme.mjs` fails when:

- the version badge disagrees with `CHANGELOG.md`;
- the README references an image that is not in the repository, or an asset in
  `docs/badges` / `docs/brand` is committed but unused;
- the icon, the dark icon, the hero or Apple's badge have different bytes than the
  pins in the script — which catches an icon replaced without its corner mask, and
  a hero re-rendered at an aspect ratio the README's `width`/`height` do not match;
- one of the five badges, the website button or the watch-the-demo button has been
  dropped from the header.

The release step runs both commands after copying `CHANGELOG.md`; see the app
repository's `AGENTS.md`.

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
