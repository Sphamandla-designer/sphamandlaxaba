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
      'Led the UX/UI redesign of ManaGEM, an established ERP used daily by business clients: regrouped the navigation into task-based groups, designed a data-first dashboard and clearer invoice views. The design was approved by management and is in development.',
      'Designed Take-On, an AI-assisted client onboarding flow that replaces manual Excel data collection with upload, data extraction, review and approval steps, keeping users in control of every extracted record.',
      'Created the ManaGEM design system (tokens, components and states), formally adopted by GEMIS and applied across the product, the onboarding flow and the landing page.',
      'Led brand identity, UX strategy, information architecture and website design for gemis.co.za, and built an HTML/CSS reference for the development team.',
      'Designed WasteMart, a mobile driver app for waste collection covering jobs, evidence capture, customer sign-off and end-of-day review, built for offline use in the field.',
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
