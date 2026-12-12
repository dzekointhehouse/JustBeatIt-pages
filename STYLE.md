# Dancing Feet web style guide

Every page on dancingfeet.app shares one look: near-black surfaces, white text, a white button,
silver device frames, and pink and purple used only as glows and small accents. The values come
from the app's theme (`lib/src/core/theme/theme_constants.dart` in the app repo) so the website
and the app feel like one product.

## Files

| File | What it holds |
|---|---|
| `assets/css/tokens.css` | Every color, size, space, radius and effect, as `--df-*` variables. Brand colors and surfaces live only here; a one-off gradient stop may stay literal. |
| `assets/css/site.css` | Shared components (nav, buttons, store badges, chips, phone frame, cards, footer) and the two page templates below. |
| `assets/css/home.css` | Homepage-only layout (hero, feature rows, goals strip, final CTA). |
| `assets/img/` | Screenshots (`screens/`), store badges (`badges/`), icons and the social preview image (`og.jpg`). |

**Every page links `tokens.css` and `site.css`**, preloads `/assets/fonts/poppins-400.woff2` and `-600`, and adds the favicon
and `<meta name="theme-color" content="#08090b">`. Use absolute paths (`/assets/...`) so pages in
subfolders such as `/share/` work. Don't add page-level `<style>` blocks; add a component to
`site.css`, or a page stylesheet next to `home.css` if it really is one page only.

Fonts are self-hosted in `assets/fonts/` (Poppins, SIL Open Font License). Don't link Google Fonts or
other font CDNs: they share visitors' IP addresses with a third party.

## Page templates

- **Marketing** (`index.html`): `site-nav`, sections built from `.wrap`, `site-footer`.
- **Document** (`<body class="doc">`): support, privacy, terms, account deletion. Keep the existing
  markup (`.container`, `.subtitle`, `.section-number`, `.info-box`, `.highlight-box`,
  `.warning-box`, `.response-time`, `.email-box` with a `.btn-primary` link, `.steps`, `table`); `site.css` styles it. Wrap the content
  in `<main>` between the shared nav and footer.
- **Handoff** (`<body class="handoff">`): the `/share/` pages that open the app or send people to
  the store. Centered, app icon, one `.btn.btn-primary.btn-lg` and an optional `.btn.btn-ghost.btn-lg`.

## Color rules

- Background `--df-bg`; bands that need to sit apart use `--df-bg-raised` or `--df-surface`.
- Text is always white: `--df-text` for headings, `--df-text-soft` for body, `--df-text-dim` for
  captions. Nothing smaller than 13px.
- **Violet** (`--df-violet`) colors the headline `.accent`, **only in the hero and the final CTA**.
- **Pink** (`--df-pink`) is for kickers, bullets, icons and the `.row.pink` glow. Never body text.
- **Purple** (`--df-purple`) appears only as a glow (`--df-glow-purple`), never as text or a fill.
- No purple or tinted frames, borders or cards. Cards are dark gradients with a `--df-line` border.

## Components

- **Primary button** `.btn.btn-primary`: white-to-silver gradient, dark label, pill shape. One per
  view. Secondary actions use `.btn-ghost`.
- **Store badges** `.stores > a.store > img`: always both stores, App Store first, 54px tall
  (48px on phones). `badges/app-store.svg` and `badges/google-play.svg` are stand-ins: replace
  them with the official badges from Apple and Google at the same paths, unmodified.
- **Chips** `.chips > a.chip`: short feature names that jump to their section.
- **Phone frame** `.phone > img`: silver titanium frame drawn in CSS. Add `.cut` to crop the
  bottom of tall screenshots. Screenshots are 1206 x 2622 (iPhone), exported at 600px wide JPG.
  Never put a screenshot in a purple or colored frame.
- **Cards** `.card`, with `.card.lit` for the one card that should glow.
- **Feature list** `.points`: icon well (`.ico`) + bold lead-in + one sentence.
- **Footer** `.site-footer`: links keep 44px tap targets.

## Layout

- Content width `--df-max` (1180px), reading width `--df-max-text` (760px).
- Sections use `--df-section` padding (`--df-section-sm` on phones). Spacing follows the 4px
  scale `--df-s1` to `--df-s8`.
- Breakpoints: 980px (stack two-column rows), 600px (phones), 360px (small phones).
- Alternate section layouts (text left / right, wide media, pairs, strips) so the page doesn't
  repeat the same block. Check 390, 1000 and 1440px before shipping, with no horizontal scroll.

## Copy rules

- Speak to the dancer's benefit, not the feature's mechanics. Keep details out so the copy stays
  true when a feature changes ("Slow it down and repeat the hard parts", not tempo ranges).
- Sentence case. Page and section headlines (h1, h2) end with a period; card titles don't.
- US spelling, no Oxford comma, curly apostrophes (’).
- One idea per sentence; lead-ins of two or three words.
- Don't market features that aren't ready for everyone (the teacher tools are off the site for now).

## Images and meta

- Every image has meaningful `alt` text, `width` and `height`.
- `og.jpg` (1200 x 630) is the social preview. Regenerate it when the hero changes.
- The homepage carries `apple-itunes-app` (App Store ID 6752291467), canonical, Open Graph and
  Twitter tags. New pages should at least have a title, description and canonical.
