// ManaGEM — case study (work/managem/), the concise version.
//
// Layout: "ManaGEM case study preview (1).jpg" (repository root, Dec 2026), built
// as a real page. Copy: docs/managem-case-study.md and the earlier long page,
// shortened; nothing added. Rules this page follows:
//  - The five usability sessions are the next step, never described as done.
//  - Screens are the round 2 prototype (prototypes/managem.html, demo data), the
//    round 1 sidebar, the original navigation crop, one redacted original screen
//    (legacy-invoices: client details hidden) and the Take-On prototype (sample data).
//  - The laptop is a CSS frame around a real capture, never a rendered mockup.
// Order: hero, overview, my role, photo, research, the structure, system map, approach, before and
// after, five decisions, design system, where it stands, next case study.
// Styles: src/styles/13-case-ax.css (shared AX layer) and 14-case-managem.css.

import { esc, url, status, todo } from '../layout.mjs';
import { DS } from './managem-parts.mjs';
import { shot, prose, table, action } from './cs.mjs';
import { axHero, axChapters, axClose } from './cs-ax.mjs';

const PROTO = 'prototypes/managem.html';
const DEMO = 'Prototype · demo data';

/** A section on the dark ground or a paper panel: "(Label)", an uppercase two-clause title, an optional lead. */
const block = (id, { label, title, lead = '', tone = 'dark' }, body) => `
  <section class="mgc-sec mgc-sec--${tone}${tone === 'paper' ? ' ax-part ax-part--paper paper' : ''}" id="${id}" aria-labelledby="${id}-h">
    <div class="wrap">
      <header class="mgc-head${lead ? ' mgc-head--lead' : ''}" data-reveal>
        <p class="ax-eyebrow">${esc(label)}</p>
        <h2 class="mgc-t" id="${id}-h">${esc(title[0])} <i>${esc(title[1])}</i></h2>
        ${lead ? `<p class="mgc-lead">${lead}</p>` : ''}
      </header>
      ${body}
    </div>
  </section>`;

/** A real capture inside a CSS laptop frame, on the dark mat. Opens in the viewer. */
const laptop = (ctx, key, alt, { cap = '', sizes = '(min-width: 1100px) 640px, 92vw', eager = false, bar = '' } = {}) => `
  <div class="mgc-mat">${shot(ctx, `managem/${key}`, alt, { cap, frame: 'laptop', sizes, eager, bar })}</div>`;

/**
 * The hero click-through: a muted, looping recording of the Round 2 prototype
 * (tools/managem-video/), presented like the FINOS hero on axchannels: full content
 * width, 16:10, a caption bar with a text Play/Pause button. Playback is the shared
 * [data-video] script in main.js (plays while 35% is on screen, Play button for
 * reduced motion, Data Saver and slow connections; native controls without JS).
 */
const film = (ctx) => {
  const v = (f) => url(ctx, `assets/video/managem/${f}`);
  return `<figure class="mgc-film" data-video data-video-threshold="0.35">
        <video muted loop playsinline preload="metadata" controls width="2560" height="1600" poster="${v('click-through-poster-1600.webp')}"
               aria-label="A 10-second click-through of the round 2 ManaGEM prototype with demo data: the dashboard, My tasks, the site jobs list, one job record with its stages and its invoices and payments, the Invoices page, then back to the dashboard.">
          <source src="${v('click-through-1280.mp4')}" type="video/mp4" media="(max-width: 899px)">
          <source src="${v('click-through-2560.mp4')}" type="video/mp4">
        </video>
        <figcaption class="mgc-film__bar">
          <span class="mgc-film__k">Prototype click-through</span>
          <small>Round 2 prototype · demo data</small>
          <button class="mgc-film__toggle" type="button" data-video-toggle data-video-label aria-label="Play video" hidden>Play</button>
        </figcaption>
      </figure>`;
};

/** The designer, between My role and Research. A 3:2 crop of the uploaded photo
 *  ("Spha Xaba.jpg", 720×960); the 1080 and 1440 files are resampled from it. */
const photo = (ctx) => {
  const f = (w) => url(ctx, `assets/images/managem/designer-${w}.webp`);
  return `
  <section class="mgc-photo" aria-label="The designer">
    <div class="wrap">
      <figure class="mgc-photo__fig" data-reveal>
        <img src="${f(1080)}" srcset="${f(720)} 720w, ${f(1080)} 1080w, ${f(1440)} 1440w" sizes="(min-width: 1280px) 1212px, calc(100vw - 32px)" width="1440" height="960" loading="lazy" decoding="async"
             alt="Sphamandla Xaba in a black beanie and grey T-shirt, sitting at a laptop">
        <figcaption>Sphamandla Xaba, product designer (UX/UI) on ManaGEM.</figcaption>
      </figure>
    </div>
  </section>`;
};

/* The whole system, from the round 2 prototype's own data (prototypes/managem.html:
 * data/config.js STAGES, src/routes.js GROUPS and SETTINGS, src/permissions.js
 * ROLES and the permission matrix M, the JOB/CUSTOMER/PRODUCT tab lists). */
const MAP_ROLES = [
  ['owner', 'Owner', 'Runs the business. Everything, including settings and users.'],
  ['sales-manager', 'Sales manager', 'Leads sales: enquiries, quotes, customers, targets. Sees delivery and money read-only.'],
  ['sales-rep', 'Sales rep', 'Works enquiries, quotes and customers. No cost or margin, no invoices or debtors.'],
  ['operations', 'Operations', 'Foremen: site jobs, the schedule, inspections and stock on site.'],
  ['finance', 'Finance', 'Bookkeeper: invoices, debtors, the accounting sync, and prices.'],
  ['factory', 'Factory', 'Factory lead: builds, inventory and the products they make.'],
];
// [id, label, access per role in MAP_ROLES order: v view, c create, e edit, a approve]
const MAP_GROUPS = [
  ['Home', [['dashboard', 'Dashboard', 'vcea v v v v v'], ['tasks', 'My tasks', 'vcea v v v v v']]],
  ['Sell', [['enquiries', 'Enquiries', 'vcea vcea vce v v -'], ['quotes', 'Quotes', 'vcea vcea vce - v -'], ['customers', 'Customers', 'vcea vce vce v ve -']]],
  ['Deliver', [['site-jobs', 'Site jobs', 'vcea vc v vcea v v'], ['factory-builds', 'Factory builds', 'vcea v - v v vcea'], ['schedule', 'Schedule', 'vcea v v vcea - v'], ['inspections', 'Inspections', 'vcea v v vcea - -']]],
  ['Stock', [['products', 'Products', 'vcea v v v v vce'], ['inventory', 'Inventory', 'vcea - - vce v vcea']]],
  ['Money', [['invoices', 'Invoices', 'vcea v - - vcea -'], ['debtors', 'Debtors', 'vcea v - - vcea -']]],
  ['Insights', [['reports', 'Reports', 'vcea v v v v v'], ['targets', 'Targets', 'vcea vcea v - v -']]],
  ['Settings', [['s-company', 'Company', 'vcea - - - v -'], ['s-users', 'Users & roles', 'vcea - - - - -'], ['s-team', 'Team', 'vcea v - v v -'], ['s-master', 'Master data', 'vcea vce - - ve -'], ['s-templates', 'Quote templates', 'vcea vce v - - -'], ['s-integrations', 'Integrations', 'vcea - - - ve -']]],
];
// [stage, phase, the page it is worked from, the job record tab that holds it, what happens]
const MAP_STAGES = [
  ['Enquiry', 'Pipeline', 'enquiries', 'Overview', 'A lead comes in. From here, every stage sits on one job record.'],
  ['Inspection', 'Pipeline', 'inspections', 'Inspections', 'Someone visits the site and records what the work needs.'],
  ['Quote', 'Pipeline', 'quotes', 'Quote', 'The quote is drafted, versioned and sent.'],
  ['Accepted', 'Pipeline', 'quotes', 'Quote', 'The customer accepts the quote, and the work is ready to book.'],
  ['Scheduled', 'Delivery', 'schedule', 'Schedule & progress', 'The team and dates are booked.'],
  ['Completed', 'Delivery', 'site-jobs', 'Schedule & progress', 'The work on site is signed off as done.'],
  ['Invoiced', 'Money', 'invoices', 'Invoices & payments', 'The invoice is raised and synced with Sage.'],
  ['Paid', 'Money', 'invoices', 'Invoices & payments', 'Payment is recorded. Anything late shows in Debtors.'],
];
const JOB_TABS = ['Overview', 'Quote', 'Inspections', 'Schedule & progress', 'Stock & costs', 'Invoices & payments', 'Warranty', 'Documents', 'Activity'];
const RECORDS = [
  ['site-jobs', 'Job record', JOB_TABS],
  ['customers', 'Customer record', ['Overview', 'Jobs', 'Quotes', 'Invoices', 'Contacts', 'Warranties', 'Activity']],
  ['products', 'Product record', ['Overview', 'Pricing', 'Stock', 'Usage']],
];

const sysmap = () => {
  const acc = (a) => a.split(' ').map((x) => (x === '-' ? '' : x)).join(',');
  const phases = ['Pipeline', 'Delivery', 'Money'];
  return `
      <div class="mgc-map" data-sysmap>
        <div class="mgc-map__bar" hidden>
          <div class="mgc-map__roles" role="group" aria-label="See the system as">
            <span class="mgc-map__lbl" aria-hidden="true">See it as</span>
            ${MAP_ROLES.map(([id, l, b], i) => `<button type="button" data-role="${i}" data-blurb="${esc(b)}" aria-pressed="${i === 0}">${esc(l)}</button>`).join('')}
          </div>
          <p class="mgc-map__blurb" data-role-blurb>${esc(MAP_ROLES[0][2])}</p>
        </div>

        <div class="mgc-map__flow">
          <p class="mgc-map__k">The life of a job</p>
          <ol class="mgc-flow" role="list">${MAP_STAGES.map(([st, ph, page, tab, d], i) => `
            <li class="mgc-flow__st mgc-flow__st--${ph.toLowerCase()}${i && MAP_STAGES[i - 1][1] !== ph ? ' is-phase' : ''}">
              <button type="button" class="mgc-flow__btn" data-stage="${i}" data-page="${page}" data-tab="${esc(tab)}" aria-pressed="false">
                <span class="mgc-flow__n" aria-hidden="true">${i + 1}</span>
                <span class="mgc-flow__name">${st}</span>
                <span class="mgc-flow__ph">${ph}</span>
              </button>
              <p class="mgc-flow__d">${d}</p>
            </li>`).join('')}
          </ol>
          <p class="mgc-flow__exit">Any open job can leave the flow as lost or cancelled.</p>
          <p class="mgc-map__live" data-map-live aria-live="polite"></p>
        </div>

        <div class="mgc-map__ia">
          <p class="mgc-map__k">Where it lives <span data-map-count>15 pages in six groups, plus Settings</span></p>
          <div class="mgc-ia">${MAP_GROUPS.map(([g, items], gi) => `
            <section class="mgc-ia__g${g === 'Settings' ? ' mgc-ia__g--set' : ''}" aria-label="${g}">
              <h3 class="mgc-ia__h"><span aria-hidden="true">${g === 'Settings' ? '⚙' : String(gi + 1).padStart(2, '0')}</span>${g}</h3>
              <ul role="list">${items.map(([id, l, a]) => {
                const rec = RECORDS.find((r) => r[0] === id);
                return `<li class="mgc-ia__p" data-ia="${id}" data-acc="${acc(a)}">
                  <span class="mgc-ia__name">${esc(l)}</span>
                  <span class="mgc-ia__acc" aria-hidden="true"><i>V</i><i>C</i><i>E</i><i>A</i></span>
                  <span class="sr-only" data-ia-sr></span>
                  ${rec ? `<span class="mgc-ia__rec"><b>${rec[1]}</b>${rec[2].map((t) => `<em data-tab="${esc(t)}">${esc(t)}</em>`).join('')}</span>` : ''}
                </li>`; }).join('')}</ul>
            </section>`).join('')}
          </div>
          <p class="mgc-ia__legend"><span><i>V</i> view</span><span><i>C</i> create</span><span><i>E</i> edit</span><span><i>A</i> approve</span><span data-map-fade hidden>Faded: not in this role’s sidebar</span><span>Search (Ctrl K) reaches any job, quote, invoice, customer or product from every page.</span></p>
        </div>
      </div>`;
};

/** Three sidebars side by side, each labelled, on the dark mat. items: [label, key, alt, on?] */
const sidebars = (ctx, items, label) => `
  <div class="mgc-mat mgc-mat--sides" role="group" aria-label="${esc(label)}">${items.map(([l, key, alt, on]) => `
    <div class="mgc-side${on ? ' is-on' : ''}">
      <p class="mgc-side__l">${esc(l)}</p>
      ${shot(ctx, `managem/${key}`, alt, { frame: 'side', sizes: '(min-width: 1100px) 200px, 30vw' })}
    </div>`).join('')}
  </div>`;

const chips = (items) => `<ul class="mgc-chips" role="list">${items.map((c) => `<li>${c}</li>`).join('')}</ul>`;

/** One of the five decisions: visual and text, alternating sides. */
const decision = (id, i, { label, title, text, chips: c, visual }) => `
  <article class="mgc-dec${i % 2 ? ' mgc-dec--flip' : ''}" id="${id}" aria-labelledby="${id}-h">
    <div class="mgc-dec__visual" data-reveal>${visual}</div>
    <div class="mgc-dec__text" data-reveal style="--i:1">
      <p class="ax-eyebrow">${esc(label)}</p>
      <h3 class="mgc-dec__t" id="${id}-h">${title.map(esc).join('<br>')}</h3>
      ${prose(...text)}
      ${chips(c)}
    </div>
  </article>`;

/** Numbered steps for the workflow comparison. */
const steps = (items, tone) => `<ol class="mgc-steps mgc-steps--${tone}" role="list">${items.map((s, i) => `<li><span aria-hidden="true">${i + 1}</span>${s}</li>`).join('')}</ol>`;

export default {
  slug: 'managem',
  render(ctx, { next }) {
    const proto = { label: 'Try the prototype', href: url(ctx, PROTO), primary: true, external: true };
    const ds = { label: 'Design system', href: url(ctx, DS) };
    const contact = { label: 'Get in touch', href: url(ctx, 'contact/') };

    // Content only testing or the team can supply. Never published until it exists.
    todo(ctx, 'ManaGEM: the number of components in the design system', '— the Design system section omits the count until it is known.');
    todo(ctx, 'ManaGEM: the result of the contrast check', '— how many colour pairs failed before the fix; the page says only that every pair is checked against 4.5:1.');
    todo(ctx, 'ManaGEM: the results of the five moderated usability sessions', '— Where it stands lists them as not done yet until they have run.');
    todo(ctx, 'ManaGEM: decide on the unredacted screenshots in git history', '— the nine “Screenshot 2026-11-21 …png” files (commit e91d9c1, removed from the current files in 31912a1) show the client name, contact details and figures; the page uses the redacted legacy-* copies. Rewriting git history needs explicit authorisation.');
    todo(ctx, 'ManaGEM: confirm that the names and contact details in the prototypes are fictitious', '— e.g. Baobab Properties, Tumelo Masilo and the 555 phone numbers in the round 2 captures, and the Take-On sample records.');

    return `
  <article class="cx cx--scan cx--ax mgc">
    ${axHero(ctx, {
      crumb: 'ManaGEM',
      kicker: 'GEMIS · ERP product design',
      title: ['ManaGEM.', 'Built around the job.'],
      summary: 'The ERP about 30 contracting businesses use to run every job, from the first enquiry to the final payment, redesigned so people find their work instead of hunting through menus. I owned the research, navigation, roles, interface, design system and prototypes.',
      actions: [proto, ds],
      facts: [
        ['Company', 'GEMIS'],
        ['Year', '2026 · two design rounds'],
        ['Product', 'ERP for contractors, live since about 2015'],
        ['Platform', 'Web app, desktop'],
        ['My role', 'Product Designer (UX/UI), owning research to prototype'],
        ['Team', 'Manager, full-stack developer, AI strategist, tester'],
        ['Deliverables', 'Navigation, roles, interface, design system, prototypes'],
        ['Status', status('Design approved · in development', 'progress')],
      ],
      visual: film(ctx),
    })}

    ${axChapters([['overview', 'Overview'], ['role', 'My role'], ['research', 'Research'], ['structure', 'Structure'], ['map', 'System map'], ['before-after', 'Before & after'], ['decisions', 'Decisions'], ['system', 'Design system'], ['status', 'Where it stands']])}

    ${block('overview', { label: 'Overview', title: ['Twelve modules deep.', 'Hard to find your way.'] }, `
      <div class="mgc-cols" data-reveal>
        <p>ManaGEM began as a purchased template and grew one module at a time. The sidebar showed 12 modules, and opening one revealed up to 13 more pages. Setup screens sat beside daily work, and no screen told a new user what needed their attention.</p>
        <p>I redesigned it in two rounds: navigation that follows the life of a job, a view for each role, one record per job, and an AI-assisted onboarding flow with a human check on every record. It is a live product that syncs with Sage, so the redesign works within the existing accounting logic.</p>
      </div>`)}

    ${block('role', { label: 'My role', title: ['Product designer', 'on a team of five.'], lead: 'I owned the design end to end. The manager approved it, the developer builds it.' }, `
      <div class="mgc-role">
        <div data-reveal>
          <h3 class="mgc-k">Decisions I owned</h3>
          <ol class="mgc-owned" role="list">${[
            ['The navigation structure', 'Both rounds, and the mapping of 48 old pages to their new homes.'],
            ['The six roles and their permissions', 'What each role sees, creates, edits and approves.'],
            ['One record per job and per customer', 'Their stages, tabs and what lives where.'],
            ['My tasks and totals-first lists', 'Including Invoices and Debtors.'],
            ['The design system', 'Foundations, components and every state.'],
            ['Take-On’s flow and interface', 'Within the AI requirements the AI strategist set.'],
          ].map(([t, d], i) => `<li><span class="mgc-owned__n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><div><strong>${t}</strong><span>${d}</span></div></li>`).join('')}</ol>
        </div>
        <div data-reveal style="--i:1">
          <h3 class="mgc-k">Who I worked with</h3>
          <ul class="mgc-team" role="list">${[
            ['GEMIS manager', 'Scope, priorities and timeline. Reviewed each round and approved the design.'],
            ['Full-stack developer', 'Feasibility, dependencies and the frontend build. I reviewed each workflow with them before finalising it.'],
            ['AI strategist', 'AI requirements and the onboarding workflow for Take-On.'],
            ['Tester', 'Checked navigation, user flows and data synchronisation in the prototype.'],
          ].map(([t, d]) => `<li><strong>${t}</strong><span>${d}</span></li>`).join('')}</ul>
          <p class="mgc-aside">The team first planned to build the new interface in Power BI. Once I set out what the design needed (drawers, a collapsible sidebar, live filters, multi-step forms), they chose a custom frontend instead.</p>
        </div>
      </div>`)}

    ${photo(ctx)}

    ${block('research', { label: 'Research', title: ['What clients told me,', 'and what it changed.'], lead: 'Phone calls with six existing clients, plus past complaints and a product audit with the manager and developer. Short conversations, not usability tests.', tone: 'paper' }, `
      ${table(['Finding', 'The problem for users', 'What I designed', 'How we’ll know'], [
        ['Important updates were easy to miss', 'Follow-ups, expiring quotes and sync errors waited inside separate modules. No screen showed what needed action.', 'My tasks: one list of everything waiting for action, grouped by reason, with a count in the sidebar.', 'Overdue follow-ups in My tasks, compared with the current product.'],
        ['Everyday questions took several pages', 'Open, closed and deleted records sat on separate pages. The only invoice total was at the bottom of the list.', 'One record per job, with tabs. Totals at the top of every money list.', 'Time to find records. Session tasks: find a customer’s invoice, find the overdue amount.'],
        ['The menus only made sense once you knew them', 'New clients opened menus one by one to discover what existed.', 'Navigation in six groups, in the order of a job, plus search from any page.', 'Whether first-time users find their way, and find search without being told.'],
        ['Invoices were unclear, and saves gave no feedback', 'Paid was a checkbox and Sage was a “Post to Sage” button, not information.', 'A status word and a Sage sync state on every invoice row.', 'Checked in the usability sessions.'],
      ], { label: 'Research findings: the problem, what I designed and how we will know it worked', cls: 'mgc-table' })}
      <p class="mgc-note" data-reveal><strong>The trade-off.</strong> Clearer names (Projects Module → Site jobs, Stock Control → Inventory) help new users, but existing clients must relearn them. It is the riskiest decision in the redesign, so testing checks it first.</p>`)}

    ${block('structure', { label: 'The structure', title: ['Six groups,', 'in the order of a job.'], lead: '15 pages instead of 24 destinations, with none of the original features lost.' }, `
      <ol class="mgc-groups" role="list" aria-label="The six navigation groups">${[
        ['Home', 'Dashboard and My tasks, for everyone.'],
        ['Sell', 'Enquiries, quotes and customers.'],
        ['Deliver', 'Site jobs, factory builds, schedule and inspections.'],
        ['Stock', 'Products and inventory.'],
        ['Money', 'Invoices and debtors, synced with Sage.'],
        ['Insights', 'Reports and targets.'],
      ].map(([t, d], i) => `<li data-reveal style="--i:${i}"><span class="mgc-groups__n">${String(i + 1).padStart(2, '0')}</span><strong>${t}</strong><span>${d}</span></li>`).join('')}</ol>`)}

    ${block('map', { label: 'System map', title: ['The whole system,', 'one job at a time.'], lead: 'Every page and record in round 2, and the stages a job moves through. Pick a stage to see where it is worked, or a role to see what that person gets.' }, sysmap())}

    ${block('approach', { label: 'Approach', title: ['Shorter sidebar,', 'nothing removed.'] }, `
      <ol class="mgc-cards" role="list" aria-label="Three changes that shortened the sidebar">${[
        ['Setup moved out of daily work', 'Templates, master data, users, roles and integrations now live in Settings.'],
        ['Separate lists became views', 'Closed enquiries are a filter; pending, closed and deleted jobs are views of Site jobs.'],
        ['Records hold their own detail', 'Each job and customer is one record, with tabs for everything related to it.'],
      ].map(([t, d], i) => `<li data-reveal style="--i:${i}"><span class="mgc-cards__n">${String(i + 1).padStart(2, '0')}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>`)}

    ${block('before-after', { label: 'Before and after', title: ['The same task,', 'before and after.'], lead: 'Checking whether a job has been invoiced, and whether that invoice reached Sage.', tone: 'paper' }, `
      <div class="mgc-ba" data-ba>
        <div class="mgc-ba__switch" role="group" aria-label="Show" hidden>
          <button type="button" data-ba-show="both" aria-pressed="true">Side by side</button>
          <button type="button" data-ba-show="before" aria-pressed="false">Before</button>
          <button type="button" data-ba-show="after" aria-pressed="false">After</button>
        </div>
        <div class="mgc-ba__grid">
          <div class="mgc-ba__col mgc-ba__col--before" data-ba-col="before">
            <p class="mgc-ba__tag">Before · Original</p>
            <div class="mgc-mat">${shot(ctx, 'managem/legacy-invoices', 'The original invoice list: a paid checkbox, Post to Sage buttons and up to eight action icons on each row, with the only total at the bottom. Client details are hidden', { frame: 'laptop', cap: 'Original invoice list. Client details hidden.', sizes: '(min-width: 1100px) 560px, 92vw' })}</div>
          </div>
          <div class="mgc-ba__col mgc-ba__col--after" data-ba-col="after">
            <p class="mgc-ba__tag">After · Round 2</p>
            <div class="mgc-mat">${shot(ctx, 'managem/r2-invoices', 'The round 2 Invoices page: four totals for the period, a line about invoices that failed or are waiting to sync, filter chips, and rows with a status word and a Sage sync state', { frame: 'laptop', cap: 'Round 2 Invoices. Prototype, demo data.', sizes: '(min-width: 1100px) 560px, 92vw' })}</div>
          </div>
        </div>
      </div>
      <div class="mgc-vs" role="table" aria-label="The same task, before and after">
        <div class="mgc-vs__row mgc-vs__row--head" role="row"><span role="columnheader" class="sr-only">Aspect</span><span role="columnheader" class="sr-only">Before</span><span role="columnheader" class="sr-only">After</span></div>
        <div class="mgc-vs__row" role="row" data-reveal>
          <span role="rowheader">Navigation</span>
          <span role="cell" data-ba-col="before">12 modules organised by module. Invoices sat under Sales, which alone opened into 13 pages.</span>
          <span role="cell" data-ba-col="after">Six groups in the order of a job. Invoices sits under Money.</span>
        </div>
        <div class="mgc-vs__row" role="row" data-reveal>
          <span role="rowheader">Workflow</span>
          <span role="cell" data-ba-col="before">${steps(['Open Projects Module and pick the right list: current, pending, closed and deleted jobs were separate pages.', 'Open Sales, then Invoices, and find the job’s invoice.', 'Read paid as a checkbox, and Sage as a “Post to Sage” button.'], 'before')}</span>
          <span role="cell" data-ba-col="after">${steps(['Search the job number from any page (Ctrl K).', 'Open the job record: its stages, from enquiry to paid, across the top.', 'Open Invoices &amp; payments: a status word and Sage sync state on every row.'], 'after')}</span>
        </div>
        <div class="mgc-vs__row" role="row" data-reveal>
          <span role="rowheader">Invoice list</span>
          <span role="cell" data-ba-col="before">A paid checkbox, a “Post to Sage” button and up to eight action icons per row. The only total at the bottom.</span>
          <span role="cell" data-ba-col="after">Billed, paid, outstanding and overdue first. One line says how many invoices failed to sync or are waiting.</span>
        </div>
      </div>`)}

    ${block('decisions', { label: 'Key design decisions', title: ['Five screens,', 'five decisions.'] }, `
      <div class="mgc-decs">
      ${decision('navigation', 0, {
        label: 'Navigation',
        title: ['Two rounds to', 'a sidebar that', 'follows the job.'],
        text: [
          'Round 1 stopped hiding things: every page visible under five headings. My manager’s feedback and my own audit found the same weakness: the headings were new, but the structure underneath was the old one.',
          'Round 2 grouped pages by the stage of work they serve. I mapped 48 old pages to their new homes, and the prototype redirects each one.',
        ],
        chips: ['12 modules → 6 groups', '48 pages remapped', 'Nothing removed'],
        visual: sidebars(ctx, [
          ['Original', 'nav-original-sales', 'The original sidebar with the Sales module expanded into a long list of pages'],
          ['Round 1', 'mg-sidebar', 'The round 1 sidebar: every page visible under five headings'],
          ['Round 2', 'r2-sidebar-owner', 'The round 2 sidebar: Home, Sell, Deliver, Stock, Money and Insights', true],
        ], 'The sidebar in the original product, round 1 and round 2'),
      })}
      ${decision('roles', 1, {
        label: 'Roles',
        title: ['Everyone sees', 'the work they do.'],
        text: [
          'A sales rep, a foreman and a bookkeeper use ManaGEM for completely different jobs. Six roles each get their own navigation and view, create, edit and approve permissions, so sensitive figures such as margins stay with the people who need them.',
          'An owner can use View as to see the product through any role’s eyes.',
        ],
        chips: ['6 roles', 'Permissions per module', 'View as'],
        visual: sidebars(ctx, [
          ['Owner', 'r2-sidebar-owner', 'The sidebar as Owner: Home, Sell, Deliver, Stock, Money and Insights', true],
          ['Sales rep', 'r2-sidebar-salesrep', 'The sidebar as Sales rep: no Money group, and no factory builds'],
          ['Finance', 'r2-sidebar-finance', 'The sidebar as Finance: Home, Sell, Deliver, Stock, Money and Insights'],
        ], 'The round 2 sidebar for three roles'),
      })}
      ${decision('job-record', 2, {
        label: 'Job record',
        title: ['One record per job,', 'instead of pages', 'in the sidebar.'],
        text: [
          'Answering an everyday question meant visiting several pages. Now each job has one record: its stages from enquiry to paid across the top, and tabs for its quote, inspections, schedule, costs, invoices, warranty and documents.',
          'Global search (Ctrl K) reaches any job, quote, invoice, customer or product from any page.',
        ],
        chips: ['Stages at a glance', 'Everything in tabs', 'Search from anywhere'],
        visual: laptop(ctx, 'r2-job-record', 'A job record in round 2: the job’s stages from enquiry to paid across the top, then tabs for its quote, inspections, schedule, costs, invoices, warranty, documents and activity', { cap: 'One record per job. Prototype, demo data.' }),
      })}
      ${decision('my-tasks', 3, {
        label: 'My tasks',
        title: ['One list, so nothing', 'slips through.'],
        text: [
          'Clients told me important updates were easy to miss. Rather than adding more alerts, My tasks gathers everything waiting for someone to act, grouped by reason: no follow-up in 7 days, expiring quotes, draft inspections, jobs ready to invoice, Sage sync errors.',
          'Each row says why it is listed and when it became due. The total shows as a badge in the sidebar.',
        ],
        chips: ['Grouped by reason', 'Visible from every page'],
        visual: laptop(ctx, 'r2-my-tasks', 'My tasks: filter chips for each reason with counts, then rows grouped under enquiries with no follow-up in 7 days and inspections in draft', { cap: 'My tasks, grouped by reason. Prototype, demo data.' }),
      })}
      ${decision('take-on', 4, {
        label: 'Take-On',
        title: ['AI-assisted', 'onboarding.', 'The AI never has', 'the final say.'],
        text: [
          'Setting up a new client meant spreadsheets and back-and-forth emails. In Take-On, the client uploads their files, AI drafts the records, and each one shows its source and missing fields before anyone accepts it.',
          'Duplicates offer merge, keep both or discard. The GEMIS team checks the data and the client signs a declaration before anything goes live.',
        ],
        chips: ['Upload', 'Extract', 'Review', 'Confirm'],
        visual: laptop(ctx, 'to-07-duplicate', 'Take-On review step: the customer list, with a possible duplicate open beside it offering merge, keep both and discard', { cap: 'Take-On review. Prototype, simulated processing, sample data.' }),
      })}
      </div>`)}

    ${block('system', { label: 'Design system', title: ['One system,', 'adopted by GEMIS.'] }, `
      <div class="mgc-cols" data-reveal>
        <p>Each module had been built at a different time and looked like it. I set foundations (navy and slate with a sky-blue accent, four status colour pairs, a monospaced face for figures) and documented every component in its default, hover, focus, disabled, loading and empty states.</p>
        <p>Every text colour pair is checked against the WCAG 4.5:1 contrast ratio. GEMIS adopted the system for the product, Take-On and the ManaGEM marketing site, and the developer builds from components rather than one-off screens.</p>
      </div>
      <div class="mgc-sys-foot" data-reveal>
        ${chips(['Tables, KPI cards, filters, drawers', 'Every state documented', 'WCAG 4.5:1 text contrast'])}
        ${action(ds)}
      </div>`)}

    ${block('status', { label: 'Where it stands', title: ['Approved,', 'and in development.'], lead: 'What GEMIS approved, what it adopted, what exists today and what is still to come, kept separate.', tone: 'paper' }, `
      <ul class="mgc-status" role="list">${[
        ['done', 'Approved', 'By the GEMIS manager', ['The round 2 design: navigation, roles, records and interface', 'The design system']],
        ['done', 'Adopted', 'By GEMIS, beyond this redesign', ['The design system, for the product, Take-On and the ManaGEM marketing site']],
        ['done', 'Built', 'Working prototypes', ['Round 2 prototype, with demo data', 'Take-On prototype, with simulated processing and sample data', 'Checked by our tester for navigation, flows and data sync']],
        ['open', 'In progress', 'Not done yet', ['Core development of the product, underway', 'Five moderated usability sessions with existing and first-time users', 'Measures after release: time to find records, overdue follow-ups, onboarding time, Take-On corrections']],
      ].map(([kind, k, t, items], i) => `<li class="mgc-status__card mgc-status__card--${kind}" data-reveal style="--i:${i}"><p class="mgc-status__k">${k}</p><h3>${t}</h3><ul role="list">${items.map((x) => `<li>${x}</li>`).join('')}</ul></li>`).join('')}</ul>
      <p class="mgc-earlier" data-reveal><strong>What I’d do earlier.</strong> Test new page names with existing clients before the structure is settled. Renaming has a cost.</p>
      <div class="ax-actions mgc-status__actions">${[proto, ds, contact].map(action).join('')}</div>`)}

    ${axClose(ctx, next)}
  </article>`;
  },
};
