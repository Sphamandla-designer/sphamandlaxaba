// Shared case-study system (class prefix "cx"), used by all three case studies.
//
// One page shape, so a recruiter learns it once:
//   header  → title, one-sentence summary, actions (View prototype), four facts
//   cover   → one framed visual
//   glance  → Problem · My part · Outcome
//   sections→ label + heading + one short intro, then points and sized visuals
//   close   → next project
//
// Visual sizes are fixed by role, never by the image file:
//   screen  full-width desktop capture in a browser frame (max 1040px)
//   duo     two equal captures
//   trio    three equal captures (cropped to one ratio)
//   phones  phone captures at one width (220px), in a row
//   strip   a wide, short crop at full width
// Styles: src/styles/09-case.css.

import { esc, url, img, icon } from '../shared.mjs';
import { full } from './managem-parts.mjs';

export const pad = (n) => String(n).padStart(2, '0');

/** A captioned image that opens in the viewer. frame: browser | plain | phone | crop */
export function shot(ctx, key, alt, { cap = '', src = '', sizes = '(min-width: 1200px) 1040px, 92vw', frame = 'plain', eager = false, bar = '' } = {}) {
  const chrome = frame === 'browser' ? `<span class="cx-bar" aria-hidden="true"><i></i><i></i><i></i>${bar ? `<b>${esc(bar)}</b>` : ''}</span>` : '';
  return `<figure class="cx-shot cx-shot--${frame}">
    <a class="cx-shot__frame zoom" href="${full(ctx, key)}" data-zoom data-caption="${esc(cap || alt)}" aria-label="${bar ? `${esc(bar)}. ` : ''}Enlarge: ${esc(alt)}">${chrome}${img(ctx, key, alt, { sizes, eager })}</a>
    ${cap || src ? `<figcaption>${cap ? `<span>${cap}</span>` : '<span></span>'}${src ? `<small>${esc(src)}</small>` : ''}</figcaption>` : ''}
  </figure>`;
}

/** The neutral mat every visual sits on. layout: screen | duo | trio | phones | strip | free */
export const stage = (inner, layout = 'screen', { note = '' } = {}) => `
  <div class="cx-stage cx-stage--${layout}">
    <div class="cx-stage__in">${inner}</div>
    ${note ? `<p class="cx-stage__note">${note}</p>` : ''}
  </div>`;

/** Page header: what, who, and where to click. */
export function header(ctx, { kicker, title, summary, actions = [], facts = [] }) {
  return `
  <header class="cx-header" aria-labelledby="cx-title">
    <div class="wrap">
      <a class="cx-back" href="${url(ctx, 'index.html#work')}">${icon.arrow}<span>Selected work</span></a>
      <p class="cx-kicker">${esc(kicker)}</p>
      <h1 class="cx-title" id="cx-title">${esc(title)}</h1>
      <p class="cx-summary">${summary}</p>
      ${actions.length ? `<div class="cx-actions">${actions.map(action).join('')}</div>` : ''}
      <dl class="cx-facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    </div>
  </header>`;
}

/** { label, href, primary, external, note } — href is already resolved. */
export const action = ({ label, href, primary = false, external = false }) =>
  `<a class="cx-btn${primary ? ' cx-btn--primary' : ''}" href="${href}"${external ? ' target="_blank" rel="noopener"' : ''}><span>${esc(label)}</span>${external ? icon.external : icon.arrow}${external ? '<span class="sr-only"> (opens in a new tab)</span>' : ''}</a>`;

/** The cover visual directly under the header. */
export const cover = (inner, layout = 'screen') => `<div class="cx-cover"><div class="wrap">${stage(inner, layout)}</div></div>`;

/** Problem · My part · Outcome. */
export const glance = (items) => `
  <section class="cx-glance" aria-label="At a glance">
    <div class="wrap">
      <dl class="cx-glance__grid">${items.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    </div>
  </section>`;

/** Sticky section links with a reading-progress line. */
export const toc = (items, cta = '') => `
  <nav class="cx-toc" aria-label="Case study sections" data-chapters>
    <div class="wrap">
      <ol role="list">${items.map(([id, l]) => `<li><a href="#${id}">${l}</a></li>`).join('')}</ol>
      ${cta}
    </div>
    <span class="cx-toc__bar" data-progress aria-hidden="true"></span>
  </nav>`;

/** A section: label on the left, heading and intro on the right, then the body at full width. */
export const sec = (id, { label, title, intro = '' }, body, { soft = false } = {}) => `
  <section class="cx-sec${soft ? ' cx-sec--soft' : ''}" id="${id}" aria-labelledby="${id}-h">
    <div class="wrap">
      <header class="cx-head">
        <p class="cx-label">${label}</p>
        <div class="cx-head__main">
          <h2 class="cx-h2" id="${id}-h">${title}</h2>
          ${intro ? `<p class="cx-intro">${intro}</p>` : ''}
        </div>
      </header>
      <div class="cx-body">${body}</div>
    </div>
  </section>`;

/** Short, bold-led points. cols: 2 | 3 | 4 */
export const points = (items, cols = 3) => `
  <ul class="cx-points cx-points--${cols}" role="list">${items.map(([k, v]) => `<li><strong>${k}</strong><span>${v}</span></li>`).join('')}</ul>`;

/** A numbered sequence (only for real sequences). */
export const steps = (items, label = 'Steps') => `
  <ol class="cx-steps" role="list" aria-label="${esc(label)}">${items.map((s, i) => `<li><span class="cx-steps__n">${pad(i + 1)}</span><span>${s}</span></li>`).join('')}</ol>`;

/** Text beside a visual, for one decision. */
export const split = (text, visual, { flip = false } = {}) => `
  <div class="cx-split${flip ? ' cx-split--flip' : ''}"><div class="cx-split__text">${text}</div><div class="cx-split__visual">${visual}</div></div>`;

/** Problem / Decision / Why. */
export const decision = (n, title, rows) => `
  <p class="cx-dec__n">Decision ${pad(n)}</p>
  <h3 class="cx-h3">${title}</h3>
  <dl class="cx-rows">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;

/** Key/value rows. */
export const rows = (items) => `<dl class="cx-rows">${items.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;

export const note = (text) => `<p class="cx-note">${text}</p>`;
export const prose = (...ps) => `<div class="cx-prose">${ps.map((p) => `<p>${p}</p>`).join('')}</div>`;
export const textlink = (href, label, external = false) =>
  `<a class="cx-link" href="${href}"${external ? ' target="_blank" rel="noopener"' : ''}><span>${label}</span>${external ? icon.external : icon.arrow}${external ? '<span class="sr-only"> (opens in a new tab)</span>' : ''}</a>`;

/** Closing actions and the next project. */
export const close = (ctx, next, actions = []) => `
  <footer class="cx-close">
    <div class="wrap">
      ${actions.length ? `<div class="cx-actions">${actions.map(action).join('')}</div>` : ''}
      <a class="cx-next" href="${url(ctx, `work/${next.slug}/`)}">
        <span class="cx-next__label">Next case study</span>
        <span class="cx-next__name">${esc(next.name)}</span>
        <span class="cx-next__title">${esc(next.title)}</span>
        ${icon.arrow}
      </a>
    </div>
  </footer>`;

// ---------------------------------------------------------------------------
// Scan-layer components (added for the ManaGEM rewrite; usable by any case).
// Styles: src/styles/11-case-scan.css. Behaviour: assets/js/main.js.

/** A section that leads with a heading and one takeaway line. tone: '' | 'band' */
export const scanSec = (id, { label, title, lead = '', n = 0 }, body, { tone = '' } = {}) => `
  <section class="cx-sec cx-scan${tone ? ` cx-scan--${tone}` : ''}" id="${id}" aria-labelledby="${id}-h">
    <div class="wrap">
      <header class="cx-scan__head" data-reveal>
        <p class="cx-label">${n ? `<span class="cx-label__n">${pad(n)}</span>` : ''}${label}</p>
        <h2 class="cx-h2" id="${id}-h">${title}</h2>
        ${lead ? `<p class="cx-lead">${lead}</p>` : ''}
      </header>
      <div class="cx-scan__body">${body}</div>
    </div>
  </section>`;

/** Case-study hero: H1 across the top, then text and meta beside the visual. */
export const scanHero = (ctx, { kicker, title, summary, actions = [], facts = [], visual }) => `
  <header class="cx-header cx-hero" aria-labelledby="cx-title">
    <div class="wrap">
      <a class="cx-back" href="${url(ctx, 'index.html#work')}">${icon.arrow}<span>Selected work</span></a>
      <p class="cx-kicker">${esc(kicker)}</p>
      <h1 class="cx-title cx-hero__title" id="cx-title" data-fade>${esc(title)}</h1>
      <div class="cx-hero__grid">
        <div class="cx-hero__text">
          <p class="cx-summary">${summary}</p>
          ${actions.length ? `<div class="cx-actions">${actions.map(action).join('')}</div>` : ''}
          <dl class="cx-facts cx-hero__facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
        </div>
        <div class="cx-hero__visual">${visual}</div>
      </div>
    </div>
  </header>`;

/** Figures on a dark band. items: [figure, label] */
export const tiles = (items, heading = 'At a glance') => `
  <section class="cx-tiles" aria-labelledby="cx-tiles-h">
    <div class="wrap">
      <h2 class="cx-label" id="cx-tiles-h">${heading}</h2>
      <ul class="cx-tiles__grid" role="list">${items.map(([n, l], i) => `<li data-reveal style="--i:${i}"><span class="cx-tiles__n">${n}</span><span class="cx-tiles__l">${l}</span></li>`).join('')}</ul>
    </div>
  </section>`;

/** A process chain. stages: string | string[] (parallel options); shared: string[] */
export const chain = (stages, shared, { label = 'Process', caption = '' } = {}) => `
  <figure class="cx-chain" data-reveal>
    <ol class="cx-chain__steps" role="list" aria-label="${esc(label)}">${stages.map((s) => Array.isArray(s)
      ? `<li class="cx-chain__fork"><span>${s.map((x) => `<span>${esc(x)}</span>`).join('<span class="sr-only"> or </span>')}</span></li>`
      : `<li><span>${esc(s)}</span></li>`).join('')}</ol>
    <div class="cx-chain__shared"><p>Shared records</p><ul role="list">${shared.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>
    ${caption ? `<figcaption>${caption}</figcaption>` : ''}
  </figure>`;

/** A real table. Below 640px each row becomes a card labelled by the column heads. */
export const table = (cols, rows, { label = '', cls = '' } = {}) => `
  <div class="cx-table-wrap${cls ? ` ${cls}` : ''}" data-reveal>
    <table class="cx-table">
      ${label ? `<caption class="sr-only">${esc(label)}</caption>` : ''}
      <thead><tr>${cols.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead>
      <tbody>${rows.map((r) => `<tr>${r.map((c, i) => i === 0
        ? `<th scope="row">${c}</th>`
        : `<td data-label="${esc(cols[i])}">${c}</td>`).join('')}</tr>`).join('')}</tbody>
    </table>
  </div>`;

/** A numbered list for real sequences, with a bold lead-in. items: [title, text] | text */
export const numbered = (items, label) => `
  <ol class="cx-num" role="list"${label ? ` aria-label="${esc(label)}"` : ''}>${items.map((it, i) => `<li data-reveal style="--i:${i}"><span class="cx-num__n" aria-hidden="true">${i + 1}</span><span>${Array.isArray(it) ? `<strong>${it[0]}</strong> ${it[1]}` : it}</span></li>`).join('')}</ol>`;

/** Plain bullets with an optional bold lead-in. */
export const bullets = (items) => `
  <ul class="cx-bul" role="list">${items.map((it) => `<li>${Array.isArray(it) ? `<strong>${it[0]}</strong> ${it[1]}` : it}</li>`).join('')}</ul>`;

/**
 * Three images at one height, revealed left to right. Below 768px the row
 * scrolls with snap points, labelled tabs and step dots (never a hidden carousel:
 * every item stays in the page and in the reading order).
 * items: [{ key, alt, label, cap }]
 */
export const triptych = (ctx, id, items, caption = '') => `
  <figure class="cx-tri" data-tri id="${id}">
    <div class="cx-tri__tabs" hidden>${items.map((it, i) => `<button type="button" data-tri-go="${i}" aria-controls="${id}-${i}"${i ? '' : ' aria-current="true"'}${it.short ? ` aria-label="${esc(it.label)}"` : ''}>${esc(it.short || it.label)}</button>`).join('')}</div>
    <ol class="cx-tri__row" role="list" tabindex="0" aria-label="${esc(caption || 'Three versions side by side')}">${items.map((it, i) => `
      <li class="cx-tri__item" id="${id}-${i}" data-reveal style="--i:${i}">
        <p class="cx-tri__label">${esc(it.label)}</p>
        ${shot(ctx, it.key, it.alt, { cap: it.cap || '', frame: 'tri', sizes: '(min-width: 768px) 360px, 78vw' })}
      </li>`).join('')}
    </ol>
    <div class="cx-tri__dots" aria-hidden="true" hidden>${items.map((_, i) => `<i${i ? '' : ' class="is-on"'}></i>`).join('')}</div>
    ${caption ? `<figcaption class="cx-tri__cap">${caption}</figcaption>` : ''}
  </figure>`;

/**
 * Tabs (role=tablist, arrow keys, 200ms crossfade). Without JavaScript the
 * tab row stays hidden and every panel shows side by side with its name.
 * panels: [{ id, label, html }]
 */
export const tabs = (id, label, panels, { cls = '' } = {}) => `
  <div class="cx-tabs${cls ? ` ${cls}` : ''}" data-tabs id="${id}">
    <div class="cx-tabs__list" role="tablist" aria-label="${esc(label)}" hidden>${panels.map((p, i) => `<button type="button" role="tab" id="${id}-tab-${p.id}" aria-controls="${id}-panel-${p.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${esc(p.label)}</button>`).join('')}</div>
    <div class="cx-tabs__panels">${panels.map((p, i) => `
      <div class="cx-tabs__panel${i === 0 ? ' is-on' : ''}" role="tabpanel" id="${id}-panel-${p.id}" aria-labelledby="${id}-tab-${p.id}" tabindex="0">
        <p class="cx-tabs__name">${esc(p.label)}</p>
        ${p.html}
      </div>`).join('')}
    </div>
  </div>`;

/**
 * Before / after toggle: the tabs pattern with two panels of the same crop and
 * scale. before/after: [key, alt, caption]. Not used until the original
 * screenshots are cleared for publication.
 */
export const beforeAfter = (ctx, id, before, after, { label = 'Choose a version', sizes = '(min-width: 1200px) 1040px, 92vw' } = {}) =>
  tabs(id, label, [
    { id: 'before', label: 'Before', html: shot(ctx, before[0], before[1], { cap: before[2] || '', src: 'Original interface · client data redacted', frame: 'browser', sizes }) },
    { id: 'after', label: 'After', html: shot(ctx, after[0], after[1], { cap: after[2] || '', src: 'Prototype · demo data', frame: 'browser', sizes }) },
  ], { cls: 'cx-tabs--ba' });

/** A four-step flow: each screen with its step and caption underneath (2×2 on desktop). steps: [{ key, alt, title, text }] */
export const stepper = (ctx, steps, label = 'Steps') => `
  <ol class="cx-stepper" role="list" aria-label="${esc(label)}">${steps.map((s, i) => `
    <li data-reveal style="--i:${i}">
      <figure class="cx-stepper__fig">
        <a class="cx-shot__frame zoom" href="${full(ctx, s.key)}" data-zoom data-caption="${esc(`${pad(i + 1)} ${s.title}: ${s.text}`)}" aria-label="Enlarge: ${esc(s.alt)}">${img(ctx, s.key, s.alt, { sizes: '(min-width: 768px) 46vw, 92vw' })}</a>
        <figcaption>
          <p class="cx-stepper__n"><span aria-hidden="true">${pad(i + 1)}</span><strong>${s.title}</strong></p>
          <p class="cx-stepper__t">${s.text}</p>
        </figcaption>
      </figure>
    </li>`).join('')}
  </ol>`;

export const callout = (k, text) => `<aside class="cx-callout" data-reveal><p class="cx-callout__k">${k}</p><p>${text}</p></aside>`;
export const pull = (text) => `<p class="cx-pull" data-reveal>${text}</p>`;

/** A bordered "Next step" panel with chips. */
export const nextStep = (k, text, chips, after = '') => `
  <div class="cx-nextstep" data-reveal>
    <p class="cx-nextstep__k">${k}</p>
    <p>${text}</p>
    <ol class="cx-chips" role="list">${chips.map((c) => `<li>${c}</li>`).join('')}</ol>
    ${after ? `<p>${after}</p>` : ''}
  </div>`;

/** Lesson cards. items: [title, text] */
export const lessons = (items) => `
  <ul class="cx-lessons" role="list">${items.map(([t, d], i) => `<li data-reveal style="--i:${i}"><h3 class="cx-lessons__t">${t}</h3><p>${d}</p></li>`).join('')}</ul>`;

/**
 * A long case study as a document: a sticky contents list grouped into parts
 * on the left (desktop), the sections on the right. The contents list drives
 * the active-section marker and a reading-progress line (main.js, data-chapters).
 * parts: [{ title, items: [[id, label]] }] — numbering runs across parts.
 */
export const doc = (parts, body) => {
  let n = 0;
  return `
  <div class="cx-doc">
    <div class="wrap cx-doc__grid">
      <nav class="cx-doc__toc" aria-label="Case study sections" data-chapters>
        <span class="cx-doc__bar" data-progress aria-hidden="true"></span>
        <div class="cx-doc__toc-in" data-toc-scroll>${parts.map((p) => `
          <p class="cx-doc__part">${esc(p.title)}</p>
          <ol role="list">${p.items.map(([id, l]) => `<li><a href="#${id}"><span aria-hidden="true">${pad(++n)}</span>${l}</a></li>`).join('')}</ol>`).join('')}
        </div>
      </nav>
      <div class="cx-doc__main">${body}</div>
    </div>
  </div>`;
};

/** A part divider inside a document: a short line, never a heading (sections own the h2s). */
export const part = (k, text) => `<div class="cx-part" data-reveal><p class="cx-part__k">${esc(k)}</p><p class="cx-part__t">${esc(text)}</p></div>`;

/**
 * Before and after, side by side (stacked on phones). before/after:
 * [key, alt, caption]. Each image opens in the viewer. caption: one line for the pair.
 */
export const compare = (ctx, { before, after, caption = '', beforeSrc = 'Original interface · client details hidden', afterSrc = 'Prototype · demo data' }) => `
  <figure class="cx-compare" data-reveal>
    <div class="cx-compare__grid">
      <div class="cx-compare__side cx-compare__side--before"><p class="cx-compare__tag">Before</p>${shot(ctx, before[0], before[1], { cap: before[2] || '', src: beforeSrc, sizes: '(min-width: 1100px) 560px, 92vw' })}</div>
      <div class="cx-compare__side cx-compare__side--after"><p class="cx-compare__tag">After</p>${shot(ctx, after[0], after[1], { cap: after[2] || '', src: afterSrc, sizes: '(min-width: 1100px) 560px, 92vw' })}</div>
    </div>
    ${caption ? `<figcaption class="cx-compare__cap">${caption}</figcaption>` : ''}
  </figure>`;
