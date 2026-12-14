// AX-Channels layout for a case study (class "cx--ax"), first used by ManaGEM.
//
// The page follows the AX-Channels case-study shape:
//   hero      breadcrumb, "(Label)" with a red dot, an uppercase title whose second
//             clause is red, the summary beside the actions, a two-column facts
//             grid, then one wide product visual on a dark mat
//   glance    figures on hairlines
//   chapters  a second holder on the tabs' row, with scroll-spy (main.js, data-chapters)
//   parts     alternate light paper panels and dark sections; each opens with
//             "(Part n)" and an uppercase line
//   sections  "(01 Label)", a light sentence-case title on the left and the
//             takeaway on the right, then the body
//   close     the next case study as a large row, then the actions
// The section components inside (tables, lists, tabs, stepper…) are the scan
// layer from cs.mjs, restyled under .cx--ax. Styles: src/styles/13-case-ax.css.

import { esc, url } from '../layout.mjs';
import { action, pad } from './cs.mjs';

const arrowNE = '<svg class="i" viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 11.5l7-7M5.5 4.5h6v6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';

/** title: [plain, accent] — the accent clause is red on the dark ground. */
export const axHero = (ctx, { crumb, kicker, title, summary, actions = [], facts = [], visual }) => `
  <header class="ax-hero" aria-labelledby="cx-title">
    <div class="wrap">
      <nav class="ax-crumbs" aria-label="Breadcrumb"><ol role="list">
        <li><a href="${url(ctx, '')}">Home</a></li>
        <li><a href="${url(ctx, 'index.html#work')}">Work</a></li>
        <li><span aria-current="page">${esc(crumb)}</span></li>
      </ol></nav>
      <p class="ax-eyebrow">${esc(kicker)}</p>
      <h1 class="ax-title" id="cx-title" data-fade>${esc(title[0])} <i>${esc(title[1])}</i></h1>
      <div class="ax-hero__row">
        <p class="ax-lede">${summary}</p>
        ${actions.length ? `<div class="ax-actions">${actions.map(action).join('')}</div>` : ''}
      </div>
      <dl class="ax-facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
      <div class="ax-hero__visual">${visual}</div>
    </div>
  </header>`;

/** Figures on hairlines. items: [figure, label] */
export const axGlance = (items, heading = 'At a glance') => `
  <section class="ax-glance" aria-labelledby="ax-glance-h">
    <div class="wrap">
      <h2 class="ax-eyebrow" id="ax-glance-h">${esc(heading)}</h2>
      <ul class="ax-glance__grid" role="list">${items.map(([n, l], i) => `<li data-reveal style="--i:${i}"><span class="ax-glance__n">${n}</span><span class="ax-glance__l">${l}</span></li>`).join('')}</ul>
    </div>
  </section>`;

/** Chapter links on the tabs' row. items: [[id, label]] */
export const axChapters = (items) => `
  <nav class="cx-toc ax-chapters" aria-label="Case study sections" data-chapters>
    <div class="wrap" data-toc-scroll><ol role="list">${items.map(([id, l]) => `<li><a href="#${id}">${l}</a></li>`).join('')}</ol></div>
    <span class="cx-toc__bar" data-progress aria-hidden="true"></span>
  </nav>`;

/** A part: a paper panel or a dark section, opened by "(Part n)" and an uppercase line. */
export const axPart = ({ k, title, tone = 'dark' }, body) => `
  <div class="ax-part ax-part--${tone}${tone === 'paper' ? ' paper' : ''}">
    <div class="wrap ax-part__head" data-reveal>
      <p class="ax-eyebrow">${esc(k)}</p>
      <p class="ax-part__t">${esc(title[0])} <i>${esc(title[1])}</i></p>
    </div>
    ${body}
  </div>`;

/** A section: "(01 Label)", title left, takeaway right, then the body. */
export const axSec = (id, { label, title, lead = '', n = 0 }, body) => `
  <section class="cx-sec ax-sec" id="${id}" aria-labelledby="${id}-h">
    <div class="wrap">
      <header class="ax-sec__head" data-reveal>
        <p class="ax-eyebrow">${n ? `${pad(n)} ` : ''}${label}</p>
        <h2 class="ax-sec__t" id="${id}-h">${title}</h2>
        ${lead ? `<p class="ax-sec__lead">${lead}</p>` : ''}
      </header>
      <div class="cx-scan__body ax-sec__body">${body}</div>
    </div>
  </section>`;

/** The next case study as a large row, then the closing actions. */
export const axClose = (ctx, next, actions = []) => `
  <footer class="ax-close">
    <div class="wrap">
      <p class="ax-eyebrow">Next case study</p>
      <a class="ax-next" href="${url(ctx, `work/${next.slug}/`)}">
        <span class="ax-next__name">${esc(next.name)}</span>
        <span class="ax-next__title">${esc(next.title)}</span>
        <span class="ax-next__go" aria-hidden="true">${arrowNE}</span>
      </a>
      ${actions.length ? `<div class="ax-actions ax-close__actions">${actions.map(action).join('')}</div>` : ''}
    </div>
  </footer>`;
