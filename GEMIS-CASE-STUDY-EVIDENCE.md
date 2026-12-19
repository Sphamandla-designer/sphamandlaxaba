# GEMIS case study — evidence inventory

Source: `src/content/case-gemis.mjs` (route `work/gemis/`), built on the shared
AX-Channels case-study system that ManaGEM and WasteMart use (`src/content/cs-ax.mjs`,
`src/styles/13-case-ax.css`, `14-case-managem.css`; GEMIS parts in `08-case-gemis.css`).
Seven numbered chapters (01–07). Every image is a real asset; every figure carries a short source
label. Reconstructed diagrams are labelled as such and never presented as
original artefacts.

| Label | Meaning |
|---|---|
| HTML/CSS reference | `Sphamandla-designer/gemis-site` at HEAD `342df28` (11 Dec 2026), served locally and captured 19 Dec 2026: the design screens at 2x (desktop 1440 wide, phone 390 wide at 3x) and the opening recording. Its pages, stylesheet and file tree |
| First 3D build · Jul 2026 | gemis-site commit `21d016d`, 12 July 2026 |
| Brand files · reference repo | Logo SVGs, email signature and share card from gemis-site |
| Reconstructed diagram | Drawn for this page from the live site and the brief |

**Brand applications named in Outcomes** (all in gemis-site `brand/`, see its README):
logo kit (`brand/logos/`), letterhead (`brand/letterhead/GEMIS-Letterhead.pdf`, `.docx`),
business cards (`brand/business-cards/`), email signatures (`brand/email-signatures/`),
meeting backgrounds (`brand/meeting-backgrounds/GEMIS-Meeting-Background-*.jpg`), share
card, LinkedIn banner (`brand/linkedin/GEMIS-LinkedIn-Banner.png`) and Facebook cover
(`brand/facebook/`). Named as types only. Business cards, signatures and personal
banners carry staff names, so none is shown. GEMIS Studio pieces are a separate brand
and are not counted.

**This repository is public.** No staff names, client names or contact
details are recorded here. The home page's client-logo row (“Trusted by”) is
left out of every capture and of the recording, by hiding that band while
capturing; the recording stays above the case-study cards, testimonials and
team, which carry client and staff names.

## Visuals by chapter

| Chapter | Anchor visual | Supporting | Source |
|---|---|---|---|
| Opening | A 24-second click-through of the reference build, full content width, autoplaying while on screen, with Play/Pause: home → Solutions → custom software → Case Studies → Our Story → the enquiry form (a work email flagged on leaving the field, corrected) → home. Nothing is sent | — | HTML/CSS reference (`tools/click-through`, flow `gemis-hero`; 2x frames, 2560 and 1280 MP4) |
| 01 Opportunity | Before / intended journey | — | Reconstructed diagram |
| 02 Discovery & strategy | One question, six tensions, resolutions | Competitor review described only, no screenshots | Reconstructed diagram |
| 03 Experience design | First 3D build vs final direction, with script weight (≈ 895 KB vs ≈ 43 KB JS) | Sitemap and home hierarchy mapped to Discover → Enquire | First build; HTML/CSS reference; reconstructed diagrams |
| 03 Experience design (added) | Heading “How the pages are ordered” over the sitemap and home hierarchy | — | Text only; the two diagrams are unchanged |
| 04 Brand & design system | Logo lock-ups, mark, colour and type tokens, components | Email signature, share card | Brand files; specimens rendered from the reference stylesheet |
| 05 Website experience | Solutions, Case Studies, Our Story, Contact | Four phone screens; the enquiry form error summary | HTML/CSS reference |
| 06 Design to development | Verbatim CSS excerpt, abridged with “…” (site.css lines 5797 and 5806–5808 at gemis-site HEAD, 11 Dec 2026) and file tree | UX-review changes; QA results | HTML/CSS reference |
| 07 Outcomes & reflection | Confirmed outcomes | Evidence and limits note | — |

The script weight is the uncompressed JavaScript each home page requested,
measured locally on the two builds in the reference repository. It is labelled
on the page as a script-weight comparison, not a page-speed measure, and the 43 KB
figure is labelled as the HTML/CSS reference build. Re-measured 19 Dec 2026:

- First build, gemis-site `21d016d` (12 Jul 2026): eight script files, 916,383 bytes
  (894.9 KiB), three.js alone 750,938 bytes.
- Reference build, `index.html` at `dd71a4d` (25 Nov) and HEAD (11 Dec): four files,
  44,374 bytes (43.3 KiB).
- For information only, not on the page: the production home page requested four
  scripts totalling 46,924 bytes decoded on 19 Dec 2026.

The two figures are kept as separate raw measurements; no percentage is derived.

## QA results — kept separate

| Set | Where it comes from | What the page says |
|---|---|---|
| Reference build | gemis-site `qa/REPORT.md` second-round addendum (17–18 Sept 2026); `docs/UX-REVIEW.md` (3 Nov 2026) | axe-core 4.13, WCAG 2.0–2.2 A/AA: no violations on the eleven corporate pages at 1440 and 390px (Sept). Lighthouse 13.4 mobile, local server: performance 96–99 on five corporate pages (Sept; not re-run after the October homepage changes). Link audit: 2,161 internal links, none broken (Nov); `tools/check-links.mjs` does not check `#` anchors, so the page says links only. |
| Live site, published | Run on 24 Nov 2026 in an earlier session (`src/content/gemis-live-qa.json`) | axe-core 4.10 WCAG A/AA: no violations on Home, Solutions, Products, Case Studies, Our Story, Contact at 1440 and 390px. Lighthouse 12 mobile: Accessibility, Best Practices, SEO 100 on Home, Solutions, Contact; Performance 88–91 (one run each, cloud machine). **Only this summary exists; the raw axe and Lighthouse output was not kept.** This is the published evidence and stays as it is. |

## Additional live-site check — 19 Dec 2026 (not published)

Recorded separately; it does not replace the 24 Nov results above and nothing on the
page was changed because of it. Run on 19 Dec 2026, about 15:20 UTC, against
`https://www.gemis.co.za/` (the site's canonical address), from a cloud machine with
headless Chromium 1243, reduced motion, each page scrolled once before testing. Raw
output was saved outside this repository for the audit.

| Tool | Conditions | Result |
|---|---|---|
| axe-core 4.14.1 | WCAG 2.0–2.2 A/AA tags; Home, Solutions, Products, Case Studies, Our Story, Contact at 1440×900 and 390×844 | 11 of 12 runs: 0 violations. Contact at 390px: `color-contrast` ×3 (serious) — the decorative "Step" labels in the contact timeline, `#6e6e73` on `#0a1230`, 3.62:1 at 10px, inside an `aria-hidden` element. A production detail for the development team. |
| Lighthouse 13.9.1 | Mobile form factor, simulated throttling, one run each | Home, Solutions, Contact: Performance 95, Accessibility 100, Best Practices 100, SEO 100. Not comparable with 24 Nov (different Lighthouse version and machine); not an improvement claim. |
| Playwright | Contact form, no enquiry sent | Leaving the work-email field flags it; an empty submit focuses an error summary listing five fields, each linked to its field. Field order: name, work email, company, then the required choice. |
| Playwright | Screens at 1600px | Production has changed since the Nov 2026 captures: new H1s on Home, Solutions, Case Studies, Our Story and Contact, and a one-line "GEM INFORMATION SYSTEMS" header lock-up. Since 19 Dec 2026 the page shows the HTML/CSS reference instead (see Sources), which carries the current headlines; the Nov 2026 live captures (`live-*`) are no longer used on the case-study page. |

## Stated on Sphamandla's account

Role and team; the developers built and host production; the referral-led
background; discovery topics; navy as the starting preference; the first
preference for a 3D-heavy site and the recommendation against it; the reason
for the HTML/CSS reference; formal adoption of the design system;
implementation reviews and testing. Sphamandla confirmed on 19 Dec 2026 that GEMIS formally
adopted both design systems: the GEMIS corporate system shown on this page, and the
ManaGEM product system.

## Deliberately not claimed

- Reuse of the GEMIS corporate design system in other products. Checked 19 Dec 2026:
  the Take-On prototype and the live ManaGEM landing page (managem.co.za) use the
  ManaGEM system and carry no GEMIS corporate tokens. Not claimed unless Sphamandla
  confirms it. Headline outcome is adoption only.
- Traffic, conversions, leads, revenue, engagement, performance improvements,
  user-testing results, feedback rounds, wireframes, logo explorations.

## Placeholders (commented in `case-gemis.mjs`, render nothing while empty)

- `HINDSIGHT` — the one specific decision Sphamandla would make differently.
- `TESTIMONIAL` — a cleared statement from the business manager.
- `STUDY_RESULTS` — findings of a usability study on the live site, if one is ever
  run. None is scheduled, so the page no longer mentions one.

Other open items are in `CONTENT-NEEDED.md`.
