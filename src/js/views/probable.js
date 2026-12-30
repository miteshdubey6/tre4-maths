import { esc } from '../dom.js';
import { icon } from '../icons.js';
import { CURRENT_AFFAIRS_DIGEST, TOP_20_PROBABLE_TOPICS } from '../data/analysisMeta.js';

export function renderProbableView({ attempts, state }) {
  const { confFilter, caFilter } = state;

  const filteredTopics = TOP_20_PROBABLE_TOPICS.filter((t) =>
    confFilter === 'ALL' ? true : t.probability === confFilter,
  );
  const filteredCA = CURRENT_AFFAIRS_DIGEST.filter((c) =>
    caFilter === 'ALL' ? true : c.category === caFilter,
  );

  const p1Done = attempts.some((a) => a.testId === 'PRACTICE-1');
  const p2Done = attempts.some((a) => a.testId === 'PRACTICE-2');

  const topicRows = filteredTopics
    .map((t) => {
      const confCls =
        t.probability === 'High' ? 'text-emerald' : t.probability === 'Medium' ? 'text-amber' : 'text-subtle';
      return `
        <tr>
          <td class="font-semibold tabular-nums" style="color:var(--text-subtle)">${esc(t.rank)}</td>
          <td>
            <div class="font-semibold" style="color:var(--text)">${esc(t.topic)}</div>
            <div class="text-11 text-subtle">${esc(t.section)}</div>
          </td>
          <td class="whitespace-nowrap">
            <div class="font-semibold ${confCls}">${esc(t.probability)}</div>
            ${t.expectedRange ? `<div class="text-11 text-subtle tabular-nums">${esc(t.expectedRange)}</div>` : ''}
          </td>
          <td>${esc(t.evidence)}</td>
          <td class="text-muted">${esc(t.focusChapters)}</td>
        </tr>
      `;
    })
    .join('');

  const caRows = filteredCA
    .map(
      (c) => `
      <tr>
        <td class="font-mono text-11 whitespace-nowrap" style="color:var(--text-subtle)">${esc(c.date)}</td>
        <td class="font-semibold text-blue whitespace-nowrap">${esc(c.category)}</td>
        <td class="font-semibold" style="color:var(--text)">${esc(c.headline)}</td>
        <td>${esc(c.keyFact)}</td>
        <td class="text-11 text-subtle">${esc(c.whyLikely)}</td>
      </tr>
    `,
    )
    .join('');

  const confBtns = ['ALL', 'High', 'Medium', 'Low']
    .map(
      (c) =>
        `<button type="button" class="seg-btn ${confFilter === c ? 'active' : ''}" data-action="probable-conf" data-val="${esc(c)}">${c === 'ALL' ? 'All' : esc(c)}</button>`,
    )
    .join('');

  const caCats = ['ALL', ...Array.from(new Set(CURRENT_AFFAIRS_DIGEST.map((c) => c.category)))];
  const caBtns = caCats
    .map(
      (c) =>
        `<button type="button" class="seg-btn ${caFilter === c ? 'active' : ''}" data-action="probable-ca" data-val="${esc(c)}">${c === 'ALL' ? 'All' : esc(c)}</button>`,
    )
    .join('');

  return `
    <div class="stack-24">
      <section class="page-header">
        <h1 class="page-title">Phase 6: Probable Topics, Current Affairs &amp; Practice Sets</h1>
        <p class="page-subtitle">
          Top 20 high-probability areas with PYQ evidence, 2025–26 current affairs digest, and locked 25-question practice drills. Practice guidance only — never guaranteed exam questions.
        </p>
      </section>

      <section class="grid-2">
        <div class="card card-flex">
          <div class="stack-8">
            <div class="flex-between">
              <h2 class="section-title-sm">Practice Set 1 · 25 Questions</h2>
              <span class="text-xs font-semibold ${p1Done ? 'text-emerald' : 'text-subtle'}" style="display:inline-flex;align-items:center;gap:4px">
                ${p1Done ? 'Attempted' : `${icon('lock', 'icon icon-sm')} Answers locked until submit`}
              </span>
            </div>
            <p class="text-xs text-muted">
              Matches TRE-3 weighted Maths mix (Arithmetic, Mensuration, Trig, Stats, Algebra, Quadratic) + Bihar GS &amp; 2025–26 CA, complete with Option D/E traps.
            </p>
          </div>
          <div class="flex-wrap-gap">
            <button type="button" class="btn btn-primary btn-sm" data-action="launch-test" data-test-id="PRACTICE-1" data-mode="TRE4">
              ${icon('play', 'icon icon-sm')} ${p1Done ? 'Re-attempt Set 1' : 'Start Practice Set 1'}
            </button>
          </div>
        </div>

        <div class="card card-flex">
          <div class="stack-8">
            <div class="flex-between">
              <h2 class="section-title-sm">Practice Set 2 · 25 Questions</h2>
              <span class="text-xs font-semibold ${p2Done ? 'text-emerald' : 'text-subtle'}" style="display:inline-flex;align-items:center;gap:4px">
                ${p2Done ? 'Attempted' : `${icon('lock', 'icon icon-sm')} Answers locked until submit`}
              </span>
            </div>
            <p class="text-xs text-muted">
              Includes Class 11–12 bridge items (Infinite GP, 2×2 Determinant, Angle Reduction), unit-conversion traps, Bihar GI tags, Oscars &amp; Booker 2026.
            </p>
          </div>
          <div class="flex-wrap-gap">
            <button type="button" class="btn btn-primary btn-sm" data-action="launch-test" data-test-id="PRACTICE-2" data-mode="TRE4">
              ${icon('play', 'icon icon-sm')} ${p2Done ? 'Re-attempt Set 2' : 'Start Practice Set 2'}
            </button>
          </div>
        </div>
      </section>

      <section class="card stack-12">
        <div class="flex-between">
          <div>
            <h2 class="section-title">Top 20 Probable Topics (${filteredTopics.length})</h2>
            <p class="section-subtitle">Grounded in TRE-1, TRE-2, and TRE-3 frequency and syllabus gaps</p>
          </div>
          <div class="segmented">${confBtns}</div>
        </div>
        <div class="table-wrap-plain">
          <table class="data-table">
            <thead>
              <tr>
                <th style="width:44px">#</th>
                <th>Topic</th>
                <th>Rating</th>
                <th>PYQ Evidence</th>
                <th>What to Practice</th>
              </tr>
            </thead>
            <tbody>${topicRows}</tbody>
          </table>
        </div>
      </section>

      <section class="card stack-12">
        <div class="flex-between">
          <div>
            <h2 class="section-title">Current Affairs Digest · 2025–2026 (${filteredCA.length})</h2>
            <p class="section-subtitle">Curated around recurring BPSC TRE genres: Bihar schemes, Oscars, Booker, Miss World, ISRO &amp; sports</p>
          </div>
          <div class="segmented" style="overflow-x:auto;max-width:100%">${caBtns}</div>
        </div>
        <div class="table-wrap-plain">
          <table class="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Category</th>
                <th>Event</th>
                <th>Key Fact</th>
                <th>PYQ Parallel</th>
              </tr>
            </thead>
            <tbody>${caRows}</tbody>
          </table>
        </div>
      </section>
    </div>
  `;
}
