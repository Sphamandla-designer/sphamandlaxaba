// FINOS case study (work/finos/). A self-initiated concept, not client work —
// the page says so in its kicker, facts and status. Screens are from the
// interactive prototype (prototypes/finos.html), with fictional data.
// Built on the shared case-study system (cs.mjs).

import { url, todo, status } from '../shared.mjs';
import { shot, stage, header, cover, glance, toc, sec, points, split, decision, close, action } from './cs.mjs';

const PROTO = 'prototypes/finos.html';
const SRC = 'Interactive prototype · fictional data';
const SECTIONS = [['problem', 'Problem'], ['principles', 'Principles'], ['decisions', 'Decisions'], ['audit', 'Audit'], ['status', 'Status']];

const wide = (ctx, key, alt, cap) => shot(ctx, `finos/${key}`, alt, { cap, frame: 'browser', bar: 'FINOS' });
const panel = (ctx, key, alt, cap) => shot(ctx, `finos/${key}`, alt, { cap, frame: 'plain', sizes: '(min-width: 1200px) 520px, 92vw' });

export default {
  slug: 'finos',
  render(ctx, { p, next }) {
    const proto = { label: 'Open prototype', href: url(ctx, PROTO), primary: true, external: true };
    return `
  <article class="cx">
    ${header(ctx, {
      kicker: 'Self-initiated concept · AI UX · Personal finance',
      title: p.title,
      summary: 'FINOS is a concept for a personal financial operating system. It explores decision intelligence, trust and explainability: how an AI that reads your money can show its working, admit what it cannot see, and never act without you.',
      actions: [proto],
      facts: [
        ['Type', 'Self-initiated concept, not client work'],
        ['Platform', 'Responsive web app'],
        ['Scope', 'Briefing, Ask FINOS, Decision Room, agent approvals'],
        ['Status', status(p.status.label, p.status.kind)],
      ],
    })}
    ${cover(wide(ctx, 'command', 'The FINOS Command Center: financial position, items needing attention and the FINOS briefing'))}
    ${glance([
      ['Problem', 'AI can analyse a household’s money faster than the household can. A recommendation nobody understands is one nobody should act on.'],
      ['My part', 'The concept, information architecture, interaction and visual design, and an interactive prototype.'],
      ['Outcome', 'A working prototype with fictional data. It has not been built as a product or tested with users, so no results are claimed.'],
    ])}
    ${toc(SECTIONS, action({ ...proto, primary: true }))}

    ${sec('problem', { label: 'Problem', title: 'Fast answers are easy. Trusted ones are not.', intro: 'Money decisions are high-stakes and hard to reverse. Three gaps stand between an AI recommendation and a person acting on it.' },
      points([
        ['Where did that come from?', 'A number or a recommendation with no visible source reads as a guess.'],
        ['How sure is it?', 'An answer delivered with the same confidence whether the data is complete or not misleads.'],
        ['Who is in control?', 'An agent that changes records on its own, even small ones, makes people stop trusting all of it.'],
      ]))}

    ${sec('principles', { label: 'Principles', title: 'Four rules for AI that touches money.', intro: 'Every screen in FINOS follows the same four rules, so the trust signals look and behave the same wherever they appear.' },
      points([
        ['Show the source', 'Every insight carries its supporting data and a line saying what it was derived from.'],
        ['Say how sure', 'Every answer and recommendation states its confidence, in words, not only colour.'],
        ['Say what it cannot see', 'Stale or missing data is named on screen, with what that does to the answer.'],
        ['Agents prepare, people approve', 'Nothing is applied without approval, approval is tiered by risk, and it can be undone.'],
      ], 4), { soft: true })}

    ${sec('decisions', { label: 'Decisions', title: 'Three decisions that make the trust visible.' },
      `${split(
        decision(1, 'Recommendations you can argue with', [
          ['Problem', 'A recommendation people can only accept or ignore gives them no way to test it against what they know.'],
          ['Decision', 'Challenge recommendation re-runs the same model with one assumption changed and says whether the recommendation survives.'],
          ['Why', 'Disagreement becomes a test, and the result is logged to the decision’s trail.'],
        ]),
        panel(ctx, 'challenge', 'Challenging the property recommendation: a deeper cash reserve changes the recommendation, shown side by side with the original figures', 'Challenge: the recommendation changes'))}
      <div class="cx-split"><div class="cx-split__text">${decision(2, 'Autonomy set by risk, not by feature', [
          ['Problem', 'Treating every agent action the same either buries people in approvals or lets risky changes through.'],
          ['Decision', 'Low-risk batches can be approved together, after a preview of every record. High-risk actions need an explicit confirmation that says exactly what changes. Every approval can be undone.'],
          ['Why', 'Effort goes where the risk is, and no approval is a leap of faith.'],
        ])}</div></div>
      ${stage(
        shot(ctx, 'finos/approvals-preview', 'A batch of 39 categorisations, previewed record by record before approval', { cap: 'Low risk: preview every record, then approve the batch' })
        + shot(ctx, 'finos/approvals-highrisk', 'A high-risk action asking for explicit confirmation and stating that no money moves', { cap: 'High risk: an explicit confirmation that says what changes' }),
        'screen')}
      ${split(
        decision(3, 'Missing data, said out loud', [
          ['Problem', 'A confident recommendation built on a stale portfolio feed is worse than no recommendation.'],
          ['Decision', 'What FINOS cannot fully model sits above the recommendation, before the decision is saved, with a way to fix it.'],
          ['Why', 'People weigh the answer knowing its limits, instead of finding them later.'],
        ]),
        panel(ctx, 'caveat', 'The Decision Room warns that investment data is 9 days old, above the Balanced recommendation and its moderate confidence', 'Caveat above the recommendation'))}
      ${stage(wide(ctx, 'decision', 'The Decision Room for a R1.5m property purchase, with assessment, data caveat and recommendation'), 'screen', { note: SRC })}`)}

    ${sec('audit', { label: 'Audit', title: 'A product about trust has to add up.', intro: 'Before sharing the prototype, I put it through a senior-level design audit. The trust patterns were strong, but the figures did not reconcile across screens. In finance, one wrong sum undoes every confidence label. So I rebuilt the data so every figure on every screen comes from one model.' },
      points([
        ['Holdings', 'Before: 24 holdings added up to R2.69m against a R1.94m headline. After: 23 holdings total exactly R1,940,200.'],
        ['Net worth', 'Before: R790k of net worth came from nowhere on screen. After: the retirement annuity is an account, and every balance sums to the headline.'],
        ['One story', 'Before: the same duplicate debit order was told three ways, and the reserve target had five values. After: one story and one reserve policy.'],
        ['Approvals', 'Before: approving a batch applied 39 changes in one click, with no undo. After: preview first, undo after, and bulk approval states its count.'],
        ['Audience', 'Before: household finances inside a company workspace with CFO roles. After: a household with Owner, Partner and Adviser roles.'],
        ['Charts', 'Before: no chart showed axis labels. After: every chart is labelled.'],
      ]))}

    ${sec('status', { label: 'Status', title: 'A concept, not a product. Next: put it in front of people.', intro: 'FINOS has not been tested with users. These are the questions a first round of testing should answer.' },
      points([
        ['Confidence labels', 'Do people act differently on a moderate-confidence answer than on a high one?'],
        ['Challenge', 'Do people use Challenge recommendation, and does it change how much they trust the result?'],
        ['Undo', 'Does an undo make bulk approval feel safe enough to use?'],
      ]))}

    ${close(ctx, next, [proto])}
    ${todo(ctx, 'FINOS: why you started the project, and when')}
    ${todo(ctx, 'FINOS: your process before the prototype — research, references, sketches, iterations')}
    ${todo(ctx, 'FINOS: the tools used to design and build the prototype')}
    ${todo(ctx, 'FINOS: a new homepage mockup image — the current one shows the pre-audit dashboard')}
  </article>`;
  },
};
