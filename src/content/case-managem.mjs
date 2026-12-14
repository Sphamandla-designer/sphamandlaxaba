// ManaGEM — case study (work/managem/).
//
// Copy: docs/managem-case-study.md, shortened where needed, nothing added.
// Rules this page follows:
//  - Italic image notes in the doc are not copy. [Bracketed] figures are never
//    published: the sentence is dropped and the gap is logged with todo().
//  - The five usability sessions are the next step, never described as done.
//  - Screens are the round 2 prototype (prototypes/managem.html, demo data),
//    the round 1 sidebar, the approved original navigation crops and the
//    Take-On prototype (sample data), and nine original screens (legacy-*,
//    client names, contact details and figures hidden) beside their round 2
//    versions: Dashboard and Money inline, the other seven in Before & after.
// Scan layer: hero, At a glance, every section heading + takeaway line, the
// visuals with their captions, and the Outcome table tell the whole story.

import { url, status, todo } from '../layout.mjs';
import { SRC_TAKEON, DS } from './managem-parts.mjs';
import {
  shot, stage, prose, textlink,
  chain, table, numbered, bullets, triptych, tabs, compare,
  stepper, callout, pull, nextStep, lessons,
} from './cs.mjs';
import { axHero, axGlance, axChapters, axPart, axSec, axClose } from './cs-ax.mjs';

const PROTO = 'prototypes/managem.html';
const DEMO = 'Prototype · demo data';
const L = (key) => `managem/legacy-${key}`;
const R = (key) => `managem/r2-${key}`;
const mg = (ctx, key, alt, o = {}) => shot(ctx, `managem/${key}`, alt, { src: DEMO, ...o });

// The contents list, in three parts; section numbers run across them.
const PARTS = [
  { title: 'The problem', items: [['context', 'Context'], ['problem', 'Problem'], ['role', 'My role'], ['research', 'Research']] },
  { title: 'The design', items: [['navigation', 'Navigation'], ['roles', 'Roles'], ['daily', 'My tasks'], ['dashboard', 'Dashboard'], ['money', 'Money'], ['screens', 'Before & after'], ['system', 'Design system'], ['takeon', 'Take-On']] },
  { title: 'The result', items: [['testing', 'Testing'], ['outcome', 'Outcome'], ['learned', 'Reflection']] },
];
const NUM = Object.fromEntries(PARTS.flatMap((p) => p.items).map(([id], i) => [id, i + 1]));
const sec = (id, head, body) => axSec(id, { ...head, n: NUM[id] }, body);
// Chapter links on the tabs' row (AX-Channels layout): the main stops of the story.
const CHAPTERS = [['problem', 'Problem'], ['research', 'Research'], ['navigation', 'Navigation'], ['roles', 'Roles'], ['dashboard', 'Dashboard'], ['money', 'Money'], ['takeon', 'Take-On'], ['outcome', 'Outcome']];

const ROLE_TABLE = [
  ['Owner', 'Everything, including settings and users'],
  ['Sales manager', 'Enquiries, quotes, customers and targets; delivery and money read-only'],
  ['Sales rep', 'Enquiries, quotes and customers; no cost, margin, invoices or debtors'],
  ['Operations', 'Site jobs, the schedule, inspections and stock on site'],
  ['Finance', 'Invoices, debtors, the Sage sync and prices'],
  ['Factory', 'Factory builds, inventory and the products they make'],
];

export default {
  slug: 'managem',
  render(ctx, { next }) {
    const proto = { label: 'Try the prototype', href: url(ctx, PROTO), primary: true, external: true };
    const ds = { label: 'Design system', href: url(ctx, DS) };
    const contact = { label: 'Get in touch', href: url(ctx, 'contact/') };
    const wide = '(min-width: 1200px) 1040px, 92vw';
    const half = '(min-width: 1100px) 640px, 92vw';

    // Content only testing or the team can supply. Never published until it exists.
    todo(ctx, 'ManaGEM: the number of components in the design system', '— the Design system section omits the count until it is known.');
    todo(ctx, 'ManaGEM: the result of the contrast check', '— how many colour pairs failed (including the primary button) before the fix; the Accessibility point stops at "checked against 4.5:1".');
    todo(ctx, 'ManaGEM: the cost of the old onboarding', '— time per client or rounds of corrections; the Take-On section states the process without a figure.');
    todo(ctx, 'ManaGEM: confirm whether the original client company and its records may be named', '— all Take-On captures use "Sample Trading (Pty) Ltd"; the redesign uses generated demo companies.');
    todo(ctx, 'ManaGEM: decide on the unredacted screenshots in the public repository', '— the nine “Screenshot 2026-11-21 …png” files uploaded to the repository root (commit e91d9c1) show the client name, customer and supplier contact details and figures; the page uses the redacted legacy-* copies. Removing them from the current files and rewriting git history (also commit e0b5bd7 and the earlier root screenshots) both need explicit authorisation.');
    todo(ctx, 'ManaGEM: confirm that the names and contact details in the prototypes are fictitious', '— e.g. Baobab Properties, Tumelo Masilo and the 555 phone numbers in the round 2 captures, Delta Group in the design-system table, and the Take-On sample records.');

    return `
  <article class="cx cx--scan cx--ax">
    ${axHero(ctx, {
      crumb: 'ManaGEM',
      kicker: 'ManaGEM · ERP redesign · GEMIS',
      title: ['Rebuilding a decade-old ERP', 'around the way contractors actually work.'],
      summary: 'ManaGEM is the enterprise resource planning (ERP) system about 30 businesses use to run every job, from the first enquiry to the final payment. Its navigation had grown to 12 modules, each opening into long lists of pages. I redesigned it in two rounds into six groups that follow the job, gave each role a view of only the work it does, and designed an AI-assisted onboarding flow for new clients.',
      actions: [proto, ds],
      facts: [
        ['Role', 'Product Designer (UX/UI)'],
        ['Team', 'Manager, full-stack developer, AI strategist, tester'],
        ['Platform', 'Web app, desktop'],
        ['Timeline', 'September 2026 – November 2026 · two design rounds'],
        ['Status', status('Design approved · in development', 'progress')],
      ],
      visual: mg(ctx, 'r2-dashboard', 'The round 2 ManaGEM dashboard: a sidebar in six groups, four headline figures each compared with the previous period, a sales summary, monthly performance against targets and current project cards', { frame: 'browser', bar: 'ManaGEM · Dashboard', cap: 'Round 2: six groups that follow the job.', eager: true, sizes: '(min-width: 1200px) 1100px, 92vw' }),
    })}

    ${axGlance([
      ['12 → 6', 'expanding modules reorganised into groups that follow the job'],
      ['15', 'pages, with none of the original features lost'],
      ['6', 'roles, each with its own navigation and permissions'],
      ['1', 'record per job, holding its quote, inspections, schedule, costs, invoices and warranty'],
      ['Adopted', 'a design system GEMIS uses beyond this product'],
    ])}

    ${axChapters(CHAPTERS)}

    ${axPart({ k: 'Part 1', title: ['Why ManaGEM needed', 'a redesign.'], tone: 'paper' }, `

    ${sec('context', { label: 'Context', title: 'One system for the whole life of a job', lead: 'ManaGEM began around 2015 as a purchased template and grew one module at a time. Today contractors use it from the first enquiry to the final payment.' },
      `${chain(['Enquiry', 'Quote', ['Site job', 'Factory build'], 'Stock', 'Invoice', 'Payment'], ['Customers', 'Products', 'Staff'], { label: 'The life of a job in ManaGEM', caption: 'Six stages, with customers, products and staff as the shared records underneath.' })}
      ${prose('Invoices sync with Sage, the clients’ accounting software. This was a redesign of a live product, so I designed within the existing accounting logic and Sage integration.')}`)}

    ${sec('problem', { label: 'The problem', title: 'A product only long-time users could find their way around', lead: 'Every module had grown its own menu, and no screen told a new user what needed their attention.' },
      `<div class="cx-pair">
        <div class="cx-pair__text">
          ${prose(
            'The sidebar showed 12 modules, and opening one revealed up to 13 more pages. Open, closed and deleted records often sat on separate pages. Setup screens such as master data and quote templates sat alongside daily work.',
            'Two groups of users felt this differently:',
          )}
          ${bullets([
            ['Existing clients', 'knew the menus by heart. Any change risked making them relearn the product.'],
            ['New clients', 'had to open menus one by one to discover what existed, and no screen told them what needed their attention.'],
          ])}
          ${prose('The interface also had no consistent identity. Tables carried up to eight action icons per row, and important states, such as whether an invoice reached Sage, were buttons rather than information.')}
        </div>
        <div class="cx-pair__visual cx-pair__visual--two">
          ${shot(ctx, 'managem/nav-original-projects', 'The original sidebar with Projects Module expanded into a long list of pages', { cap: 'Original: Projects Module opens into 12 pages.', src: 'Original interface', frame: 'tall', sizes: '220px' })}
          ${shot(ctx, 'managem/nav-original-products', 'The original sidebar with Products and Pricing expanded', { cap: 'Original: Products & Pricing opens into 9.', src: 'Original interface', frame: 'tall', sizes: '220px' })}
        </div>
      </div>
      <h3 class="cx-h3">Goals</h3>
      ${numbered([
        'New users can find any record without opening menus to explore.',
        'Existing clients can still reach everything they use today.',
        'Each person sees what needs their action, without hunting for it.',
        'Onboarding a new client no longer depends on spreadsheets and back-and-forth emails.',
      ], 'Goals')}`)}

    ${sec('role', { label: 'My role', title: 'Product designer on a team of five', lead: 'I owned the research, information architecture, workflows, interface, design system and prototypes.' },
      `${table(['Role', 'Responsible for'], [
        ['Me, Product Designer (UX/UI)', 'Research, navigation, workflows, roles, interface, design system, prototypes'],
        ['GEMIS manager', 'Scope, priorities and timeline; reviewed each round and approved the design'],
        ['Full-stack developer', 'Feasibility, dependencies and the frontend build'],
        ['AI strategist', 'AI requirements and the onboarding workflow for Take-On'],
        ['Tester', 'Checked navigation, user flows and data synchronisation in the prototype'],
      ], { label: 'The team and what each person was responsible for' })}
      ${prose('I reviewed each workflow with the developer before finalising it. Early on, the team planned to build the new interface in Power BI. Once I set out what the design needed, such as drawers, a collapsible sidebar, live filters and multi-step forms, the team chose a custom frontend instead.')}`)}

    ${sec('research', { label: 'Research', title: 'Three findings shaped the work', lead: 'I spoke to six existing clients by phone and, with the manager and developer, reviewed past client complaints and audited the current product.' },
      `${table(['What I found', 'What it changed'], [
        ['Important updates were easy to miss', 'My tasks: one list of everything waiting for action'],
        ['Answering everyday questions meant visiting several pages', 'Totals at the top of lists, and one record per job'],
        ['The menus only made sense once you knew the product', 'Navigation rebuilt around the job'],
      ], { label: 'Research findings and what each one changed', cls: 'cx-table-wrap--full cx-table-wrap--map' })}
      <p class="cx-method">Clients also asked for clearer invoices and visible feedback when something saves or fails. These calls were short conversations rather than usability tests; moderated sessions are the next step.</p>`)}

    `)}

    ${axPart({ k: 'Part 2', title: ['What I', 'designed.'] }, `

    ${sec('navigation', { label: 'Navigation', title: 'Two rounds to a sidebar that follows the job', lead: 'Round 1 made everything visible. Round 2 organised it around the job: 15 destinations instead of 24, with none of the original features lost.' },
      `${triptych(ctx, 'nav-tri', [
        { key: 'managem/nav-original-sales', alt: 'The original sidebar with the Sales module expanded into a long list of pages', label: 'Original · by module', short: 'Original', cap: '12 modules; Sales alone opens into 13 pages.' },
        { key: 'managem/mg-sidebar', alt: 'The round 1 sidebar: every page visible under five headings, Core, Customers, Sales, Operations and Admin', label: 'Round 1 · by heading', short: 'Round 1', cap: 'Every page visible under five headings.' },
        { key: 'managem/r2-sidebar-owner', alt: 'The round 2 sidebar: Home, Sell, Deliver, Stock, Money and Insights', label: 'Round 2 · by job', short: 'Round 2', cap: 'Six groups in the order of a job.' },
      ], 'Same features, three structures: by module, by heading, by job.')}
      <div class="cx-rounds">
        <div data-reveal style="--i:0">
          <h3 class="cx-h3">Where it started</h3>
          ${prose('The original sidebar listed 12 modules. Four of them alone held more than 45 pages: Sales 13, Projects Module 12, Stock Control 12 or more, and Products & Pricing 9. To find anything, you had to know which module it lived in.')}
        </div>
        <div data-reveal style="--i:1">
          <h3 class="cx-h3">Round 1: make everything visible</h3>
          ${prose(
            'The lowest-risk change was to stop hiding things. I kept every page name and placed the pages under five labelled headings. All 24 destinations were visible at once, with a current-page marker, breadcrumbs and global search.',
            'My manager approved the direction, but their feedback and my own audit found the same weakness. The headings were new, but the structure underneath was still the old one: invoices and inspection reports sat under Sales, and daily work sat next to setup screens.',
          )}
        </div>
        <div data-reveal style="--i:2">
          <h3 class="cx-h3">Round 2: organise around the job</h3>
          ${prose('For round 2, I grouped pages by the stage of work they serve, so the sidebar reads in the same order as a job.')}
        </div>
      </div>
      ${table(['Group', 'Pages', 'Who uses it most'], [
        ['Home', 'Dashboard, My tasks', 'Everyone'],
        ['Sell', 'Enquiries, Quotes, Customers', 'Sales'],
        ['Deliver', 'Site jobs, Factory builds, Schedule, Inspections', 'Operations, factory'],
        ['Stock', 'Products, Inventory', 'Factory, operations'],
        ['Money', 'Invoices, Debtors', 'Finance'],
        ['Insights', 'Reports, Targets', 'Owner, sales manager'],
      ], { label: 'Round 2 navigation groups', cls: 'cx-table-wrap--compact' })}
      <h3 class="cx-h3">Three changes made the sidebar shorter without removing anything</h3>
      ${numbered([
        ['Setup moved out of daily work.', 'Quote templates, master data, users and roles, team, company and integrations now live in a Settings menu.'],
        ['Separate lists became views.', 'Closed enquiries became a filter, and pending, closed and deleted jobs became views of Site jobs.'],
        ['Records hold their own detail.', 'Each customer has tabs for jobs, quotes, invoices, contacts and warranties. Each job has one record with tabs for its quote, inspections, schedule, costs, invoices, warranty, documents and activity.'],
      ], 'Three changes')}
      ${stage(mg(ctx, 'r2-job-record', 'A job record in round 2: the job’s stages from enquiry to paid across the top, then tabs for overview, quote, inspections, schedule and progress, stock and costs, invoices and payments, warranty, documents and activity', { frame: 'browser', bar: 'ManaGEM · Job MG-0085', cap: 'One record per job: its whole history in tabs, instead of pages in the sidebar.', sizes: wide }))}
      ${prose('I mapped 48 pages from the earlier structure to their new homes, and the prototype redirects each one.')}
      ${callout('The trade-off', 'Some names changed: Projects Module became Site jobs, Stock Control became Inventory, and Debtors Management became Debtors. The new names describe the work, but existing clients have to learn them. That is the riskiest decision in the redesign, so the prototype test checks it directly with existing clients.')}`)}

    ${sec('roles', { label: 'Roles', title: 'Everyone sees the work they do', lead: 'I defined six roles, each with its own navigation and permissions, which keeps each sidebar short.' },
      `${prose('A sales rep, a foreman and a bookkeeper use ManaGEM for completely different jobs, but the original menus were organised by module, not by who does the work.')}
      <div class="cx-roles">
        ${tabs('role-tabs', 'Show the sidebar for a role', [
          { id: 'owner', label: 'Owner', html: mg(ctx, 'r2-sidebar-owner', 'The sidebar as Owner: Home, Sell, Deliver, Stock, Money and Insights', { cap: 'Owner: everything, including settings and users.', frame: 'side', src: '', sizes: '240px' }) },
          { id: 'salesrep', label: 'Sales rep', html: mg(ctx, 'r2-sidebar-salesrep', 'The sidebar as Sales rep: Home, Sell, Deliver without factory builds, Stock with products only, and Insights. There is no Money group', { cap: 'Sales rep: no Money group, no cost or margin.', frame: 'side', src: '', sizes: '240px' }) },
          { id: 'finance', label: 'Finance', html: mg(ctx, 'r2-sidebar-finance', 'The sidebar as Finance: Home, Sell, site jobs and factory builds, Stock, Money and Insights', { cap: 'Finance: invoices, debtors, the Sage sync and prices.', frame: 'side', src: '', sizes: '240px' }) },
        ], { cls: 'cx-tabs--roles' })}
        <div class="cx-roles__table">
          ${table(['Role', 'Works in'], ROLE_TABLE, { label: 'The six roles and what each works in' })}
        </div>
      </div>
      ${prose(
        'Each module has separate view, create, edit and approve permissions per role. This keeps sensitive figures, such as margins, with the people who need them. Roles come from job titles, so a new user starts with the right view.',
        'An owner can use View as to see the product through any role’s eyes. If someone reaches a page their role doesn’t include, the page says so plainly and points back to the dashboard, instead of failing silently.',
      )}`)}

    ${sec('daily', { label: 'Daily work', title: 'My tasks: nothing slips through', lead: 'Rather than adding more alerts, I designed one list of everything that needs someone to act, gathered from across the product.' },
      `<div class="cx-pair cx-pair--wide">
        <div class="cx-pair__text">
          ${prose(
            'Clients told me important updates were easy to miss.',
            'My tasks groups items by reason: enquiries with no follow-up in 7 days, expiring quotes, draft inspections, work awaiting sign-off, jobs ready to invoice, overdue invoices and Sage sync errors. Each row names the record, the customer or job, why it is listed and when it became due.',
            'The sidebar shows the total as a badge, so the list is visible from every page.',
          )}
        </div>
        <div class="cx-pair__visual">
          ${mg(ctx, 'r2-my-tasks', 'My tasks: filter chips for each reason with counts, then rows grouped under enquiries with no follow-up in 7 days and inspections in draft', { cap: 'Grouped by reason, so every row says why it is waiting.', sizes: half })}
        </div>
      </div>`)}

    ${sec('dashboard', { label: 'Dashboard', title: 'Dashboard: what is happening, and is it on track', lead: 'The original dashboard showed enquiries, quotes, sales and opportunities with little context. I added what a manager needs to judge them.' },
      `${compare(ctx, {
        before: [L('dashboard'), 'The original dashboard: four figures with coloured period labels, a daily sales chart, and empty panels for open enquiries, inspection reports and monthly performance', 'Four figures with no comparison, a chart and empty panels.'],
        after: [R('dashboard'), 'The round 2 dashboard: four figures each compared with the previous period, a sales summary, monthly performance against targets and current project cards', 'Each figure against the previous period, then live jobs.'],
      })}
      ${stage(mg(ctx, 'r2-dashboard-detail', 'Detail of the round 2 dashboard: four headline figures, each compared with the previous period, above cards for current projects showing status, progress, foreman and due date', { cap: 'Each figure against the previous period, and every live job’s status at a glance.', sizes: wide }))}
      ${bullets([
        'Each figure is compared with the previous period, with the direction marked.',
        'A date picker sets the period for the whole page.',
        'Current projects appear as cards showing status (on track, delayed, final QC, scheduled), progress, the foreman and the due date.',
        'Monthly performance sets sales and quotes against their targets.',
      ])}
      <div class="cx-pair cx-pair--flip">
        <div class="cx-pair__text">${prose('Global search (Ctrl K) covers jobs, quotes, invoices, customers, contacts and products. A New button starts any record from any page.')}</div>
        <div class="cx-pair__visual">${mg(ctx, 'r2-search', 'Global search open over the dashboard, with results for one job number grouped as the job, its quote and its invoices', { cap: 'One search for every record, from any page.', sizes: half })}</div>
      </div>`)}

    ${sec('money', { label: 'Money', title: 'Money: the answer before the list', lead: 'The new Invoices page answers the finance team’s questions before they scroll.' },
      `${prose(
        'The original invoice list was a table of rows. Paid status was a checkbox, Sage was a “Post to Sage” button, and each row carried up to eight action icons.',
        'The only total sat at the bottom of the page, and nothing showed what was overdue.',
      )}
      ${compare(ctx, {
        before: [L('invoices'), 'The original invoice list: a paid checkbox, Post to Sage buttons and up to eight action icons on each row, with the only total at the bottom', 'A paid checkbox, Post to Sage buttons and up to eight icons per row.'],
        after: [R('invoices'), 'The round 2 Invoices page: four totals for the period, a line about invoices that failed or are waiting to sync, filter chips, and rows with a status word and a Sage sync state', 'Totals first, then a status word and sync state on every row.'],
        caption: 'From a grid of checkboxes and buttons to totals, statuses and sync state.',
      })}
      ${bullets([
        ['Four totals first:', 'billed, paid, outstanding and overdue for the chosen period.'],
        ['A status word on every row,', 'such as Paid, Unpaid or Overdue, with colour as support rather than the only signal.'],
        ['Sage sync as information, not a chore.', 'Each row shows whether it is synced, pending or in error. A line above the table says how many failed or are waiting, with a link to show only those.'],
        ['Filters as removable chips,', 'plus CSV, Excel and PDF export in the same place on every list.'],
      ])}
      <div class="cx-pair cx-pair--flip">
        <div class="cx-pair__text">${prose('Debtors follows the same pattern: total outstanding, overdue and unallocated receipts at the top, then ageing by customer. The redesign works within the existing accounting logic and Sage integration. What it changes is what people see first.')}</div>
        <div class="cx-pair__visual">${mg(ctx, 'r2-debtors', 'The round 2 Debtors page: totals for outstanding, overdue and unallocated receipts, then ageing by customer', { cap: 'Debtors leads with the same totals, then ageing by customer.', sizes: half })}</div>
      </div>`)}

    ${sec('screens', { label: 'Before & after', title: 'Seven more pages, before and after', lead: 'The same pages in the original product and in round 2. Client details in the originals are hidden.' },
      tabs('ba-tabs', 'Choose a page', [
        { id: 'customers', label: 'Customers', html: compare(ctx, {
          before: [L('customers'), 'The original customer list: three Description columns, separate first and last name columns, and edit and delete buttons on every row', 'Three Description columns and two buttons on every row.'],
          after: [R('customers'), 'The round 2 Customers page: account type and status as labels, a Sage link and primary contact per row, with Contacts and Warranties as tabs', 'Account type and status as labels; contacts and warranties as tabs.'] }) },
        { id: 'products', label: 'Products', html: compare(ctx, {
          before: [L('products'), 'The original product list: more columns than fit on screen, most of them codes, prices and checkboxes', 'More columns than fit on screen, most of them checkboxes.'],
          after: [R('products'), 'The round 2 Products page: variations, components, kits, price changes and Sage sync as tabs above one product list', 'Variations, components, kits and price changes as tabs on one page.'] }) },
        { id: 'jobs', label: 'Site jobs', html: compare(ctx, {
          before: [L('projects'), 'The original projects report: sixteen columns per job, with budget and actual cost and profit side by side', 'Sixteen columns per job.'],
          after: [R('site-jobs'), 'The round 2 Site jobs page: each job with its customer, area, foreman, dates and progress, with pending, closed and deleted jobs as tabs', 'Foreman, dates and progress; pending, closed and deleted are tabs.'] }) },
        { id: 'suppliers', label: 'Suppliers', html: compare(ctx, {
          before: [L('suppliers'), 'The original supplier list: name, contact person, phone numbers and email, with edit and delete buttons on every row', 'Contact details, with two buttons on every row.'],
          after: [R('suppliers'), 'The round 2 Suppliers page under Inventory: contact, terms, balance and status for each supplier', 'Terms, balance and status beside the contact, under Inventory.'] }) },
        { id: 'pos', label: 'Purchase orders', html: compare(ctx, {
          before: [L('purchase-orders'), 'The original purchase order list: totals, VAT and dates, a one-letter Sent column and five buttons per row', 'A one-letter Sent column and five buttons per row.'],
          after: [R('purchase-orders'), 'The round 2 Purchase Orders page: each order with its supplier, store, items, total and a status word: open, received, partial or cancelled', 'A status word on every order.'] }) },
        { id: 'receipts', label: 'Receipts', html: compare(ctx, {
          before: [L('receipts'), 'The original Sage receipts page: a search form with update buttons, then a list of receipts with totals and unallocated amounts', 'A search form first, then the list.'],
          after: [R('receipts'), 'The round 2 Customer Receipts page: totals for outstanding, overdue and unallocated receipts and statements sent, then the receipts list', 'The totals first, then the list.'] }) },
        { id: 'warranties', label: 'Warranties', html: compare(ctx, {
          before: [L('warranties'), 'The original warranty list: start, end and maintenance as plain text', 'Start, end and maintenance as plain text.'],
          after: [R('warranties'), 'The round 2 Warranties page: totals for active warranties and maintenance due, overdue and expired, then a maintenance status on every warranty', 'Totals for what is due, and a status on every warranty.'] }) },
      ], { cls: 'cx-tabs--compare' }))}

    ${sec('system', { label: 'Design system', title: 'A design system GEMIS adopted', lead: 'Every screen follows the same rules, and the developer builds from components rather than one-off screens.' },
      `${prose('Each module had been built at a different time and looked like it. My manager approved the system and GEMIS adopted it. It now underpins the product, Take-On and the ManaGEM marketing site.')}
      <ul class="cx-ds" role="list">
        ${[
          ['ds-table-invoices', 'An invoice table built from the system: a status word on every row and figures in a monospaced face', 'Tables: a status word on every row.'],
          ['ds-kpi-hover', 'A KPI card in its hover state, with the figure and its comparison with the previous period', 'KPI cards: the figure, then its comparison.'],
          ['ds-form-focus', 'Form fields, one of them showing the visible focus state', 'Form fields with a visible focus state.'],
          ['ds-card-sales', 'A sales summary card with a chart and its period controls', 'Cards hold a chart and its period controls.'],
        ].map(([k, alt, cap], i) => `<li data-reveal style="--i:${i}">${shot(ctx, `managem/${k}`, alt, { cap, frame: 'ds', sizes: '(min-width: 1100px) 300px, 46vw' })}</li>`).join('')}
      </ul>
      ${bullets([
        ['Foundations:', 'navy and slate with a sky-blue accent, four status colour pairs, Outfit for text and a monospaced face for figures and references, plus spacing, radius and elevation scales.'],
        ['Components:', 'KPI cards, tables with bulk actions, filter chips, tabs, drawers, form fields, pipelines, empty states, and Take-On’s stepper and upload area.'],
        ['States:', 'default, hover, focus, active, disabled, loading and empty, documented wherever they appear.'],
        ['Accessibility:', 'every text colour pair checked against the WCAG 4.5:1 contrast ratio.'],
      ])}
      ${textlink(url(ctx, DS), 'See the full design system')}`)}

    ${sec('takeon', { label: 'Take-On', title: 'Take-On: AI-assisted onboarding with a human check on every record', lead: 'AI extracts records from the files a client uploads, while people stay responsible for what goes into the system.' },
      `${prose(
        'Setting up a new client meant gathering their customers, products and stock in spreadsheets, then going back and forth until the data was clean.',
        'I designed Take-On, a guided flow for that work. The AI strategist shaped the AI requirements; I designed the flow and interface.',
      )}
      ${stepper(ctx, [
        { key: 'managem/to-04-upload', alt: 'Take-On upload step with one drop zone per document type', title: 'Upload', text: 'One drop zone per document type, so the system knows what each file should contain.' },
        { key: 'managem/to-05-extraction', alt: 'Take-On extraction step, processing each document in turn', title: 'Extract', text: 'AI reads the files and builds draft records.' },
        { key: 'managem/to-07-duplicate', alt: 'Take-On review step showing a possible duplicate with merge, keep both and discard', title: 'Review', text: 'A validation summary, then each record with its source and missing fields. Duplicates offer merge, keep both or discard.' },
        { key: 'managem/to-10-declaration', alt: 'Take-On final declaration that the client signs before anything goes live', title: 'Confirm', text: 'The GEMIS team checks the data and the client signs a final declaration before anything goes live.' },
      ], 'The four steps of Take-On')}
      ${pull('The AI never has the final say.')}
      ${prose('Each record shows where it came from, can be corrected before submission and passes a human check, so a mistake can always be traced. The prototype is complete and in development; processing in the prototype is simulated with sample data.')}
      <p class="cx-method">${SRC_TAKEON}.</p>`)}

    `)}

    ${axPart({ k: 'Part 3', title: ['Where it', 'stands.'], tone: 'paper' }, `

    ${sec('testing', { label: 'Testing', title: 'Usability testing with clients is the next step', lead: 'The team’s reviews show the prototype works, but not yet whether new users can find their way.' },
      `${prose('My manager and the developer reviewed each round, and our tester checked navigation, user flows and data synchronisation in the prototype.')}
      ${nextStep('Next step', 'Five moderated sessions with existing clients and people who have never used ManaGEM. Each person does the same five tasks:',
        ['Find a customer’s invoice', 'Find the overdue amount', 'Check a site job', 'Start a quote', 'Check stock'],
        'The sessions focus on the riskiest decision, the renamed pages, and on whether people find search without being told.')}`)}

    ${sec('outcome', { label: 'Outcome', title: 'Design approved; core development underway', lead: 'The design is approved and core development is underway. The Take-On prototype is complete.' },
      `${table(['Area', 'Outcome'], [
        ['Navigation', '12 expanding modules → 6 groups and 15 pages; setup moved to Settings'],
        ['Roles', '6 roles, each with its own navigation and permissions'],
        ['Records', 'One record per job and per customer, with tabs for related work'],
        ['Daily work', 'My tasks gathers everything waiting for action'],
        ['Money', 'Invoices and Debtors lead with totals, statuses and Sage sync state'],
        ['Design system', 'Approved and adopted by GEMIS for the product, Take-On and the marketing site'],
        ['Onboarding', 'Take-On prototype complete'],
        ['Delivery', 'Design approved; core development underway'],
      ], { label: 'Outcome by area', cls: 'cx-table-wrap--compact' })}
      ${prose('After release, I will track time to find records, overdue follow-ups in My tasks, onboarding time and corrections needed during Take-On, each against the current product.')}`)}


    ${sec('learned', { label: 'Reflection', title: 'What I learned' },
      `${lessons([
        ['The safe version teaches you what the right version is.', 'Round 1 made everything visible but left the old structure in place. Putting it in front of my manager, and auditing it myself, showed that visibility wasn’t the problem; the structure was.'],
        ['In an ERP, the record matters more than the menu.', 'Once each job had one record holding its quote, inspections, invoices and warranty, most of the old pages no longer needed a place in the sidebar.'],
        ['Renaming has a cost.', 'Clearer names help new users, but existing clients pay for them. I would test the new names with existing clients earlier, before the structure was settled.'],
      ])}`)}
    `)}

    ${axClose(ctx, next, [proto, contact])}
  </article>`;
  },
};
