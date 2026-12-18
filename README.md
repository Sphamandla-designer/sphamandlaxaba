# Sphamandla Xaba — Product Design Portfolio

A full rebuild of the portfolio of Sphamandla Xaba, Product Designer (UI/UX),
Johannesburg. Static HTML, CSS and a small amount of JavaScript — no framework,
no runtime dependencies, compatible with GitHub Pages.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. (Any static server works. Opening the files
directly with `file://` won't resolve the folder-style links such as `about/`.)

## Edit and rebuild

The HTML in the repository root is **generated**. Edit the sources in `src/`,
then rebuild (Node 18+, no `npm install` needed):

```bash
node src/build.mjs
```

| To change… | Edit |
| --- | --- |
| Email, LinkedIn, CV path, site URL | `src/site.mjs` |
| Project titles, status, summaries, roles, “More work” | `src/content/projects.mjs` |
| Experience, education, certificates, tools | `src/content/experience.mjs` (tool logos: `tool-logos.mjs`) |
| A case study's sections | `src/content/case-managem.mjs`, `case-wastemart.mjs`, `case-gemis.mjs` |
| The ManaGEM case study's layout and styles | `render()` in `src/content/case-managem.mjs` (the concise page, laid out from `ManaGEM case study preview (1).jpg`), `src/content/cs-ax.mjs`, `src/styles/13-case-ax.css` and `14-case-managem.css` |
| Homepage, About, Contact | `src/pages/*.mjs` |
| Shared components (buttons, figures, placeholders, header, footer) | `src/layout.mjs`, `src/case.mjs` |
| Styles and design tokens | `src/styles/01-tokens.css` … `14-case-managem.css` (built into `assets/css/site.css`); the homepage's system is applied site-wide in `10-system.css` |
| Behaviour (image viewer, copy email, case-study motion) | `assets/js/main.js` |

**Adding a case study:** add an entry to `projects.mjs`, create
`src/content/case-<slug>.mjs` (copy an existing one), and register it in
`caseContent` in `src/build.mjs`. The homepage, navigation, next-project link
and sitemap pick it up.

**Adding images:** save WebP files to `assets/images/<folder>/` and add an
entry to `src/content/images.json` with the original width/height and the
widths generated (`-1600`/`-960` suffixes when there are two sizes).

## Content still needed

Missing evidence is never written as fact. To keep pages clean it is left off
the page entirely; each gap is recorded with `todo(...)` in `src/content/` and
listed in **`CONTENT-NEEDED.md`**, which the build regenerates.

## Structure

```
index.html  about/  contact/  work/{managem,wastemart,gemis}/  404.html   ← generated
managem.html wastemart.html gemis-studio.html …                         ← redirects from the old site
prototypes/          interactive design prototypes (ManaGEM, WasteMart)
assets/css/site.css  built from src/styles
assets/js/main.js    the only script
assets/images/       optimised WebP screenshots, og-default.jpg
assets/fonts/        Inter (variable), self-hosted (OFL)
assets/docs/         CV (PDF)
src/                 build script, content, components, styles
sitemap.xml robots.txt CONTENT-NEEDED.md                                 ← generated
```

## Homepage — the portfolio as a dashboard

A self-contained page with its own shell, stylesheet and script:

| File | Purpose |
| --- | --- |
| `src/pages/home.mjs` | Content and markup. All copy and data are plain arrays at the top |
| `src/home/home.css` → `assets/css/home.css` | Tokens, app shell, cards and motion |
| `assets/js/home.js` | Section highlighting, pickers, search, clock |

Its design language was studied from the dashboard reference images in the
repository root: an app shell with a sidebar and search bar, a welcome banner
with an ember glow, a bento grid of rounded cards, pill controls and stat
tiles. The four KPI tiles carry figures supplied by Sphamandla (edit them in
`overview()` in `home.mjs`). The roles timeline is drawn from the dates in
`experience.mjs`. Each of the three project cards plays an auto-playing
click-through (`FILMS` in `home.mjs`): ManaGEM and GEMIS in a browser window,
WasteMart in a phone. ManaGEM is recorded with `tools/managem-video`; WasteMart
(from `prototypes/wastemart.html`) and GEMIS (from the HTML/CSS reference build in
the `gemis-site` repository) with `tools/click-through` (`record.js`, then
`encode.py`), into `assets/video/<slug>/`. The WasteMart case study
(`case-wastemart.mjs`, styles in `16-case-wastemart.css`) uses the ManaGEM layout
and plays the same WasteMart film in its hero. Films pause off screen and on the pause
button, and never start with reduced motion. Gallery cards open the whole mockup
in a dialog (arrows, arrow keys, Esc); the large images are in
`assets/images/gallery/full/` and load only when opened. Nothing else is scored
or measured. It shows exactly three case studies and links to the
existing routes.

The hero's featured card slides through ManaGEM (ERP), WasteMart (app) and
GEMIS (web). The mockup gallery (right to left, without end) is listed in
`GALLERY` in `home.mjs`: one mockup per product, from the case studies and the
AX-Channels site repository, cropped into `assets/images/gallery/`. The Experience section's tool marquee uses
real logos from `src/content/tool-logos.mjs` (Simple Icons, CC0). Every loop
pauses on hover and stays still with reduced motion. FINOS is no longer shown
on the homepage; its case study route still exists.

The About page (`src/pages/about.mjs`, styles in `src/styles/15-about.css`) is
the full profile, written from the CV: story, numbers, every role in full,
selected work, beliefs, skills, tools, education and certificates.

## ManaGEM case study

One case study, plus the design-system documentation:

| Route | Source | Reading |
| --- | --- | --- |
| `work/managem/` | `src/content/case-managem.mjs` | The case study. Copy comes from `docs/managem-case-study.md` (shortened, nothing added). Built so a skim of the hero, At a glance, each heading and takeaway line, the visuals with their captions and the Outcome table tells the whole story |
| `work/managem/full/` | — | Redirects to `work/managem/` (the full case study was folded in) |
| `work/managem/design-system/` | `src/content/managem-ds-page.mjs` | The ManaGEM design system: the user created it, the manager approved it and GEMIS adopted it for the product redesign, Take-On and the landing page. Covers foundations, navigation, components, states, data, forms, responsive and accessibility |

The case study uses the scan-layer components at the end of `src/content/cs.mjs`
(`scanHero`, `tiles`, `chain`, `table`, `triptych`, `tabs`, `beforeAfter`,
`stepper`, `callout`, `nextStep`, `lessons`) with styles in
`src/styles/11-case-scan.css` and behaviour in the "tabs" and "triptych"
blocks of `assets/js/main.js`. Nine original screens sit beside their
round 2 versions with `compare()` (styles at the end of `13-case-ax.css`):
Dashboard and Invoices inline, seven more in the Before & after section's page
picker. The originals are the redacted `legacy-*` images (client name, contact
details and figures hidden); the matching `r2-*` captures come from the
prototype as Owner. `beforeAfter()` (a toggle) is unused.
`src/content/managem-parts.mjs` holds the older shared ManaGEM pieces used by
the design-system page.

The page uses the AX-Channels design system (axchannels.co.za). Its layout
pieces are in `src/content/cs-ax.mjs` (`axHero`, `axGlance`, `axChapters`,
`axPart`, `axSec`, `axClose`) and its styles in `src/styles/13-case-ax.css`,
scoped to `.cx--ax` and to the ManaGEM page's header (not the design-system
page): an uppercase hero title with the second clause in red, a facts grid,
the product on a dark mat, At a glance on hairlines, a sticky chapter bar
(a scrolling row below 1024px), then three parts that alternate a light
paper panel (`#f4f4f3`), the dark page and paper again. Labels are AX-Channels
eyebrows ("(Label)" with a red dot), section heads split title and lead in a
1.5fr/1fr grid, and buttons have 4px corners. One red marks what needs
attention: `#e0301e` (signal), `#e4402d` for red text on dark and `#a3190d`
for red text on paper, all above 4.5:1. `doc()`, `part()` and
`12-case-pro.css` are no longer used by this page.

**Prototype.** `prototypes/managem.html` is the round 2 build of the ManaGEM
repository (`app/tools/build-standalone.cjs` → `app/dist/ManaGEM.html`). The
`r2-*` images are captured from it with Playwright at 1440×900, device scale 2,
signed in with "Try the demo" and switching roles with View as.

**Design system.** `src/content/managem-ds.mjs` renders the ManaGEM design
system as live, animated components using the redesign's own tokens and
typefaces (Outfit and JetBrains Mono, self-hosted in `assets/fonts/`, OFL).
Styles are in `src/styles/05-managem-ds.css`; the animation controller is the
`[data-ds]` block in `assets/js/main.js`. Loops run only while the board is on
screen, and reduced-motion users see final static states. The design-system route is
registered in `extraPages` in `src/build.mjs`. Token values in
`TOKENS`/`TYPE_SCALE`/`RADII`/`SHADOWS` are read from the prototypes' own
stylesheets. Document only components and states that exist in a prototype.

**Cinematic layer.** `src/styles/06-managem-cine.css` and the "ManaGEM
cinematic layer" block in `assets/js/main.js` add the 3D hero (the dashboard
split into layers that settle into place on scroll; regions are listed in
`LAYERS` in `case-managem.mjs`), word-reveal headings, the scrubbed question,
section numerals, tilting screens, the navigation scene and the module band.
The script only writes CSS variables; scrolling stays native. With reduced
motion or without JavaScript the pages are static and complete.

**Images.** `assets/images/managem/r2-*` (round 2), `mg-*` (round 1), `ds-*` and `to-*` are captured from
the design prototypes (demo data). Take-On captures and `flow-takeon-*` videos
are recorded with an init script that replaces the real client name with
"Sample Trading (Pty) Ltd". `nav-original-*` are the only three original-interface
screenshots approved for publication (the username is cropped out of
`nav-original-sales`). `legacy-*` files (redacted) are not referenced until cleared. **Never commit
unredacted originals** — the repository is public.

**Internal files.** `MANAGEM-CLAIMS-LEDGER.md` maps every public claim to its
evidence. Like `CONTENT-NEEDED.md` it is publicly readable if committed.

**Status wording** is defined once in `STATUS` in `managem-parts.mjs`. Do not
describe the redesign as live until it is released. Open questions are in
`CONTENT-NEEDED.md`.

## Design system

One system, set by the homepage (`src/home/home.css`) and carried to every
other page by `src/styles/10-system.css`, which loads last and re-points the
site tokens: a black frame, light grey "paper" panels, one tight neo-grotesk
(Inter) in black, white and greys only, small rectangular buttons with a
north-east arrow, the white segmented tabs fixed top left, "(Label)" notes
with a bullet, tight uppercase page titles, light sentence-case section
titles, and outlined containers on black. No accent colour, gradients or glows.

Every page is full-bleed on one alignment line (`--line`): content starts
where the tabs start and ends the same distance from the right edge. On case
studies the chapter links are a second holder on the tabs' row.

Product screens, the ManaGEM design-system board and the GEMIS brand board
keep their own colours, because they show the products rather than the
portfolio.

## Notes

- One dark theme; there is no theme switch.
- Accessibility: semantic landmarks, one H1 per page, skip link, visible focus,
  keyboard-operable menu, image viewer and experience rows, status shown with
  words and shapes (never colour alone), `prefers-reduced-motion` respected.
- There is no contact form: no backend is configured, and email works.
- The previous portfolio is preserved in git history (commit `8bd489f`).
