import { assetUrl, esc } from '../dom.js';
import { icon } from '../icons.js';
import { ALL_TESTS_META } from '../data/tests.js';
import { formatTimeMMSS } from '../utils/scoring.js';

export function renderTestsView({ attempts, pyqScoringMode }) {
  const pyqTests = ALL_TESTS_META.filter((t) => t.category === 'PYQ');
  const ids1to5 = new Set(['PDF-MOCK-1', 'PDF-MOCK-2', 'PDF-MOCK-3', 'PDF-MOCK-4', 'PDF-MOCK-5']);
  const ids6to10 = new Set(['PDF-MOCK-6', 'PDF-MOCK-7', 'PDF-MOCK-8', 'PDF-MOCK-9', 'PDF-MOCK-10']);
  const ids11to15 = new Set(['PDF-MOCK-11', 'PDF-MOCK-12', 'PDF-MOCK-13', 'PDF-MOCK-14', 'PDF-MOCK-15']);
  const pdfMocks1to5 = ALL_TESTS_META.filter((t) => ids1to5.has(t.id));
  const pdfMocks6to10 = ALL_TESTS_META.filter((t) => ids6to10.has(t.id));
  const pdfMocks11to15 = ALL_TESTS_META.filter((t) => ids11to15.has(t.id));
  const fullMocks = ALL_TESTS_META.filter((t) => t.category === 'Mock' && !t.id.startsWith('PDF-MOCK'));
  const practiceSets = ALL_TESTS_META.filter((t) => t.category === 'Practice');

  const examinerHabits = [
    ['Direct formula/property mini-questions (reciprocal roots, remainder, identity)', 'TRE-3 Q72, 73, 76'],
    ['Formula-value questions (sum 21 to 100, equal roots, HCF)', 'TRE-3 Q74, 77, 79'],
    ['Complementary angles & trigonometric identities', 'TRE-3 Q81, 86, 89'],
    ['Number & mean properties (rational number, AM–GM–HM)', 'TRE-3 Q78, 93'],
    ['Repeated questions', 'TRE-2 Q93 = TRE-3 Q145; TRE-2 Q97 = TRE-3 Q139; TRE-1 Q77 = TRE-3 Q89'],
    ['More than one correct option', 'TRE-1 Q61; TRE-3 Q77, 98, 122'],
    ['Correct value missing from options (E)', 'TRE-2 Q72, 149; TRE-3 Q114'],
    ['Unit conversion & reverse "what % less" traps', 'TRE-1 Q91; TRE-2 Q107; TRE-3 Q34'],
  ];

  const renderGroupCards = (list, mode) =>
    list
      .map((t) => {
        const lastAttempt = attempts.find((a) => a.testId === t.id);
        const flaggedBadge = ids11to15.has(t.id)
          ? '<span class="text-11 font-semibold text-amber">Probable · EN + हिन्दी</span>'
          : t.id.startsWith('PDF-MOCK')
            ? '<span class="text-11 font-semibold text-blue">EN + हिन्दी</span>'
            : '';
        return `
          <article class="card card-flex">
            <div class="stack-8">
              <div class="flex-between" style="align-items:flex-start">
                <h3 class="section-title-sm">${esc(t.title)}</h3>
                ${flaggedBadge}
              </div>
              <p class="text-xs text-muted">${esc(t.subtitle)}</p>
              <dl class="meta-dl">
                <div class="meta-dl-row">
                  <dt>Questions / Time</dt>
                  <dd class="tabular-nums">${esc(t.totalQuestions)} Qs · ${esc(t.durationMin)} min</dd>
                </div>
                <div class="meta-dl-row">
                  <dt>Sections</dt>
                  <dd>${esc(t.sections.join(' · '))}</dd>
                </div>
                <div class="meta-dl-row">
                  <dt>Latest Score</dt>
                  <dd class="tabular-nums">
                    ${
                      lastAttempt
                        ? `<span class="text-emerald font-bold">${esc(lastAttempt.summary.meritScore)}/${esc(lastAttempt.summary.meritMaxScore)}</span>`
                        : '<span class="text-faint">Not attempted</span>'
                    }
                  </dd>
                </div>
              </dl>
            </div>
            <div class="flex-wrap-gap">
              <button type="button" class="btn btn-primary btn-sm" data-action="launch-test" data-test-id="${esc(t.id)}" data-mode="${esc(mode)}">
                ${icon('play', 'icon icon-sm')} ${lastAttempt ? 'Re-attempt' : 'Start Test'}
              </button>
              ${
                lastAttempt
                  ? `<button type="button" class="btn btn-secondary btn-sm" data-action="review-attempt" data-attempt-id="${esc(lastAttempt.id)}">
                      ${icon('eye', 'icon icon-sm')} Review
                    </button>`
                  : ''
              }
            </div>
          </article>
        `;
      })
      .join('');

  const attemptRows = attempts
    .map(
      (a) => `
      <tr>
        <td class="text-subtle whitespace-nowrap tabular-nums">${esc(a.completedAt.slice(0, 10))}</td>
        <td class="font-semibold" style="color:var(--text)">${esc(a.testTitle)}</td>
        <td class="whitespace-nowrap">${esc(a.scoringMode === 'TRE4' ? 'TRE-4' : 'Original')}</td>
        <td class="num font-bold text-blue">${esc(a.summary.meritScore)} / ${esc(a.summary.meritMaxScore)}</td>
        <td class="num">${esc(a.summary.accuracyPct)}%</td>
        <td class="num text-subtle">${esc(formatTimeMMSS(a.durationUsedSec))}</td>
        <td class="num">
          <button type="button" class="btn-link" data-action="review-attempt" data-attempt-id="${esc(a.id)}">
            Review
          </button>
        </td>
      </tr>
    `,
    )
    .join('');

  return `
    <div class="stack-24">
      <section class="page-header">
        <div class="page-header-row">
          <div>
            <h1 class="page-title">Full PYQ &amp; Mock CBT Test Series</h1>
            <p class="page-subtitle">
              All 23 interactive 5-option CBT exams (2,385 total questions) including the 3 original PYQ booklets and 15 bilingual EN/HI mock papers.
            </p>
          </div>
          <div class="flex-wrap-gap">
            <span class="text-xs text-subtle">PYQ Scoring Mode:</span>
            <div class="segmented">
              <button type="button" class="seg-btn ${pyqScoringMode === 'TRE4' ? 'active' : ''}" data-action="pyq-mode" data-val="TRE4">TRE-4 (−1/3)</button>
              <button type="button" class="seg-btn ${pyqScoringMode === 'ORIGINAL' ? 'active' : ''}" data-action="pyq-mode" data-val="ORIGINAL">Original Booklet</button>
            </div>
          </div>
        </div>
      </section>

      <section class="stack-12">
        <div class="flex-between">
          <div>
            <h2 class="section-title">PDF Mock Tests 1–5 (600 Qs · EN + हिन्दी)</h2>
            <p class="section-subtitle">40 GS + 80 Maths per test · Complete Hindi questions, options, and solutions · 16 PDF key discrepancies flagged</p>
          </div>
          <a class="btn btn-secondary btn-sm" href="${assetUrl('/assets/aistudio/TRE4_Maths_5_mock_tests_f0828328.pdf')}" target="_blank" rel="noopener noreferrer">
            ${icon('externalLink', 'icon icon-sm')} Open Mocks 1–5 PDF
          </a>
        </div>
        <div class="grid-3">${renderGroupCards(pdfMocks1to5, 'TRE4')}</div>
      </section>

      <section class="stack-12">
        <div class="flex-between">
          <div>
            <h2 class="section-title">PDF Mock Tests 6–10 (600 Qs · EN + हिन्दी)</h2>
            <p class="section-subtitle">40 GS + 80 Maths per test · Full bilingual booklet with instant EN/HI toggle and Option E safe-skip</p>
          </div>
          <a class="btn btn-secondary btn-sm" href="${assetUrl('/assets/aistudio/TRE4_Maths_mock_tests_6-10_2a36d3e5.pdf')}" target="_blank" rel="noopener noreferrer">
            ${icon('externalLink', 'icon icon-sm')} Open Mocks 6–10 PDF
          </a>
        </div>
        <div class="grid-3">${renderGroupCards(pdfMocks6to10, 'TRE4')}</div>
      </section>

      <section class="stack-12">
        <div class="flex-between">
          <div>
            <h2 class="section-title">Probable-Questions Mock Tests 11–15 (600 Qs · EN + हिन्दी)</h2>
            <p class="section-subtitle">40 GS + 80 Maths per test · Built from past-paper patterns with <strong>★ Probable</strong> and <strong>↻ Repeated GS</strong> markers</p>
          </div>
          <a class="btn btn-secondary btn-sm" href="${assetUrl('/assets/aistudio/TRE4_probable_questions_mocks_11-15_f591c653.pdf')}" target="_blank" rel="noopener noreferrer">
            ${icon('externalLink', 'icon icon-sm')} Open Mocks 11–15 PDF
          </a>
        </div>

        <div class="card stack-12">
          <div class="stack-8">
            <h3 class="section-title-sm">How the Examiner Asks (from Past Papers)</h3>
            <p class="text-xs text-muted">
              <strong>★</strong> = Probable question modelled on past papers (master first) ·
              <strong>↻</strong> = Repeated GS question from earlier mocks. These are educated estimates, not guarantees.
            </p>
            <p class="text-xs text-amber font-semibold">
              Option D warning: Check A, B, and C carefully before selecting — Option D is often "More than one" (एक से अधिक) or "None" (कोई नहीं).
            </p>
          </div>
          <div class="table-wrap-plain">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Examiner Habit</th>
                  <th>Paper &amp; Question Numbers</th>
                </tr>
              </thead>
              <tbody>
                ${examinerHabits
                  .map(
                    ([habit, ref]) => `
                      <tr>
                        <td style="color:var(--text)">${esc(habit)}</td>
                        <td class="text-subtle">${esc(ref)}</td>
                      </tr>
                    `,
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="grid-3">${renderGroupCards(pdfMocks11to15, 'TRE4')}</div>
      </section>

      <section class="stack-12">
        <div>
          <h2 class="section-title">Full Previous Year Question Papers (420 Qs)</h2>
          <p class="section-subtitle">Attempt TRE-1, TRE-2, and TRE-3 (Jul 2024 re-exam) under TRE-4 or original marking rules</p>
        </div>
        <div class="grid-3">${renderGroupCards(pyqTests, pyqScoringMode)}</div>
      </section>

      <section class="stack-12">
        <div>
          <h2 class="section-title">Custom TRE-4 Mocks &amp; Sectional Drills</h2>
          <p class="section-subtitle">Proportional 3-section mocks matching Language + GS + Maths rules</p>
        </div>
        <div class="grid-3">${renderGroupCards(fullMocks, 'TRE4')}</div>
      </section>

      <section class="stack-12">
        <div>
          <h2 class="section-title">Targeted 25-Question Practice Sets</h2>
          <p class="section-subtitle">High-yield drills with answers locked until submission</p>
        </div>
        <div class="grid-2">${renderGroupCards(practiceSets, 'TRE4')}</div>
      </section>

      <section class="card stack-12">
        <h2 class="section-title">Attempt History (${attempts.length})</h2>
        ${
          attempts.length === 0
            ? '<div class="empty-box">No test attempts recorded yet. Start any paper above to save results and diagnostic breakdowns locally.</div>'
            : `
              <div class="table-wrap-plain">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Test</th>
                      <th>Rules</th>
                      <th class="num">Merit Score</th>
                      <th class="num">Accuracy</th>
                      <th class="num">Time</th>
                      <th class="num">Action</th>
                    </tr>
                  </thead>
                  <tbody>${attemptRows}</tbody>
                </table>
              </div>
            `
        }
      </section>
    </div>
  `;
}
