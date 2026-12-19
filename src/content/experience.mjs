// Employment history, taken from the supplied CV. Responsibilities are the
// CV's own wording, minus percentage claims that have no supporting evidence
// on the site yet (see CONTENT-NEEDED.md).

export const experience = [
  {
    org: 'Gem Information Systems (GEMIS)',
    role: 'UI/UX Designer',
    dates: '2025 — Present',
    current: true,
    points: [
      'Created the ManaGEM design system, formally adopted by GEMIS for the product, the Take-On onboarding flow and the ManaGEM marketing site. Its shared foundations, reusable components and documented states give design and development one reference to build from.',
      'Led the UX/UI redesign of ManaGEM, a complex ERP used daily by business clients. I regrouped 12 modules into six task-based groups and remapped 48 pages with no features removed. I also designed one record per job, a My tasks list and totals-first invoices with a clear status and Sage sync state. The design was approved by management and is in development.',
      'Designed Take-On, an AI-assisted client onboarding flow that replaces manual Excel data collection with upload, extraction, review and approval steps. Every record shows its source and missing fields, and duplicates offer merge, keep both or discard.',
      'Led brand identity, UX strategy, information architecture and website design for gemis.co.za, and built an HTML/CSS reference for the development team.',
      'Designed and prototyped WasteMart Driver, an Android app for waste-collection drivers. It has a five-stage job flow with structured check-in, manifest save, check-out and abort, clearer confirmations and per-record sync states. Its layouts plan for one-handed use, glare, a moving vehicle and patchy signal.',
      'Run user interviews, surveys, heatmap analysis and usability testing to find friction points.',
      'Work with the business manager, full-stack developer and testers through design reviews, implementation QA and testing.',
    ],
    work: [
      { label: 'ManaGEM ERP', href: 'work/managem/' },
      { label: 'WasteMart', href: 'work/wastemart/' },
      { label: 'GEMIS Corporate Website', href: 'work/gemis/' },
    ],
  },
  {
    org: 'ETH Zürich & University of the Witwatersrand',
    short: 'ETH Zürich · Wits',
    role: 'Research Enumerator',
    dates: '2025',
    project: 'Air Pollution Exposure Survey',
    current: false,
    points: [
      'Conducted 1,500+ household surveys and interviews across 22+ Johannesburg communities for an international study on urban air quality policy in the Global South.',
      'Collected and verified quantitative and qualitative data, keeping it accurate and complete in field conditions.',
      'Interviewed participants from diverse communities across language barriers and documented public perceptions of environmental issues.',
      'Contributed to field reporting, team debriefs and improvements to the survey process.',
    ],
    work: [],
  },
  {
    org: 'AX-Channels Studio',
    role: 'UI/UX Designer & WordPress Designer',
    dates: '2023 — 2025',
    current: false,
    points: [
      'Led 4+ end-to-end website projects in WordPress, turning client requirements into responsive, user-centred websites, landing pages and business platforms.',
      'Ran UX audits to find usability issues, and applied information architecture, wireframing and visual design to improve user journeys and content clarity.',
      'Managed client communication, requirements gathering, feedback rounds and delivery from brief to launch.',
      'Structured pages for SEO and conversion, with clear calls to action, and created brand-aligned graphic and marketing assets.',
    ],
    work: [],
  },
];

export const education = {
  school: 'University of the Witwatersrand',
  qualification: 'Bachelor’s Degree — Environmental Science and Geography',
};

export const learning = [
  { name: 'UX Design & Project Management', by: 'Great Learning' },
  { name: 'GenAI Fundamentals for UX Designers & Researchers', by: 'Udemy' },
  { name: 'Design Psychology: Master the Art & Science of UX Design', by: 'LinkedIn Learning' },
  { name: 'Design, Industrial & Product Design', by: 'FutureLearn' },
];

// Tools listed on the CV, trimmed to the ones that describe day-to-day work.
export const tools = {
  'Design & prototyping': ['Figma', 'FigJam', 'Figma Make', 'Framer'],
  'Research & analytics': ['Maze', 'Hotjar', 'Microsoft Clarity'],
  'AI tools': ['Claude', 'ChatGPT', 'Gemini', 'Lovable', 'Google Stitch', 'UX Pilot'],
  'Build & handoff': ['WordPress', 'Elementor', 'HTML & CSS (basic)', 'GitHub'],
  'Team & delivery': ['Jira', 'Notion', 'Slack', 'Miro'],
};
