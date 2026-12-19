// WasteMart Driver — case study (work/wastemart/).
//
// Built on the ManaGEM layout: the AX layer (13-case-ax.css) and the .mgc pieces
// (14-case-managem.css), plus WasteMart-only parts in 16-case-wastemart.css (.wmc).
// Rules this page follows:
//  - Screens and the hero film are the interactive prototype (prototypes/wastemart.html)
//    with sample data. The film is recorded by tools/click-through/record.js.
//  - There was no direct access to drivers. Driver behaviour, glare, gloves and
//    vehicle movement are design assumptions, never written as findings.
//  - Measures are proposed, not results.
// Order: hero, challenge, workflow, environment, five decisions, the experience,
// traceability, design system, measuring success, closing line, next case study.

import { esc, url, status, todo } from '../layout.mjs';
import { shot, prose, action } from './cs.mjs';
import { axHero, axChapters, axClose } from './cs-ax.mjs';

const PROTO = 'prototypes/wastemart.html';
const SAMPLE = 'Prototype · sample data';

/** A section on the dark ground or a paper panel (the ManaGEM block). */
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

/** One prototype screen in a phone frame. Opens in the viewer. */
const phone = (ctx, key, alt, cap = '') => shot(ctx, `wastemart/${key}`, alt, { cap, frame: 'phone', sizes: '(min-width: 900px) 240px, 44vw' });

/** Phones on the dark mat. */
const phones = (ctx, items, cls = '') => `
  <div class="mgc-mat wmc-phones${cls ? ` ${cls}` : ''}">${items.map((a) => phone(ctx, ...a)).join('')}</div>`;

const chips = (items) => `<ul class="mgc-chips" role="list">${items.map((c) => `<li>${c}</li>`).join('')}</ul>`;

/** A decision: visual and text, alternating sides (the ManaGEM decision). */
const decision = (id, i, { label, title, text, chips: c, visual }) => `
  <article class="mgc-dec${i % 2 ? ' mgc-dec--flip' : ''}" id="${id}" aria-labelledby="${id}-h">
    <div class="mgc-dec__visual" data-reveal>${visual}</div>
    <div class="mgc-dec__text" data-reveal style="--i:1">
      <p class="ax-eyebrow">${esc(label)}</p>
      <h3 class="mgc-dec__t" id="${id}-h">${title.map(esc).join('<br>')}</h3>
      ${prose(...text)}
      ${c ? chips(c) : ''}
    </div>
  </article>`;

/**
 * The hero click-through: a muted, looping recording of the prototype in a phone
 * frame, centred on the ManaGEM film panel with two still screens either side.
 * Playback is the shared [data-video] script in main.js (plays while 20% is on
 * screen, Play button for reduced motion, Data Saver and slow connections).
 */
const film = (ctx) => {
  const v = (f) => url(ctx, `assets/video/wastemart/${f}`);
  const side = (key, alt) => `<span class="wmc-film__side">${shot(ctx, `wastemart/${key}`, alt, { frame: 'phone', sizes: '220px' })}</span>`;
  return `<figure class="mgc-film wmc-film" data-video data-video-threshold="0.2">
        <div class="wmc-film__stage">
          ${side('06-jobs', 'The jobs dashboard: nine assigned jobs in route order under a progress bar')}
          <div class="wmc-film__phone">
            <video muted loop playsinline preload="metadata" controls width="720" height="1558" poster="${v('click-through-poster-720.webp')}"
                   aria-label="An 11-second click-through of the WasteMart Driver prototype with sample data: the jobs dashboard, a job’s details, checking in, capturing the manifest and the customer’s signature, then checking out.">
              <source src="${v('click-through-360.mp4')}" type="video/mp4" media="(max-width: 599px)">
              <source src="${v('click-through-720.mp4')}" type="video/mp4">
            </video>
          </div>
          ${side('18-shift', 'Shift controls: shift active, activity, sync status, offline queue and End Day')}
        </div>
        <figcaption class="mgc-film__bar">
          <span class="mgc-film__k">Prototype click-through</span>
          <small>Interactive prototype · sample data</small>
          <button class="mgc-film__toggle" type="button" data-video-toggle data-video-label aria-label="Play video" hidden>Play</button>
        </figcaption>
      </figure>`;
};

/** The job lifecycle: five stages and the abort path. */
const LIFE = ['Assigned', 'Checked in', 'Details captured', 'Manifest saved', 'Completed'];
const lifecycle = () => `
  <div class="wmc-life" role="group" aria-label="The job lifecycle">
    <ol class="wmc-life__stages" role="list">${LIFE.map((s, i) => `<li${i === LIFE.length - 1 ? ' class="is-end"' : ''}><span aria-hidden="true">${i + 1}</span>${s}</li>`).join('')}</ol>
    <p class="wmc-life__abort"><span aria-hidden="true">↳</span> <strong>Aborted</strong> Any stage before completion, with a reason</p>
  </div>`;

export default {
  slug: 'wastemart',
  render(ctx, { next }) {
    const proto = { label: 'Try the prototype', href: url(ctx, PROTO), primary: true, external: true };
    const contact = { label: 'Get in touch', href: url(ctx, 'contact/') };

    // Content only the client or development can supply. Never published until it exists.
    todo(ctx, 'WasteMart: whether the client can be named', '— the page says “Client project” only.');
    todo(ctx, 'WasteMart: the design timeline and when development started');
    todo(ctx, 'WasteMart: which features are built, with build screenshots', '— the page shows only the prototype.');
    todo(ctx, 'WasteMart: findings from drivers once the app is in use', '— driver behaviour, glare, gloves and vehicle movement stay described as assumptions until then.');

    return `
  <article class="cx cx--scan cx--ax mgc wmc">
    ${axHero(ctx, {
      crumb: 'WasteMart Driver',
      kicker: 'Client project · Android mobile app',
      title: ['WasteMart Driver.', 'Connecting the driver’s workday.'],
      summary: 'From vehicle allocation to job completion. A mobile experience designed to bring job execution, vehicle activity and operational record keeping into one structured workflow.',
      actions: [proto],
      facts: [
        ['Role', 'Product Designer'],
        ['Platform', 'Android mobile app'],
        ['Deliverables', 'UX strategy, user flows, wireframes, interface design, interactive prototype and design system'],
        ['Collaboration', 'Client-side operational stakeholders and the engineering team'],
        ['Project', 'Client project'],
        ['Status', status('Interactive prototype · development in progress', 'progress')],
      ],
      visual: film(ctx),
    })}

    ${axChapters([['challenge', 'Challenge'], ['workflow', 'Workflow'], ['environment', 'Environment'], ['decisions', 'Decisions'], ['experience', 'Experience'], ['records', 'Records'], ['system', 'Design system'], ['success', 'Measuring success']])}

    ${block('challenge', { label: '01 — The challenge', title: ['One workday,', 'many separate records.'] }, `
      <div class="mgc-cols" data-reveal>
        <p>A driver’s day produces more than completed jobs. Vehicle details, waste manifests, disposal records and fuel activity all have to be captured, and each one has to be linked to the right job, the right truck and the right part of the day.</p>
        <p>When these activities sit apart, work becomes harder to track, records get missed and the admin team loses visibility of what actually happened. The aim was one coherent mobile experience that connects them, without making the driver’s routine work more complicated.</p>
      </div>`)}

    ${block('workflow', { label: '02 — Understanding the workflow', title: ['Built from the brief,', 'ready to test against the day.'], lead: 'The workflow was guided by the client’s brief and operational requirements. There was no direct access to drivers, so how drivers behave is an assumption to validate during rollout.', tone: 'paper' }, `
      <ol class="mgc-groups wmc-groups" role="list" aria-label="The driver’s workday">${[
        ['Start the shift', 'Start the shift and select the assigned vehicle.'],
        ['Work the jobs', 'Review and complete the assigned jobs.'],
        ['Record the job', 'Record job details and waste manifests.'],
        ['Disposal and fuel', 'Capture disposal and fuel activity.'],
        ['End the shift', 'Review outstanding work and records before ending the shift.'],
      ].map(([t, d], i) => `<li data-reveal style="--i:${i}"><span class="mgc-groups__n">${String(i + 1).padStart(2, '0')}</span><strong>${t}</strong><span>${d}</span></li>`).join('')}</ol>
      <p class="mgc-note" data-reveal><strong>What this means.</strong> The flow follows the operation as the client described it. Watching drivers on a real shift is the first thing to do once the app is in use.</p>`)}

    ${block('environment', { label: '03 — Designing for the driver’s environment', title: ['A phone in the cab,', 'not at a desk.'], lead: 'Glare, gloves and a moving vehicle shaped these choices.' }, `
      <ol class="mgc-cards wmc-cards" role="list" aria-label="Five design considerations">${[
        ['Reachability', 'Primary actions sit toward the bottom of the screen, within reach of a thumb.'],
        ['Touch interaction', 'Generous touch areas, so a tap lands where it was meant to.'],
        ['Status visibility', 'Colour is always paired with text, so status still reads in glare.'],
        ['Task focus', 'One dominant action per screen.'],
        ['Progress visibility', 'The stages of a job stay visible, so the driver knows where they are.'],
      ].map(([t, d], i) => `<li data-reveal style="--i:${i}"><span class="mgc-cards__n">${String(i + 1).padStart(2, '0')}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>`)}

    ${block('decisions', { label: '04 — Key product decisions', title: ['Five decisions', 'that hold the day together.'] }, `
      <div class="mgc-decs">
      ${decision('vehicle', 0, {
        label: 'Decision 01',
        title: ['Vehicle selection', 'before work begins.'],
        text: [
          'Fuel, disposal and manifests all have to be tied to the correct truck. So rather than opening straight to the job list, the day starts by confirming the assigned vehicle, and nothing else opens until the workday has started.',
          'Every record after that carries the vehicle with it, so no one has to work out later which truck it came from.',
        ],
        chips: ['Vehicle first', 'Start Day required', 'Records linked to the truck'],
        visual: phones(ctx, [
          ['04-startday-ready', 'Start of day: today’s date, the assigned vehicle CT-WM-417 with a Change button, and a note that the workday must be started first', 'Assigned vehicle'],
        ], 'wmc-phones--one'),
      })}
      ${decision('lifecycle', 1, {
        label: 'Decision 02',
        title: ['Five stages,', 'not just done or not done.'],
        text: [
          'A two-state status hides where a job really is. Each job moves through five stages, and an abort path records why a job was stopped instead of letting it quietly disappear.',
          'The stage shows on the jobs list and on the job itself, so progress is visible at a glance.',
        ],
        visual: `${lifecycle()}${phones(ctx, [
          ['16-jobs-progress', 'The jobs dashboard: one of nine jobs done, the first job marked Completed and the rest Assigned', 'Stages on the jobs list'],
          ['07-job-detail', 'A job’s details: client, address, directions, job description and captured details, with Confirm and Check In', 'Before check-in'],
        ])}`,
      })}
      ${decision('check-out', 2, {
        label: 'Decision 03',
        title: ['Check-out as the', 'record commit point.'],
        text: [
          'Mistakes happen while a job is still open. The manifest stays editable until check-out, so a driver can correct it on site.',
          'Checking out is the moment the job’s record is committed. After that it is the record of what happened.',
        ],
        chips: ['Editable until check-out', 'One clear commit point'],
        visual: phones(ctx, [
          ['09-capture-top', 'Manifest capture: manifest numbers, a photo of the manual manifest, waste description, quantity and disposal site, with Save Manifest', 'Manifest, still editable'],
          ['14-manifest-saved', 'The job after the manifest is saved: captured details with an Edit button, and Check Out', 'Check out commits it'],
        ]),
      })}
      ${decision('confirmation', 3, {
        label: 'Decision 04',
        title: ['Confirmation versus', 'confirmation fatigue.'],
        text: [
          'The prototype asks for confirmation at check-in, when saving the manifest and at check-out. Asked too often, confirmations get tapped through without being read.',
          'Next, I would keep explicit confirmation for check-out, abort and the end of the day, and make routine transitions reversible without a prompt.',
        ],
        chips: ['Confirm what can’t be undone', 'Undo for the rest'],
        visual: phones(ctx, [
          ['08-checkin-confirm', 'Confirm Check-In dialog listing the client, address, time and vehicle, with Cancel and Yes, Check In', 'Check-in confirmation'],
          ['19-endday-review', 'End Workday dialog: completed and remaining jobs, pending uploads and failed syncs, and a review-required warning', 'End of day: always confirmed'],
        ]),
      })}
      ${decision('connectivity', 4, {
        label: 'Decision 05',
        title: ['Connectivity as part', 'of the experience.'],
        text: [
          'Signal comes and goes on a route. Rather than a single online/offline indicator, the app shows the state of each record: synced, queued or failed.',
          'The driver can see that work is safe on the phone and will upload when signal returns, and the end of the day shows anything still waiting.',
        ],
        chips: ['Synced', 'Queued', 'Failed'],
        visual: phones(ctx, [
          ['18-shift', 'Shift controls: shift active, View Activity, Sync Status showing all data synced, an empty Offline Queue and End Day', 'Sync status and offline queue'],
        ], 'wmc-phones--one'),
      })}
      </div>`)}

    ${block('experience', { label: '05 — The experience', title: ['Five screens,', 'one workday.'], tone: 'paper' }, `
      <ol class="wmc-flow" role="list" aria-label="The experience, screen by screen">${[
        ['04-startday-ready', 'Start workday', 'Confirm the date and the assigned vehicle, then start the day.', 'Start of day with the assigned vehicle'],
        ['06-jobs', 'Jobs dashboard', 'The day’s jobs in route order, with progress and the disposal site.', 'The jobs dashboard with nine assigned jobs'],
        ['07-job-detail', 'Job details', 'Where to go, what to collect and one clear next action.', 'A job’s details with Confirm and Check In'],
        ['09-capture-top', 'Manifest capture', 'Manifest, waste, quantity, bins and bags, in one place.', 'The manifest capture form'],
        ['18-shift', 'Activity and shift review', 'Records, sync status and the end-of-day review.', 'Shift controls with sync status and End Day'],
      ].map(([key, t, d, alt], i) => `<li data-reveal style="--i:${i}">${phone(ctx, key, alt)}<p class="wmc-flow__n">${String(i + 1).padStart(2, '0')}</p><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>
      <p class="wmc-src" data-reveal>${SAMPLE}</p>`)}

    ${block('records', { label: '06 — Traceability and record keeping', title: ['The job and its records,', 'kept together.'] }, `
      <div class="wmc-split">
        <div data-reveal>
          ${prose(
            'Manifests, disposal records and fuel activity sit in one shared workflow instead of separate tools. Disposal records carry their ticket references, and fuel activity is linked to the vehicle that used it.',
            'The prototype includes a history of each record type, search across them and the sync state of every record.',
          )}
          <blockquote class="wmc-quote"><p>A completed job without its supporting records leaves an incomplete operational picture.</p></blockquote>
        </div>
        ${phones(ctx, [
          ['17-activity', 'Activity: search dumps, fuel or manifests, then Dump Records, Fuel Activity and Manifests with counts', 'Records and search'],
        ], 'wmc-phones--one')}
      </div>`)}

    ${block('system', { label: '07 — Design system and engineering handoff', title: ['Components first,', 'screens second.'] }, `
      <div class="mgc-cols" data-reveal>
        <p>The screens are built from a small design system, so the engineering team builds from shared components instead of one-off screens.</p>
        <p>The interactive prototype supports the handoff: engineers can walk through the real flow, see every state and check how one screen leads to the next.</p>
      </div>
      <ul class="wmc-ds" role="list" aria-label="What the design system covers">${[
        ['Foundations', 'Colour and typography'],
        ['Inputs', 'Buttons, form fields and status indicators'],
        ['Structure', 'Cards, navigation and progress components'],
        ['Feedback', 'Confirmation dialogs and sync states'],
      ].map(([k, d], i) => `<li data-reveal style="--i:${i}"><strong>${k}</strong><span>${d}</span></li>`).join('')}</ul>`)}

    ${block('success', { label: '08 — Measuring success', title: ['How we would know', 'it works.'], lead: 'The prototype streamlines the driver’s workflows, with clearer task progression, action feedback and operational confirmations, so there is less ambiguity across the key delivery tasks. Whether drivers complete those tasks more reliably is the first thing to measure.', tone: 'paper' }, `
      <ul class="mgc-status wmc-measures" role="list">${[
        ['Task success', 'Tasks completed without help, from check-in to check-out'],
        ['Quality', 'Missing or incomplete manifests'],
        ['Speed', 'Time on key tasks'],
        ['Sync', 'Records waiting to sync'],
        ['Drivers', 'Driver feedback'],
      ].map(([k, t], i) => `<li class="mgc-status__card mgc-status__card--open" data-reveal style="--i:${i}"><p class="mgc-status__k">${k}</p><h3>${t}</h3></li>`).join('')}</ul>
      <p class="mgc-note" data-reveal><strong>How task success would be measured.</strong> Drivers complete five core tasks in the prototype, then on live shifts: start the day, check in, save a manifest, check out and abort a job. Each attempt is scored as completed unaided, completed with help or not completed, and the first scores become the baseline for later releases.</p>
      <div class="ax-actions mgc-status__actions">${[proto, contact].map(action).join('')}</div>`)}

    <section class="wmc-end" aria-label="Closing thought">
      <div class="wrap">
        <p class="wmc-end__q" data-reveal>The job isn’t finished when the truck leaves the site. <i>It’s finished when the work and its records are properly connected.</i></p>
      </div>
    </section>

    ${axClose(ctx, next)}
  </article>`;
  },
};
