# ManaGEM case study

Dec 13, 2026 · @Sphamandla

Final copy for the portfolio page, written from scratch against the round 2 prototype. Italic lines are image notes, with the file to use. \[Square brackets\] mark the few figures that only testing can supply.

## Hero

**ManaGEM · ERP redesign · GEMIS**

### Rebuilding a decade-old ERP around the way contractors actually work

ManaGEM is the enterprise resource planning (ERP) system about 30 businesses use to run every job, from the first enquiry to the final payment. Its navigation had grown to 12 modules, each opening into long lists of pages. I redesigned it in two rounds into six groups that follow the job, gave each role a view of only the work it does, and designed an AI-assisted onboarding flow for new clients.

| Role                     | Team                                                 | Platform         | Status                           |
|--------------------------|------------------------------------------------------|------------------|----------------------------------|
| Product Designer (UX/UI) | Manager, full-stack developer, AI strategist, tester | Web app, desktop | Design approved · in development |

**At a glance**

- 12 expanding modules → 6 groups and 15 pages, with every older page mapped to a new home

- 6 roles, each with its own navigation and permissions

- One record per job, holding its quote, inspections, schedule, costs, invoices and warranty

- A design system GEMIS adopted beyond this product

- My tasks: one list of everything waiting for someone to act

\[Button: Try the prototype\] \[Button: Design system\]

*Image: round 2 dashboard (shots/v2-Dashboard.png). Caption: "Prototype with demo data."*

## Context

ManaGEM began around 2015 as a purchased template and grew one module at a time. Today contractors use it for the whole life of a job:

**Enquiry → Quote → Site job or factory build → Stock → Invoice → Payment**

Invoices sync with Sage, the clients' accounting software. This was a redesign of a live product, so I designed within the existing accounting logic and Sage integration.

*Diagram: the six-stage chain, with customers, products and staff as the shared records underneath.*

## The problem: a product only long-time users could find their way around

Every module had grown its own menu. The sidebar showed 12 modules, and opening one revealed up to 13 more pages. Open, closed and deleted records often sat on separate pages. Setup screens such as master data and quote templates sat alongside daily work.

Two groups of users felt this differently:

- **Existing clients** knew the menus by heart. Any change risked making them relearn the product.

- **New clients** had to open menus one by one to discover what existed, and no screen told them what needed their attention.

The interface also had no consistent identity. Tables carried up to eight action icons per row, and important states, such as whether an invoice reached Sage, were buttons rather than information.

*Images: original Sales menu expanded (nav-original-sales.webp) and original invoice list (legacy-invoices-1600.webp).*

**Goals**

1.  New users can find any record without opening menus to explore.

2.  Existing clients can still reach everything they use today.

3.  Each person sees what needs their action, without hunting for it.

4.  Onboarding a new client no longer depends on spreadsheets and back-and-forth emails.

## My role

I was the product designer on a team of five. I owned the research, information architecture, workflows, interface, design system and prototypes.

| Role                         | Responsible for                                                              |
|------------------------------|------------------------------------------------------------------------------|
| Me, Product Designer (UX/UI) | Research, navigation, workflows, roles, interface, design system, prototypes |
| GEMIS manager                | Scope, priorities and timeline; reviewed each round and approved the design  |
| Full-stack developer         | Feasibility, dependencies and the frontend build                             |
| AI strategist                | AI requirements and the onboarding workflow for Take-On                      |
| Tester                       | Checked navigation, user flows and data synchronisation in the prototype     |

I reviewed each workflow with the developer before finalising it. Early on, the team planned to build the new interface in Power BI. Once I set out what the design needed, such as drawers, a collapsible sidebar, live filters and multi-step forms, the team chose a custom frontend instead.

## Research

I spoke to six existing clients by phone. With the manager and developer, I also reviewed past client complaints and audited the current product. Three findings shaped the work:

| What I found                                              | What it changed                                     |
|-----------------------------------------------------------|-----------------------------------------------------|
| Important updates were easy to miss                       | My tasks: one list of everything waiting for action |
| Answering everyday questions meant visiting several pages | Totals at the top of lists, and one record per job  |
| The menus only made sense once you knew the product       | Navigation rebuilt around the job                   |

Clients also asked for clearer invoices and visible feedback when something saves or fails. These calls were short conversations rather than usability tests, which is why I tested the redesign with users before release.

## Navigation: two rounds to get it right

### Where it started

The original sidebar listed 12 modules. Four of them alone held more than 45 pages: Sales 13, Projects Module 12, Stock Control 12 or more, and Products & Pricing 9. Several pages opened yet another level. To find anything, you had to know which module it lived in.

### Round 1: make everything visible

The lowest-risk change was to stop hiding things. I kept every page name and placed the pages under five labelled headings: Core, Customers, Sales, Operations and Admin. All 24 destinations were visible at once, nothing needed expanding, and existing clients would find every familiar name. I added a current-page marker, breadcrumbs and global search.

My manager approved the direction, but their feedback and my own audit of round 1 found the same weakness. The headings were new, but the structure underneath was still the old one. Invoices and inspection reports sat under Sales, Master Data appeared twice, and daily work sat next to setup screens. A new user still had to learn the product's history to use it.

*Image: round 1 sidebar (mg-sidebar.webp).*

### Round 2: organise around the job

For round 2, I grouped pages by the stage of work they serve, so the sidebar reads in the same order as a job:

| Group    | Pages                                            | Who uses it most     |
|----------|--------------------------------------------------|----------------------|
| Home     | Dashboard, My tasks                              | Everyone             |
| Sell     | Enquiries, Quotes, Customers                     | Sales                |
| Deliver  | Site jobs, Factory builds, Schedule, Inspections | Operations, factory  |
| Stock    | Products, Inventory                              | Factory, operations  |
| Money    | Invoices, Debtors                                | Finance              |
| Insights | Reports, Targets                                 | Owner, sales manager |

Three changes made the sidebar shorter without removing anything:

1.  **Setup moved out of daily work.** Quote templates, master data, users and roles, team, company and integrations now live in a Settings menu.

2.  **Separate lists became views.** Closed enquiries became a filter, and pending, closed and deleted jobs became views of Site jobs.

3.  **Records hold their own detail.** Each customer has tabs for jobs, quotes, invoices, contacts and warranties. Each job has one record with tabs for its quote, inspections, schedule, costs, invoices, warranty, documents and activity.

The result is 15 destinations instead of 24, and none of the original features lost. I mapped 48 pages from the earlier structure to their new homes, and the prototype redirects each one.

**The trade-off.** Some names changed: Projects Module became Site jobs, Stock Control became Inventory, and Debtors Management became Debtors. The new names describe the work, but existing clients have to learn them. That is the riskiest decision in the redesign, so the prototype test checks it directly with existing clients.

*Image: original, round 1 and round 2 sidebars side by side (legacy-nav.webp, mg-sidebar.webp, round 2 screenshot). Caption: "Same features, three structures: by module, by heading, by job."*

## Roles: everyone sees the work they do

A sales rep, a foreman and a bookkeeper use ManaGEM for completely different jobs, but the original menus were organised by module, not by who does the work. I defined six roles, each with its own navigation and permissions:

| Role          | Works in                                                               |
|---------------|------------------------------------------------------------------------|
| Owner         | Everything, including settings and users                               |
| Sales manager | Enquiries, quotes, customers and targets; delivery and money read-only |
| Sales rep     | Enquiries, quotes and customers; no cost, margin, invoices or debtors  |
| Operations    | Site jobs, the schedule, inspections and stock on site                 |
| Finance       | Invoices, debtors, the Sage sync and prices                            |
| Factory       | Factory builds, inventory and the products they make                   |

Each module has separate view, create, edit and approve permissions per role. This keeps each sidebar short and keeps sensitive figures, such as margins, with the people who need them. Roles come from job titles, so a new user starts with the right view. An owner can use View as to see the product through any role's eyes.

If someone reaches a page their role doesn't include, the page says so plainly and points back to the dashboard, instead of failing silently.

*Image: the sidebar as Owner and as Sales rep, side by side.*

## My tasks: nothing slips through

Clients told me important updates were easy to miss. Rather than adding more alerts, I designed My tasks: one list of everything that needs someone to act, gathered from across the product.

It groups items by reason: enquiries with no follow-up in 7 days, expiring quotes, draft inspections, work awaiting sign-off, jobs ready to invoice, overdue invoices and Sage sync errors. Each row names the record, the customer or job, why it is listed and when it became due. The sidebar shows the total as a badge, so the list is visible from every page.

*Image: My tasks (shots/v2-My tasks.png).*

## Dashboard: what is happening, and is it on track

The original dashboard already showed enquiries, quotes, sales and opportunities, with little context around them. I added what a manager needs to judge them:

- Each figure is compared with the previous period, with the direction marked.

- A date picker sets the period for the whole page.

- Current projects appear as cards showing status (on track, delayed, final QC, scheduled), progress, the foreman and the due date.

- Monthly performance sets sales and quotes against their targets.

Global search (Ctrl K) covers jobs, quotes, invoices, customers, contacts and products. A New button starts any record from any page.

*Images: original dashboard (legacy-dashboard-1600.webp) and round 2 dashboard. Caption: "Same figures, now with comparison, targets and job status."*

## Money: the answer before the list

The original invoice list was a table of rows. Paid status was a checkbox, Sage was a "Post to Sage" button, and each row carried up to eight action icons. The only total sat at the bottom of the page, and nothing showed what was overdue.

The new Invoices page answers the finance team's questions before they scroll:

- **Four totals first:** billed, paid, outstanding and overdue for the chosen period.

- **A status word on every row,** such as Paid, Unpaid or Overdue, with colour as support rather than the only signal.

- **Sage sync as information, not a chore.** Each row shows whether it is synced, pending or in error. A line above the table says how many invoices failed or are waiting, with a link to show only those.

- **Filters as removable chips,** plus CSV, Excel and PDF export in the same place on every list.

Debtors follows the same pattern: total outstanding, overdue and unallocated receipts at the top, then ageing by customer.

The redesign works within the existing accounting logic and Sage integration. What it changes is what people see first.

*Images: original invoice list (legacy-invoices-1600.webp) and round 2 Invoices (shots/v2-Invoices.png). Caption: "From a grid of checkboxes and buttons to totals, statuses and sync state."*

## A design system GEMIS adopted

Each module had been built at a different time and looked like it. I built a design system so that every screen in the redesign follows the same rules, and so the developer builds from components rather than one-off screens.

- **Foundations:** navy and slate with a sky-blue accent, four status colour pairs, Outfit for text and a monospaced face for figures and references, plus spacing, radius and elevation scales.

- **Components:** \[N\] components, including KPI cards, tables with bulk actions, filter chips, tabs, drawers, form fields, pipelines, empty states, and Take-On's stepper and upload area.

- **States:** default, hover, focus, active, disabled, loading and empty, documented wherever they appear.

- **Accessibility:** every text colour pair checked against the WCAG 4.5:1 contrast ratio. \[After the fix: "X pairs failed, including the primary button; I fixed them and added visible focus styles."\]

My manager approved the system and GEMIS adopted it. It now underpins the product, Take-On and the ManaGEM marketing site.

*Image: component sheet. Link: See the full design system.*

## Take-On: AI-assisted onboarding with a human check on every record

Setting up a new client meant gathering their customers, products and stock in spreadsheets, then going back and forth until the data was clean. \[Add the cost: time per client or rounds of corrections.\]

I designed Take-On, a guided flow in which AI extracts records from the files a client uploads, while people stay responsible for what goes into the system. The AI strategist shaped the AI requirements; I designed the flow and interface.

1.  **Upload:** one drop zone per document type, so the system knows what each file should contain.

2.  **Extract:** AI reads the files and builds draft records.

3.  **Review:** a validation summary first, then each record with its source and any missing fields. Duplicates offer three choices: merge, keep both or discard.

4.  **Confirm:** the GEMIS team checks the data and the client signs a final declaration before anything goes live.

The principle behind every screen is that the AI never has the final say. Each record shows where it came from, can be corrected before submission and passes a human check, so a mistake can always be traced.

The prototype is complete and in development. Processing in the prototype is simulated with sample data.

*Images: upload, review and duplicate steps. Link: Take-On prototype.*

## Testing the redesign

My manager and the developer reviewed each round, and our tester checked navigation, user flows and data synchronisation in the prototype. That shows the prototype works, but not yet whether new users can find their way.

The next step is five moderated sessions with existing clients and people who have never used ManaGEM. Each person does the same five tasks: find a customer's invoice, find the overdue amount, check a site job, start a quote and check stock. The sessions focus on the riskiest decision, the renamed pages, and on whether people find search without being told.

## Outcome

| Area          | Outcome                                                                       |
|---------------|-------------------------------------------------------------------------------|
| Navigation    | 12 expanding modules → 6 groups and 15 pages; setup moved to Settings         |
| Roles         | 6 roles, each with its own navigation and permissions                         |
| Records       | One record per job and per customer, with tabs for related work               |
| Daily work    | My tasks gathers everything waiting for action                                |
| Money         | Invoices and Debtors lead with totals, statuses and Sage sync state           |
| Design system | Approved and adopted by GEMIS for the product, Take-On and the marketing site |
| Onboarding    | Take-On prototype complete                                                    |
| Delivery      | Design approved; core development underway                                    |

## Status

The design is approved and core development is underway. The Take-On prototype is complete. After release, I will track time to find records, overdue follow-ups in My tasks, onboarding time and corrections needed during Take-On, each against the current product.

## What I learned

- **The safe version teaches you what the right version is.** Round 1 made everything visible but left the old structure in place. Putting it in front of my manager, and auditing it myself, showed that visibility wasn't the problem; the structure was.

- **In an ERP, the record matters more than the menu.** Once each job had one record holding its quote, inspections, invoices and warranty, most of the old pages no longer needed a place in the sidebar.

- **Renaming has a cost.** Clearer names help new users, but existing clients pay for them. I would test the new names with existing clients earlier, before the structure was settled.

\[Next case study: WasteMart →\]
