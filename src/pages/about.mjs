// About: the full profile. Every fact comes from the supplied CV
// (assets/docs/Sphamandla-Xaba-*-CV.pdf) or from the case studies on this
// site; percentages without evidence on the site are left out, as elsewhere.
// Styles: src/styles/15-about.css, scoped to .page-about.

import { esc, url, img, site, button, cvButton, icon } from '../shared.mjs';
import { experience, education, learning, tools } from '../content/experience.mjs';
import { toolLogos } from '../content/tool-logos.mjs';
import { closingCta } from './partials.mjs';

const pad = (n) => String(n).padStart(2, '0');

const FACTS = [
  ['Now', 'UI/UX Designer, Gem Information Systems (GEMIS)'],
  ['Based in', site.location],
  ['Experience', 'Three years in product, UI and UX design'],
  ['Works on', 'Enterprise SaaS, ERP workflows, mobile apps and websites'],
  ['Open to', 'Product design roles and collaborations'],
];

const NUMBERS = [
  ['3', 'Years designing products'],
  ['10+', 'Digital projects'],
  ['01', 'Design system formally adopted by GEMIS'],
  ['1,500+', 'Field surveys and interviews'],
  ['22+', 'Johannesburg communities visited'],
];

const WORK = [
  { slug: 'managem', name: 'ManaGEM', kind: 'ERP', key: 'mockups/managem', alt: 'ManaGEM dashboard on a laptop', text: 'Redesign of an established ERP: navigation regrouped around the job, a data-first dashboard, clearer invoices, the AI-assisted Take-On onboarding flow and a design system GEMIS adopted.' },
  { slug: 'wastemart', name: 'WasteMart', kind: 'App', key: 'mockups/wastemart', alt: 'WasteMart driver app on a phone', text: 'A driver’s working day in one mobile app: jobs, evidence capture, customer sign-off and end-of-day review, built for offline use in the field.' },
  { slug: 'gemis', name: 'GEMIS', kind: 'Web', key: 'gemis/live-home', pos: '0 0', alt: 'The GEMIS website home page', text: 'Brand identity, UX strategy, information architecture and the corporate website for gemis.co.za, with an HTML/CSS reference for the developers.' },
];

const SKILLS = [
  ['Research', ['UX research', 'User interviews', 'Surveys', 'Usability testing', 'Heatmap analysis', 'Field research']],
  ['Structure', ['Information architecture', 'User flows', 'Wireframing', 'Interaction design', 'Workflow design']],
  ['Interface', ['UI design', 'Design systems', 'Component libraries', 'Design tokens', 'Responsive web design', 'Mobile app design', 'Dashboards']],
  ['Delivery', ['Prototyping', 'Developer handoff', 'Design QA', 'Accessibility (WCAG 2.1 AA)', 'Stakeholder management', 'AI-assisted design']],
];

const BELIEFS = [
  ['Understand first', 'The problem decides the design. I start with the people doing the work and the business that depends on it.'],
  ['Keep it simple', 'Complexity belongs in the system, not in the user’s head. Group things the way the job is done.'],
  ['Build trust', 'Show what happened and make it easy to correct, especially when software, or AI, does part of the work.'],
  ['Design for the build', 'Patterns a team can ship, documented once and reused, then checked against what was built.'],
];

const logo = (t) => t.d
  ? `<li style="--brand:#${t.hex}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${t.d}"/></svg><span>${esc(t.name)}</span></li>`
  : `<li class="ab-logo--word"><span>${esc(t.name)}</span></li>`;

const role = (ctx, e, i) => `
  <article class="ab-role" aria-labelledby="role-${i}">
    <p class="ab-role__d">${esc(e.dates)}${e.current ? '<i>Current</i>' : ''}</p>
    <div class="ab-role__head">
      <h3 id="role-${i}">${esc(e.role)}</h3>
      <p>${esc(e.org)}${e.project ? ` · ${esc(e.project)}` : ''}</p>
    </div>
    <div class="ab-role__body">
      <ul role="list">${e.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
      ${e.work.length ? `<p class="ab-role__links"><span>Case studies</span>${e.work.map((w) => `<a href="${url(ctx, w.href)}">${esc(w.label)}${icon.external}</a>`).join('')}</p>` : ''}
    </div>
  </article>`;

export default {
  path: 'about/index.html',
  page: 'About',
  navKey: 'about',
  title: 'About — Sphamandla Xaba, Product Designer',
  description: 'The full profile of Sphamandla Xaba, a Johannesburg product designer: enterprise SaaS, ERP, mobile and web design at GEMIS and AX-Channels Studio, field research for ETH Zürich and Wits, skills, tools, education and certificates.',
  bodyClass: 'page-about',
  render: (ctx) => `
  <section class="ab-hero" aria-labelledby="about-h">
    <div class="wrap ab-hero__grid">
      <div class="ab-hero__text">
        <p class="dot">(About)</p>
        <h1 class="hero__title" id="about-h">Designing with clarity, structure and purpose.</h1>
        <p class="ab-hero__lead">I’m Sphamandla Xaba, a product designer in Johannesburg. I design enterprise software, ERP workflows, mobile apps and websites, from discovery and user research through prototyping and developer handoff.</p>
        <div class="btn-row">${cvButton(ctx, 'primary')}${button(ctx, { label: 'Contact', href: 'contact/', variant: 'subtle' })}</div>
        <p class="ab-cvs">CV for: ${site.cvs.map((c) => `<a href="${url(ctx, c.file)}" download>${c.label}</a>`).join('<span aria-hidden="true"> · </span>')}</p>
        <dl class="ab-facts">${FACTS.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
      </div>
      <figure class="ab-hero__photo">
        ${img(ctx, 'about/sphamandla-xaba', 'Sphamandla Xaba, in a straw hat and a checked shirt, looking up to the left', { sizes: '(min-width: 900px) 40vw, 100vw', eager: true })}
        <figcaption><span>${esc(site.name)}</span><span>Product Designer · UI/UX</span></figcaption>
      </figure>
    </div>
  </section>

  <section class="section ab-story" aria-labelledby="story-h">
    <div class="wrap ab-split">
      <header>
        <p class="dot">(Profile)</p>
        <h2 class="shead__title" id="story-h">Complex work, made easier to learn.</h2>
      </header>
      <div class="ab-prose">
        <p class="ab-prose__lead">I make complex business workflows easier to learn. Most of what I design sits where the stakes are practical: an invoice that has to be right, a driver who has to finish a job in the field, a new client moving their records out of spreadsheets. My job is to find the shape of that work and give it an interface people can trust.</p>
        <p>I came to design from environmental science and geography at the University of the Witwatersrand. In 2025 I worked as a research enumerator on an ETH Zürich and Wits study of air pollution exposure, conducting more than 1,500 household surveys and interviews across 22+ Johannesburg communities, often across language barriers. That fieldwork grounds my UX research: listen carefully, check what you hear, and record it accurately.</p>
        <p>I started in 2023 at AX-Channels Studio, designing WordPress websites, landing pages and business platforms for clients, running UX audits and taking projects from brief to launch. Since 2025 I’ve been a UI/UX Designer at Gem Information Systems (GEMIS). There I led the redesign of the ManaGEM ERP, designed Take-On, an AI-assisted onboarding flow, created the design system the company formally adopted, designed the WasteMart driver app and led the brand and website for gemis.co.za.</p>
        <p>I build design systems that teams adopt, and I stay with developers, testers and the business through reviews and QA until the build matches the design.</p>
      </div>
    </div>
  </section>

  <section class="ab-numbers" aria-label="In numbers">
    <div class="wrap">
      <ul class="ab-numbers__list" role="list">${NUMBERS.map(([n, l]) => `<li><b>${esc(n)}</b><span>${esc(l)}</span></li>`).join('')}</ul>
    </div>
  </section>

  <section class="section" aria-labelledby="exp-h">
    <div class="wrap">
      <header class="ab-head">
        <p class="dot">(Experience)</p>
        <h2 class="shead__title" id="exp-h">Where I’ve worked.</h2>
      </header>
      <div class="ab-roles">${experience.map((e, i) => role(ctx, e, i)).join('')}</div>
    </div>
  </section>

  <section class="section" aria-labelledby="work-h">
    <div class="wrap">
      <header class="ab-head ab-head--row">
        <div><p class="dot">(Selected work)</p><h2 class="shead__title" id="work-h">Three products, end to end.</h2></div>
        ${button(ctx, { label: 'All work', href: 'index.html#work', variant: 'subtle' })}
      </header>
      <ul class="ab-work" role="list">
        ${WORK.map((w) => `
        <li><a href="${url(ctx, `work/${w.slug}/`)}">
          <span class="ab-work__img"${w.pos ? ` style="--pos:${w.pos}"` : ''}>${img(ctx, w.key, w.alt, { sizes: '(min-width: 900px) 32vw, 100vw' })}</span>
          <span class="ab-work__row"><b>${w.name}</b><em>UI/UX · ${w.kind}</em></span>
          <span class="ab-work__p">${w.text}</span>
          <span class="ab-work__go">View case study${icon.external}</span>
        </a></li>`).join('')}
      </ul>
    </div>
  </section>

  <section class="section" aria-labelledby="believe-h">
    <div class="wrap">
      <div class="ab-panel">
        <header class="ab-head">
          <p class="dot">(How I work)</p>
          <h2 class="shead__title" id="believe-h">What I believe.</h2>
        </header>
        <ol class="ab-beliefs" role="list">${BELIEFS.map(([t, p], i) => `<li><span>${pad(i + 1)}</span><h3>${t}</h3><p>${p}</p></li>`).join('')}</ol>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="skills-h">
    <div class="wrap">
      <header class="ab-head">
        <p class="dot">(Skills)</p>
        <h2 class="shead__title" id="skills-h">What I bring to a team.</h2>
      </header>
      <div class="ab-skills">${SKILLS.map(([k, v]) => `<div><h3>${k}</h3><ul role="list">${v.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>`).join('')}</div>
    </div>
  </section>

  <section class="section" aria-labelledby="tools-h">
    <div class="wrap">
      <header class="ab-head">
        <p class="dot">(Tools)</p>
        <h2 class="shead__title" id="tools-h">What I design and ship with.</h2>
      </header>
      <ul class="ab-logos" role="list">${toolLogos.map(logo).join('')}</ul>
      <dl class="ab-toolrows">${Object.entries(tools).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v.map(esc).join(' · ')}</dd></div>`).join('')}</dl>
    </div>
  </section>

  <section class="section" aria-labelledby="edu-h">
    <div class="wrap ab-split">
      <header>
        <p class="dot">(Education)</p>
        <h2 class="shead__title" id="edu-h">Education and learning.</h2>
      </header>
      <div>
        <div class="ab-degree">
          <p class="ab-degree__k">Degree</p>
          <p class="ab-degree__t">${esc(education.qualification)}</p>
          <p class="ab-degree__s">${esc(education.school)}</p>
        </div>
        <div class="ab-certs">
          <p class="ab-degree__k">Certificates &amp; courses</p>
          <ul role="list">${learning.map((c) => `<li>${esc(c.name)}<span>${esc(c.by)}</span></li>`).join('')}</ul>
        </div>
      </div>
    </div>
  </section>
  ${closingCta(ctx)}`,
};
