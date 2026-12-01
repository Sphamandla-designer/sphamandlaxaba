# DESIGN.md — Sphamandla Xaba Portfolio Design System

The design system the portfolio uses now. It is set by the homepage
(`src/home/home.css`) and applied to every other page by
`src/styles/10-system.css`, which loads last and re-points the older site
tokens. Where the code and this file disagree, the code wins. Update this
file when you change the code.

> **Superseded layers.** `src/styles/01-tokens.css` (Action Blue, SF Pro,
> white/parchment tiles) and the per-project accents at the top of
> `src/styles/09-case.css` belong to the earlier system. They still compile,
> but `10-system.css` overrides them. Don't use them in new work.

---

## 1. Principles

1. **A black frame with grey paper.** The page is near-black. Featured
   content sits on light grey "paper" panels inside it, with a 14px black
   border around them.
2. **Monochrome only.** Black, white and greys. No accent colour, gradients
   or glows in the portfolio's own UI. Colour comes only from product
   screens, the ManaGEM design-system board and the GEMIS brand board,
   because they show the products, not the portfolio.
3. **One tight neo-grotesk.** Inter for everything, set tight (negative
   tracking). Archivo Expanded is the only second voice, used small, wide
   and uppercase for the plate, the strip and seals.
4. **Small rectangles, north-east arrows.** Controls are 4px-radius
   rectangles with an arrow that nudges up and to the right on hover.
5. **One alignment line.** Every page is full-bleed on `--line`. Content
   starts where the tabs start and ends the same distance from the right
   edge.
6. **Evidence over decoration.** Missing content never appears as fact
   (`todo()` → `CONTENT-NEEDED.md`). Status is shown with words and shapes,
   never colour alone.
7. **Motion is an enhancement.** It runs only under `.motion`, never with
   reduced motion, and animates only `transform`, `opacity` and
   `clip-path`. Without JS the page is static and complete.

---

## 2. Colour

### 2.1 Core palette

| Token | Value | Role |
| --- | --- | --- |
| `--black` | `#0a0a0a` | Page canvas, the frame |
| `--card` | `#161618` | Dark cards, stages, work panels |
| `--card2` | `#202023` | Raised dark surface, bento cards, chips |
| `--rule` | `#2e2e31` | Hairlines on black |
| `--rule2` | `#46464a` | Stronger outlines (buttons, containers, accordions) |
| `--text` | `#f2f2f2` | Primary text on black; "primary" fill on dark |
| `--mute` | `#9a9a9e` (home) / `#8e8e92` (site) | Secondary text on black |
| `--dim` | `#7b7b7f` | Unlit words in the statement reveal |
| `--paper` | `#e3e3e3` | Light grey panels |
| `--paper2` | `#d2d2d2` | Nested surface on paper (pills, tags, duo holder) |
| `--paper-ink` | `#1b1b20` | Text and fills on paper (`--ink` inside `home.css`) |
| `--paper-ink2` | `#55555a` | Secondary text on paper (`--ink2` in `home.css`) |
| `--paper-rule` | `rgba(27,27,32,.16)` | Hairlines on paper |

Supporting greys: `#96969a` / `#8e8e92` mid-grey cards, `#6a6a6e` inactive
tab text, `#8c8c90` muted second clause in headlines, `#efefef` light media
mat, `#0e0e0f` dark media mat, `#fff` tabs holder and hover state of paper.

> **Naming caveat.** In `home.css`, `--ink` means the *paper* ink
> (`#1b1b20`). Site-wide, `--ink` is re-pointed to `--text` (`#f2f2f2`) and
> the paper ink is `--paper-ink`. Use `--paper-ink*` in shared code.

### 2.2 Semantic aliases (site-wide, `10-system.css`)

| Alias | Resolves to |
| --- | --- |
| `--canvas` / `--nav` | `--black` |
| `--canvas-soft` | `--card` |
| `--canvas-softer` | `#111113` |
| `--surface-pressed`, `--black-elevated`, `--divider-soft` | `--card2` |
| `--ink`, `--primary`, `--accent`, `--link`, `--on-dark` | `--text` |
| `--on-primary` | `--paper-ink` |
| `--primary-focus` | `#ffffff` |
| `--body` | `#9a9a9e` |
| `--ink-80` | `#cfcfd2` |
| `--hairline` | `--rule` |
| `--band` / `--on-band` / `--on-band-mute` / `--band-soft` | paper / paper-ink / paper-ink2 / paper2 |

### 2.3 Role flip on paper

Inside a paper panel (`.card--dark`, `.cs-section--dark > .wrap`,
`.mx-sec--band`, `.mx-card--accent`, `.cx-next`) the roles invert:
`--primary`/`--accent`/`--link` → `--paper-ink`, `--on-primary` → `#fff`,
`--hairline` → `--paper-rule`, `--body` → `--paper-ink2`, and focus →
`#000`.

### 2.4 Contrast (WCAG 2.x)

| Pair | Ratio |
| --- | --- |
| `#f2f2f2` on `#0a0a0a` | 17.7 : 1 |
| `#9a9a9e` on `#0a0a0a` / `#161618` / `#202023` | 7.1 / 6.5 / 5.8 : 1 |
| `#8e8e92` on `#0a0a0a` | 6.1 : 1 |
| `#7b7b7f` on `#0a0a0a` (unlit words, decorative) | 4.7 : 1 |
| `#1b1b20` on `#e3e3e3` | 13.4 : 1 |
| `#55555a` on `#e3e3e3` | 5.8 : 1 |
| `#6a6a6e` on `#fff` (inactive tab) | 5.4 : 1 |
| `#1b1b20` on `#8e8e92` / `#96969a` (mid cards) | 5.3 / 5.8 : 1 |

All body-size text pairs clear 4.5:1. Keep it that way: don't put text on a
grey lighter than `#7b7b7f` over black.

### 2.5 Product colours (exempt)

These appear only inside product imagery and boards:

- **ManaGEM design system:** its own tokens (Outfit + JetBrains Mono),
  read from the prototypes' stylesheets (`managem-ds.mjs`,
  `05-managem-ds.css`). ManaGEM red `--mx-red` is neutralised to `--text`
  in portfolio chrome.
- **GEMIS brand board:** `08-case-gemis.css`.
- **Old per-project accents** (`09-case.css`: ManaGEM `#0b5cad`, WasteMart
  `#0f6e66`, GEMIS `#0a1230`) are overridden to `--text` / `--paper-ink`.

---

## 3. Typography

### 3.1 Families

| Token | Stack | Use |
| --- | --- | --- |
| `--font` | `'Inter', 'Helvetica Neue', Helvetica, Arial, system-ui, sans-serif` | Everything |
| `--wide` | `'Archivo', var(--font)` at `font-stretch: 112–122%` | Plate name, strip, seals, numerals in the duo/now cards |

Both are self-hosted variable WOFF2 in `assets/fonts/` (OFL), with
`font-display: swap`. Body: `400 1rem/1.5`, `letter-spacing: -0.011em`,
antialiased.

### 3.2 Display styles (homepage classes)

| Style | Spec | Where |
| --- | --- | --- |
| **Title** `.title` | `500 clamp(3rem, 1.2rem + 5.6vw, 6.75rem)/0.86`, `-0.07em`, UPPERCASE | Section titles on home |
| Hero title | `.title` at `clamp(2.75rem, .5rem + 4.7vw, 5.875rem)` | Hero |
| Title md `.title--md` | `clamp(2.25rem, 1.2rem + 3.6vw, 4.5rem)/0.9`, `-0.065em` | Smaller section titles |
| Title `<i>` | Upright, `--ink2` on paper / `#77777c` on black | Second half of a title, dimmed |
| Title `<sup>` | `700` Archivo 118%, `clamp(.75rem, …, 1.0625rem)` | Counter beside a title (e.g. "(03)") |
| **Statement** `.say__t` | `300 clamp(1.75rem, 1rem + 3vw, 3.75rem)/1.13`, `-0.045em`, centred, balanced | Manifesto and contact headline |
| Project name `.pj__name` | `500 clamp(2.25rem, 1.1rem + 2.9vw, 4.25rem)/0.9`, `-0.07em`, UPPERCASE | Work cards, next-case card |
| Bento title | `400 clamp(1.75rem, 1.2rem + 1.9vw, 3rem)/1.06`, `-0.045em` | |
| Accordion name | `400 clamp(1.375rem, 1rem + 1.5vw, 2.25rem)/1.05`, `-0.05em` | Capabilities, `.row__title` |
| Big numerals | `500 clamp(2–5rem)/0.82–1`, `-0.06…-0.08em`, tabular | KPI cards, process step numbers, rail counter |
| Footer name | `500 clamp(1.75rem, 1.2rem + 2vw, 3rem)/0.95`, `-0.065em`, UPPERCASE | |

### 3.3 Scale tokens (site-wide, `10-system.css`)

| Token | Value |
| --- | --- |
| `--display-xxl` | `500 clamp(2.25rem, 1.2rem + 3.6vw, 4.5rem)/0.92` — page titles, UPPERCASE, `-0.065em` |
| `--display-xl` | `400 clamp(1.75rem, 1.2rem + 1.9vw, 3rem)/1.06` — section titles, sentence case, `-0.045em` |
| `--display-lg` | `400 clamp(1.625rem, 1.2rem + 1.4vw, 2.5rem)/1.08` |
| `--display-md` | `500 clamp(1.375rem, 1.15rem + 0.8vw, 1.75rem)/1.08` — h3, `-0.05em` |
| `--display-sm` | `500 1.25rem/1.15` |
| `--body-lg` | `400 clamp(1.0625rem, 1rem + 0.4vw, 1.3125rem)/1.4` — ledes |
| `--body-md` | `400 1rem/1.5` |
| `--body-md-strong` | `500 1rem/1.3` |
| `--body-sm` | `400 0.875rem/1.45` |
| `--body-sm-strong` | `600 0.875rem/1.3` |
| `--caption` | `500 0.8125rem/1.35` |
| `--button-md` | `500 0.875rem/1` |

### 3.4 Rules

- **Page titles** are tight, uppercase, weight 500. **Section titles** are
  light (400/300) and in sentence case. Don't mix the two.
- Headings use weight 500 and `-0.045em` tracking by default.
- A headline's second clause is dimmed with a `<span>` (`#8c8c90`), never
  coloured.
- Labels and metadata are `600 0.8125rem` UPPERCASE with `0` tracking.
- Use `text-wrap: balance` on titles and `pretty` on prose. The reading
  measure for case-study prose is `62ch`.
- Numbers in counters use `font-variant-numeric: tabular-nums`.

---

## 4. Spacing & layout

### 4.1 Frame tokens

| Token | Desktop | ≤ 899px |
| --- | --- | --- |
| `--edge` (frame thickness, gap between stacked panels) | `14px` | `8px` |
| `--line` (the alignment line = edge + 20) | `34px` | `16px` |
| `--pad` (inside panels) | `clamp(18px, 2.4vw, 34px)` | |
| `--gutter` | `= --line` site-wide (home: `clamp(18px, 3.4vw, 48px)`) | |
| `--sec` (section rhythm) | `clamp(80px, 11vw, 168px)` | |
| `.section` (inner pages) | `clamp(40px, 6vw, 88px)` block padding | |
| `--container` | `1320px` (home), `1200px` (`.cx`) | |

`.wrap` is always `width: 100%; padding-inline: var(--line)`, with no max
width. `main` is pushed down by `--line + 54px + clamp(20px, 3vw, 44px)` to
clear the fixed tabs.

### 4.2 Case-study grid (`.cx`)

12 columns, `--cx-s3` (24px) gutters. Labels in columns 1–3 (`--cx-rail`),
reading text in 4–10 (max `62ch`), visuals span all 12. Spacing scale
`--cx-s1…s7` = **8 · 16 · 24 · 32 · 48 · 64 · 96**, section padding
`clamp(56px, 8vw, 112px)`. Image size is set by role (screen, duo, trio,
phones, strip), so images of the same kind are always the same size.

### 4.3 Breakpoints

| Width | Change |
| --- | --- |
| ≤ 1199 / ≥ 900 | Hero date drops its long form |
| ≤ 1099 | Bento and capabilities stack; work cards go 1:1; chapter links move under the tabs (scroll padding 172px) |
| ≤ 899 | `--edge` 8, `--line` 16; hero becomes a single column (photo below text, pill/base/now hidden); work cards stop being sticky and put media first at 4:3; footer 2 columns; strip loses its right item |
| ≤ 599 | Bento cards 1 column; tabs `0 11px` at 13px; titles `clamp(2.75rem, 16vw, 4.25rem)`; buttons in rows go full width; the "Contact me" CTA is hidden |

---

## 5. Shape & elevation

| Token / use | Value |
| --- | --- |
| `--r-sm`, `--r-md`, `--r-lg` | `4px` (buttons, panels, chips, media) |
| `--r-xl` | `6px` (cards, bento cards) |
| Tabs holder / chapter holder | `8px` (inner tab `5px`) |
| Outlined container `.box`, `.bento`, `.card--form` | `18px`, `1px solid --rule2` |
| Pills, status badges, caption chips | `999px` |
| Phone frames | `24px` (20px on mobile) with a `5px #000` bezel ring |

Shadows are rare and always dark:

- **Tabs:** `0 1px 2px rgba(0,0,0,.08), 0 12px 32px -12px rgba(0,0,0,.35)`
- **Product shot** `--shadow-product`: `0 30px 60px -24px rgba(0,0,0,.6)`
  plus a `1px --rule` ring
- **Stacked work panel:** `0 -24px 48px -24px #000` (casts upward onto the
  panel beneath)
- Dark surfaces use an `inset 0 0 0 1px --rule` ring instead of a border.

Use translucency only on floating controls over imagery: the plate
(`rgba(22,22,26,.82)` + blur 10), the glass tiles, the play toggle and the
chapter holder (`rgba(22,22,24,.86)` + blur 14).

---

## 6. Iconography

- Inline SVG, 16×16 viewBox, stroke `1.6–1.7`, round caps and joins,
  `currentColor`. Default render size 20px; 13px inside buttons and 12px
  inside chips.
- Set in `icon` in `src/layout.mjs`: `arrow`, `external` (the north-east
  arrow, the signature glyph), `download`, `copy`, `menu`, `close`
  (`sun`/`moon` are kept but unused; there is one dark theme).
- Bullets are 9px filled circles (`.dot::before`). In-text bullets are 5px.

---

## 7. Components

### 7.1 Navigation

- **Tabs** (`.tabs`): a white holder fixed at `left/top: var(--line)`,
  `5px` padding, `8px` radius. Each tab is 44px tall with `0 20px` padding
  and `500 .875rem` text in `#6a6a6e`. The current tab is a `--paper-ink`
  fill with white text. Hover darkens the text to ink.
- **Contact CTA** (`.tabs-cta`): a primary button aligned to the tabs' row
  at the right `--line`. Hidden on the contact page and below 600px.
- **Chapter links** (`.cx-toc`, `.mx-chapters`): a second, dark holder on
  the tabs' row, aligned right. Sticky at `top: var(--line)`, background
  `rgba(22,22,24,.86)` with blur 14 and a `--rule2` ring. The current
  chapter is a `--text` fill with paper-ink text. A 2px progress bar runs
  along the bottom. Below 1100px it drops to the row under the tabs.
- **Skip link:** a `--text` pill that slides in from the top on focus.

### 7.2 Buttons (`.btn`, `.cx-btn`, `.back`, `.mx-next__btn`)

Shared base: `inline-flex`, `space-between`, `gap 22px`, `min-height 44px`,
`padding 0 16px`, `radius 4px`, `500 .875rem/1`, `-0.01em`. Transitions:
background, colour and box-shadow at 200ms.

| Variant | Rest | Hover |
| --- | --- | --- |
| `--primary` (site) / `--paper` (home) | `--text` fill, paper-ink text | `#fff` |
| `--ink` (home, on paper) | `--paper-ink` fill, white text | `#000` |
| `--secondary` / `--subtle` / `--line` | transparent, `inset 1px --rule2` | fill `--text`, paper-ink text |
| Outline on paper | `inset 1px rgba(27,27,32,.4)` | fill `--paper-ink`, white text |

The icon moves `translate(2px, -2px)` over 400ms `--ease` on hover; a
download icon moves `translateY(2px)` instead. Buttons have no press
transform. Below 600px, buttons in `.btn-row`, `.pj__acts` and `.cx-actions`
go full width.

### 7.3 Chips & tags

- **Chip** `.chip`: 44px, `0 14px`, 4px radius, `inset 1px --rule2`, with a
  12px icon. Hover fills with `--text`.
- **Tag** (`.tags li`, `.chips li`): 40px, 4px radius, `--paper2` on paper
  or `--card2` on black, `500 .875rem`.
- **Output tag** (`.stepc__out li`): 30px, `rgba(255,255,255,.08)` (or
  `rgba(27,27,32,.09)` on paper), `500 .75rem`.
- **Badge pill** (`.pj__row em`, `.now__row em`, `.roles__o i`): 999px,
  `600 .6875–.75rem`, inverted fill.

### 7.4 "(Label)" notes

The section eyebrow (`.dot`, `.cx-label`, `.cx-kicker`, `.hero__eyebrow`,
`.mx-eyebrow`, …) is `600 .8125rem/1.3`, uppercase, `0` tracking, with a 9px
bullet. Site-wide it is wrapped in parentheses, drawn with a radial-gradient
bullet before `(`:

```
●  (CASE STUDY)
```

### 7.5 Panels & containers

| Component | Spec |
| --- | --- |
| **Hero panel** `.hero__panel` | Paper, 4px radius, 3-column grid `1fr 36% 1fr`, `min-height: max(640px, 100svh - edge - 62px)`; portrait in the middle column on `#050505`, clipped from the bottom on load |
| **Plate** `.plate` | Translucent dark bar over the portrait: Archivo 122% uppercase name, mark and twin-rule bars |
| **Strip** `.strip` | 62px band with a 1px `--rule` border; Archivo 700 `.6875rem` 122% uppercase in `--mute`; left item `--text`; a "Scroll down ↓" link with an 18px round glyph |
| **Outlined container** `.box`, `.bento` | Transparent on black, `1px --rule2`, 18px radius, `padding: clamp(20px, 4vw, 56px)` |
| **Dark card** `.card--soft`, `.decision`, `.cx-stage` | `--card` + `inset 1px --rule`, 4–6px radius |
| **Paper card** `.about__panel`, `.cx-next`, `.cs-next__card`, `.bcard--light` | `--paper` + `--paper-ink`; `.cx-next` turns `#fff` on hover |
| **Form card** `.card--form` | Outlined, 18px radius |

### 7.6 Homepage set pieces

- **Duo** `.duo`: a `--paper2` holder with two tiles: an ink tile (numeral,
  tool list, white mini-button) and a `#96969a` tile.
- **Now** `.now`: a "currently" link with an oversized rotated glyph, a
  glass play disc and an underline that grows on hover.
- **Pill** `.pill`: a `--paper2` pill with a 34px ink disc holding an icon.
- **Bento KPI cards** `.bcard`: `--card2` / `--paper` / `#8e8e92` variants,
  6px radius, big numeral, label, round outlined seal (Archivo 700 `.5rem`
  uppercase), lift `-6px` on hover over 600ms.
- **Glass tiles** `.glass`: `rgba(140,140,146,.34)` with blur 9 and a 16px
  radius, drifting with scroll progress `--p`.
- **Work stack** `.pj`: sticky panels (`top: 96px + i·14px`) that stack as
  you scroll. Dark (`--card`) or light (`--pj--light`, paper). Text column
  on the left (uppercase name, status badge, role, description, actions);
  media column on the right. Product screens play as a slideshow with
  story bars (2px tracks that fill over 4.2s), a caption pill (with
  tabular counter) and a 44px play/pause disc. Desktop screens bleed off to
  the right (`width: 132%`); phone screens sit in a black-bezel frame.
- **Accordion** `.acc` / `.row`: rows 80px tall with a 1px `--rule2`
  between them. Each row has a tabular index, a light large name in
  `--mute` (`--text` and `translateX(8px)` on hover or open) and a 44px
  outlined ± disc that fills `--text` and rotates 180° when open. The body
  is two columns (line + items) and rises 12px when it opens.
- **Process rail** `.rail`: horizontal step cards (`min(420px, 82vw)`,
  `--card`, every 3n+1 card on paper), each with a giant numeral, an
  outlined pill, a title, a description, output tags and evidence chips.
  The section pins and the track translates while you scroll (≥1000×620,
  motion on); otherwise it scroll-snaps. A 2px progress bar and a
  `01 / 06` counter follow the position.
- **Roles timeline** `.roles`: rows on paper with a 1px ink top rule and
  `--paper-rule` separators. Columns: date (600 uppercase), role (large,
  tight) and organisation with an optional badge.
- **Toolset** `.toolset`: a two-column `dt`/`dd` list on paper rules.
- **Contact rows** `.talk__rows`, `.contact li`: 76px rows (label, value,
  action). Links draw a 1px underline from the left on hover (500ms).
- **Footer** `.foot`: uppercase name block plus two link columns (44px
  targets, `--mute` → `--text`), then a `.strip--foot`.

### 7.7 Figures & media

- Screens: 4px radius. Phones: 24px radius with a bezel ring.
- Product shots have a `1px --rule` ring and `--shadow-product`.
- Media mats are `#0e0e0f` on dark and `#efefef` on paper.
- **Image viewer** `.viewer`: a full-screen `<dialog>` on `--black` with a
  caption bar. Images fit `100dvh - 7rem`.
- Every image has explicit width and height from `images.json` (no layout
  shift) and is WebP at `-960` / `-1600` widths.

### 7.8 Status

`status(label, kind)` renders a word plus a shape marker
(`.status__mark`). Status is never colour alone. Wording is defined once in
`STATUS` in `managem-parts.mjs`.

---

## 8. Motion

### 8.1 Tokens

| Token | Value |
| --- | --- |
| `--ease` | `cubic-bezier(0.22, 0.8, 0.2, 1)` (expo-out feel) |
| Micro (colour, fill) | `200ms ease` |
| Icon nudge, accordion | `400–500ms var(--ease)` |
| Card lift, slide scale | `600ms`–`1400ms var(--ease)` |
| Entrances | `900ms` opacity / `1100–1200ms` transform, 80ms stagger (`--i`) |

### 8.2 Model

- `assets/js/home.js` adds `.motion` to `<html>` unless
  `prefers-reduced-motion: reduce`. Every animated rule is scoped to
  `.motion`.
- A single scroll handler writes `--p` (0–1 progress through the viewport)
  and `--s` (0–1 progress past the top) on `[data-scroll]` elements. CSS
  turns those into transforms. Scrolling stays native.
- `[data-rise]`: titles reveal line by line (`.ln > span` slides up from
  `110%`, the second line delayed 110ms). Other elements fade and rise
  22px. Triggered once by IntersectionObserver (`-8%` bottom margin).
- **Hero:** the portrait is revealed by `clip-path` from the bottom
  (1500ms), the plate rises after 500ms, and the panel scales down 3.5% and
  the photo up 10% as you scroll past.
- **Statement:** words light from `--dim` to `--text` as you scroll.
- **Slideshows:** pause on hover, off screen, on the toggle, and never
  autoplay with reduced motion.
- **ManaGEM cinematic layer** (`06-managem-cine.css`): a layered 3D hero,
  word reveals, scrubbed question, tilting screens. JS writes CSS variables
  only.

### 8.3 Reduced motion

`@media (prefers-reduced-motion: reduce)` removes all transitions and
animations and sets `scroll-behavior: auto`. Without `.motion` the page
renders in its final state: lit statement, static panels, controls still
working.

---

## 9. Accessibility

- Semantic landmarks, one `<h1>` per page, skip link.
- Focus: `2px solid` outline, `3px` offset. `--text`/`#fff` on dark,
  `--paper-ink`/`#000` on paper and inside the tabs.
- Minimum target size 44×44 on every control (tabs, buttons, chips, footer
  links, story bars, toggles).
- Status uses words and shapes. Decorative glyphs are `aria-hidden`; icons
  in external links carry "(opens in a new tab)" for screen readers.
- `::selection` inverts (text-colour background, black text).
- Text contrast ≥ 4.5:1 throughout (see 2.4).
- Without JS: the slideshow bars, the next-slide hit area and the counter
  are hidden, and the content stays readable.

---

## 10. Content & voice in the UI

- Copy is plain, declarative, and in sentence case except page titles,
  project names, labels and the strip.
- The homepage statement is the voice reference: *"Decide what is worth
  designing before designing it. Structure the product so the next step is
  obvious. Build the parts once, and carry the design into development."*
- Dim the second clause of a headline rather than writing a subtitle.
- Never invent metrics. KPI figures come from Sphamandla (`overview()` in
  `home.mjs`); gaps go to `todo()`.

---

## 11. File map

| Layer | File |
| --- | --- |
| Homepage tokens, shell, components, motion CSS | `src/home/home.css` → `assets/css/home.css` |
| Homepage markup and data | `src/pages/home.mjs` |
| Homepage behaviour | `assets/js/home.js` |
| Site-wide system (overrides; loads last) | `src/styles/10-system.css` |
| Shared base and components (restyled by 10) | `src/styles/02-base.css`, `03-components.css` |
| Case-study structure (`.cx`) | `src/styles/09-case.css`, `src/case.mjs` |
| ManaGEM case, DS board, cinematic layer | `04-case-managem.css`, `05-managem-ds.css`, `06-managem-cine.css` |
| GEMIS brand board | `08-case-gemis.css` |
| Shell, tabs, footer, icons, buttons, status | `src/layout.mjs` |
| Superseded tokens (don't use) | `src/styles/01-tokens.css` |

Rebuild with `node src/build.mjs`. The root HTML and
`assets/css/site.css` are generated.

---

## 12. Do / Don't

**Do**
- Put new content on `--black`, with paper panels for emphasis.
- Use `.btn` with an arrow, a 4px radius and 44px height.
- Start every section on `--line`.
- Gate motion behind `.motion` and animate only transform, opacity and
  clip-path.
- Let product screens carry their own colour.

**Don't**
- Add an accent colour, gradient, glow or coloured status.
- Use pill-shaped primary buttons (pills are for badges only).
- Introduce a third typeface into portfolio chrome.
- Set a page title in sentence case or a section title in uppercase.
- Cap content width with a centred container on full-bleed pages.
- Add a light theme or theme toggle; there is one dark theme.
