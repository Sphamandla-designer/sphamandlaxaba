// Project summaries — the single source for the homepage cards, case-study
// headers and "next case study" links.

export const projects = [
  {
    slug: 'managem',
    name: 'ManaGEM ERP',
    category: 'Enterprise software · ERP · Product redesign',
    status: { label: 'Design approved · In development', kind: 'progress' },
    title: 'Reimagining the experience behind everyday business operations.',
    summary: 'ERP redesign: 12 modules reorganised into six groups that follow the job, six role-based views and a design system GEMIS adopted.',
    role: 'Product Designer (UX/UI)',
    ogImage: 'assets/images/managem/r2-dashboard-1600.webp',
    platform: 'Web application',
    cover: { key: 'mockups/managem', alt: 'ManaGEM dashboard shown on a laptop' },
    pageTitle: 'ManaGEM ERP redesign: Product Design case study | Sphamandla Xaba',
    description: 'ManaGEM is the ERP about 30 businesses use to run every job, from the first enquiry to the final payment. I redesigned its 12 modules into six groups that follow the job, gave each role its own view, and designed AI-assisted onboarding.',
  },
  {
    slug: 'wastemart',
    name: 'WasteMart',
    category: 'Mobile · UX/UI · Interaction design',
    status: { label: 'Interactive prototype · In development', kind: 'progress' },
    title: 'Connecting the driver’s workday, from vehicle allocation to job completion.',
    summary: 'A mobile workflow that brings job execution, vehicle activity and record keeping into one structured day for waste-collection drivers.',
    role: 'Product Designer',
    platform: 'Android mobile app',
    cover: { key: 'mockups/wastemart', alt: 'WasteMart driver app shown on a phone' },
    pageTitle: 'WasteMart Driver — Mobile Product Design Case Study | Sphamandla Xaba',
    description: 'Case study: designing the WasteMart Driver Android app — vehicle allocation, a staged job lifecycle, manifests, disposal and fuel records, and visible sync states.',
  },
  {
    slug: 'gemis',
    name: 'GEMIS Website',
    category: 'Brand & Digital Experience Design',
    status: { label: 'Live website', kind: 'live' },
    title: 'Building a digital identity for GEMIS.',
    summary: 'Led the UX, brand identity and website design for GEMIS, from discovery to implementation support.',
    role: 'UI/UX Designer and design lead',
    platform: 'Responsive website',
    cover: { key: 'gemis/live-home', alt: 'The GEMIS website home page' },
    pageTitle: 'GEMIS Brand & Digital Experience Design — Case Study | Sphamandla Xaba',
    description: 'How Sphamandla Xaba led the UX strategy, brand identity, design system and website design for GEM Information Systems, a South African software company, from discovery to implementation support.',
  },
  {
    slug: 'finos',
    name: 'FINOS',
    category: 'Self-initiated concept · AI UX · Personal finance',
    status: { label: 'Concept · interactive prototype', kind: 'concept' },
    title: 'A money app that shows its working.',
    summary: 'A self-initiated concept for a personal financial operating system that explains its reasoning, states its confidence and never acts without approval.',
    role: 'Product designer (self-initiated)',
    platform: 'Responsive web app',
    cover: { key: 'finos/command', alt: 'The FINOS Command Center' },
    pageTitle: 'FINOS — AI UX Concept for Personal Finance | Sphamandla Xaba',
    description: 'A self-initiated concept by Sphamandla Xaba: a personal financial operating system designed around trust — visible reasoning, stated confidence, named data gaps and risk-tiered agent approvals.',
  },
];

export const moreWork = [
  {
    name: 'GEMIS Studio website',
    note: 'Design and front-end build for the GEMIS design practice.',
    href: 'https://sphamandla-designer.github.io/gemis-site/studio/',
    image: { key: 'mockups/gemis-studio', alt: 'GEMIS Studio website services page' },
  },
  {
    name: 'FINOS',
    note: 'Self-initiated concept for a personal financial operating system.',
    href: 'prototypes/finos.html',
    image: { key: 'mockups/finos', alt: 'FINOS dashboard concept shown on a laptop' },
  },
];
