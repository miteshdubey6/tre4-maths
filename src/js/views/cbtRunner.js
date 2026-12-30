import { esc } from '../dom.js';
import { icon } from '../icons.js';
import { formatTimeMMSS } from '../utils/scoring.js';
import { resolveQuestionDisplay } from '../utils/i18n.js';

const SECTION_LABEL_HI = {
  Language: 'भाषा',
  GS: 'सामान्य अध्ययन',
  Mathematics: 'गणित',
};

function renderPalette(session) {
  const { questions, answers, marked, currentIdx, medium } = session;
  let answered = 0;
  let optE = 0;
  let blank = 0;
  for (const q of questions) {
    const a = answers[q.id];
    if (!a) blank += 1;
    else if (a === 'E') optE += 1;
    else answered += 1;
  }

  const nums = questions
    .map((q, idx) => {
      const ans = answers[q.id];
      const isRev = marked.has(q.id);
      const isCurr = idx === currentIdx;
      let cls = '';
      if (ans === 'E') cls = 'opt-e';
      else if (ans) cls = 'answered';
      if (isRev && !ans) cls = 'review';
      return `<button type="button" class="palette-num ${cls} ${isCurr ? 'current' : ''}" data-action="cbt-jump" data-idx="${idx}" title="${esc(q.section)} · ${esc(q.label || `Q${q.qNo}`)}">${esc(q.label || q.qNo)}</button>`;
    })
    .join('');

  return `
    <div>
      <div class="palette-legend">
        <div class="legend-item"><span class="palette-swatch" style="background:var(--blue)"></span>${medium === 'HI' ? 'उत्तर दिया' : 'Answered'} (${answered})</div>
        <div class="legend-item"><span class="palette-swatch" style="background:var(--amber)"></span>${medium === 'HI' ? 'विकल्प E' : 'Opt E'} (${optE})</div>
        <div class="legend-item"><span class="palette-swatch" style="border:2px solid var(--purple);background:#fff"></span>${medium === 'HI' ? 'समीक्षा' : 'Review'} (${marked.size})</div>
        <div class="legend-item"><span class="palette-swatch" style="border:1px solid var(--border-strong);background:#fff"></span>${medium === 'HI' ? 'खाली' : 'Blank'} (${blank})</div>
      </div>
      <div class="palette-grid">${nums}</div>
      <button type="button" class="btn btn-emerald btn-block" data-action="cbt-open-submit">
        ${medium === 'HI' ? 'टेस्ट जमा करें' : 'Submit Test'}
      </button>
    </div>
  `;
}

function renderReviewView(session) {
  const { meta, questions, rules, medium, submittedAttempt, reviewFilter } = session;
  const s = submittedAttempt.summary;

  const reviewQuestions = questions.filter((q) => {
    const chosen = submittedAttempt.answers[q.id];
    if (reviewFilter === 'ALL') return true;
    if (reviewFilter === 'BLANK') return !chosen;
    if (reviewFilter === 'OPTION_E') return chosen === 'E' && q.answer !== 'E';
    if (reviewFilter === 'CORRECT') return chosen === q.answer;
    return Boolean(chosen) && chosen !== q.answer && !(chosen === 'E' && rules.id === 'TRE4');
  });

  const filterButtons = [
    { id: 'ALL', label: medium === 'HI' ? 'सभी' : 'All' },
    { id: 'WRONG', label: medium === 'HI' ? 'गलत' : 'Wrong' },
    { id: 'BLANK', label: medium === 'HI' ? 'खाली' : 'Blank' },
    { id: 'OPTION_E', label: medium === 'HI' ? 'विकल्प E' : 'Option E Skip' },
    { id: 'CORRECT', label: medium === 'HI' ? 'सही' : 'Correct' },
  ]
    .map(
      (f) =>
        `<button type="button" class="btn btn-xs ${reviewFilter === f.id ? 'btn-primary' : 'btn-secondary'}" data-action="cbt-review-filter" data-val="${esc(f.id)}">${esc(f.label)}</button>`,
    )
    .join('');

  const sectionRows = s.bySection
    .map((sec) => {
      const qualNote =
        sec.qualified !== undefined
          ? `<span class="${sec.qualified ? 'text-emerald' : 'text-red'} text-11" style="margin-left:6px">(${
              sec.qualified
                ? medium === 'HI' ? 'उत्तीर्ण ≥30%' : 'Qualified ≥30%'
                : medium === 'HI' ? '30% से कम' : 'Below 30% floor'
            })</span>`
          : '';
      return `
        <tr>
          <td class="font-semibold" style="color:var(--text)">${esc(medium === 'HI' ? SECTION_LABEL_HI[sec.section] : sec.section)}${qualNote}</td>
          <td class="text-emerald font-semibold tabular-nums">${sec.correct}</td>
          <td class="text-red font-semibold tabular-nums">${sec.wrong}</td>
          <td class="text-amber tabular-nums">${sec.optionE}</td>
          <td class="text-subtle tabular-nums">${sec.blank}</td>
          <td class="tabular-nums">${sec.accuracyPct}%</td>
          <td class="num font-bold" style="color:var(--text)">${sec.score} / ${sec.maxScore}</td>
        </tr>
      `;
    })
    .join('');

  const cards = reviewQuestions
    .map((q) => {
      const chosen = submittedAttempt.answers[q.id];
      const isRight = chosen === q.answer;
      const isESkip = chosen === 'E' && q.answer !== 'E' && rules.id === 'TRE4';
      const localized = resolveQuestionDisplay(q, medium);

      let statusHtml = '';
      if (isRight) {
        statusHtml = `<span class="text-emerald font-semibold" style="display:inline-flex;align-items:center;gap:4px">${icon('checkCircle', 'icon icon-sm')} ${medium === 'HI' ? 'सही (+1)' : 'Correct (+1)'}</span>`;
      } else if (isESkip) {
        statusHtml = `<span class="text-amber font-semibold">${medium === 'HI' ? 'सुरक्षित छोड़ें E (0)' : 'Safe Skip E (0)'}</span>`;
      } else if (!chosen) {
        statusHtml = `<span class="text-subtle font-semibold">${medium === 'HI' ? 'खाली' : 'Blank'} (${rules.blankPenalty > 0 ? '−1/3' : '0'})</span>`;
      } else {
        statusHtml = `<span class="text-red font-semibold" style="display:inline-flex;align-items:center;gap:4px">${icon('xCircle', 'icon icon-sm')} ${medium === 'HI' ? `आपका उत्तर: ${esc(chosen)} (सही: ${esc(q.answer)})` : `Your answer: ${esc(chosen)} (Correct: ${esc(q.answer)})`}</span>`;
      }

      const opts = ['A', 'B', 'C', 'D', 'E']
        .map((k) => {
          const cls = k === q.answer ? 'correct' : k === chosen && isESkip ? 'skip' : k === chosen ? 'wrong' : '';
          return `<div class="opt-chip ${cls}">(${k}) ${esc(localized.options[k])}</div>`;
        })
        .join('');

      return `
        <article class="card card-compact stack-12">
          <div class="flex-between text-xs">
            <span class="font-semibold tabular-nums" style="color:var(--text)">${esc(q.label || `Q${q.qNo}`)} · ${esc(medium === 'HI' ? SECTION_LABEL_HI[q.section] : q.section)} · ${esc(q.topic)}</span>
            ${statusHtml}
          </div>
          <p class="font-medium break-words" style="color:var(--text);font-size:14.5px;line-height:1.55">${esc(localized.text)}</p>
          ${localized.isTextFallback ? '<p class="text-11 text-amber">इस पुराने प्रश्न का हिन्दी अनुवाद उपलब्ध नहीं है — BPSC नियम के अनुसार अंग्रेजी संस्करण मान्य है।</p>' : ''}
          <div class="opt-grid">${opts}</div>
          <div style="border-top:1px solid var(--surface-subtle);padding-top:10px" class="text-xs text-muted stack-8">
            <p><strong style="color:var(--text)">${medium === 'HI' ? 'हल:' : 'Solution:'}</strong> ${esc(localized.explanation)}</p>
            ${localized.isExplanationFallback ? '<p class="text-11 text-amber">इस प्रश्न की हिन्दी व्याख्या उपलब्ध नहीं है — अंग्रेज़ी हल दिखाया जा रहा है।</p>' : ''}
          </div>
          ${q.flag ? `<p class="text-xs font-medium text-amber" style="display:flex;align-items:flex-start;gap:6px">${icon('alertTriangle', 'icon icon-sm')}<span>${esc(q.flag)}</span></p>` : ''}
        </article>
      `;
    })
    .join('');

  return `
    <div class="cbt-shell">
      <header class="cbt-header">
        <div class="container cbt-header-inner">
          <div style="min-width:0">
            <div class="cbt-title">${medium === 'HI' ? 'परिणाम एवं विश्लेषण' : 'Result & Diagnostic Review'} · ${esc(meta.title)}</div>
            <div class="cbt-sub">${esc(rules.label)}</div>
          </div>
          <div class="cbt-controls">
            <button type="button" class="btn btn-secondary btn-sm" data-testid="language-toggle" data-action="cbt-toggle-lang" aria-pressed="${medium === 'HI' ? 'true' : 'false'}" aria-label="${medium === 'EN' ? 'Switch language to Hindi' : 'Switch language to English'}">
              ${icon('languages', 'icon icon-sm text-blue')}
              <span>${medium === 'EN' ? 'EN → हिन्दी' : 'हिन्दी → EN'}</span>
            </button>
            <button type="button" class="btn btn-primary btn-sm" data-action="cbt-exit">
              ${icon('arrowLeft', 'icon icon-sm')} ${medium === 'HI' ? 'डैशबोर्ड पर लौटें' : 'Back to Dashboard'}
            </button>
          </div>
        </div>
      </header>

      <main class="container cbt-main stack-24" style="max-width:1280px">
        <section class="grid-kpi-6">
          <div class="card card-compact"><div class="text-11 text-subtle">${medium === 'HI' ? 'मेरिट शुद्ध अंक' : 'Merit Net Score'}</div><div class="kpi-value kpi-value-sm text-blue">${s.meritScore} / ${s.meritMaxScore}</div></div>
          <div class="card card-compact"><div class="text-11 text-subtle">${medium === 'HI' ? 'भाषा अर्हता' : 'Language Qualifying'}</div><div class="kpi-value kpi-value-sm ${s.languageQualified === null ? 'text-faint' : s.languageQualified ? 'text-emerald' : 'text-red'}">${s.languageQualified === null ? 'N/A' : s.languageQualified ? (medium === 'HI' ? 'उत्तीर्ण' : 'PASS') : (medium === 'HI' ? 'अनुत्तीर्ण' : 'FAIL')}</div></div>
          <div class="card card-compact"><div class="text-11 text-subtle">${medium === 'HI' ? 'सही (+1)' : 'Correct (+1)'}</div><div class="kpi-value kpi-value-sm text-emerald">${s.correct}</div></div>
          <div class="card card-compact"><div class="text-11 text-subtle">${medium === 'HI' ? 'गलत' : 'Wrong'}</div><div class="kpi-value kpi-value-sm text-red">${s.wrong}</div></div>
          <div class="card card-compact"><div class="text-11 text-subtle">${medium === 'HI' ? 'विकल्प E (0)' : 'Option E Skip (0)'}</div><div class="kpi-value kpi-value-sm text-amber">${s.optionE}</div></div>
          <div class="card card-compact"><div class="text-11 text-subtle">${medium === 'HI' ? 'खाली प्रश्न' : 'Blank Penalty'}</div><div class="kpi-value kpi-value-sm">${s.blank}</div></div>
        </section>

        <section class="card stack-12">
          <h2 class="section-title-sm">${medium === 'HI' ? 'खंड-वार विश्लेषण · प्रयुक्त समय:' : 'Section-wise Diagnostic Breakdown · Time Used:'} ${esc(formatTimeMMSS(submittedAttempt.durationUsedSec))}</h2>
          <div class="table-wrap-plain">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${medium === 'HI' ? 'खंड' : 'Section'}</th>
                  <th>${medium === 'HI' ? 'सही' : 'Correct'}</th>
                  <th>${medium === 'HI' ? 'गलत' : 'Wrong'}</th>
                  <th>${medium === 'HI' ? 'विकल्प E' : 'Option E'}</th>
                  <th>${medium === 'HI' ? 'खाली' : 'Blank'}</th>
                  <th>${medium === 'HI' ? 'सटीकता' : 'Accuracy'}</th>
                  <th class="num">${medium === 'HI' ? 'शुद्ध अंक' : 'Net Score'}</th>
                </tr>
              </thead>
              <tbody>${sectionRows}</tbody>
            </table>
          </div>
        </section>

        <section class="stack-12">
          <div class="flex-between">
            <h2 class="section-title">${medium === 'HI' ? 'प्रश्न-वार हल' : 'Question-by-Question Solutions'} (${reviewQuestions.length})</h2>
            <div class="flex-wrap-gap">${filterButtons}</div>
          </div>
          <div class="stack-12">${cards || '<div class="empty-box">No questions match this filter.</div>'}</div>
        </section>
      </main>
    </div>
  `;
}

export function renderCbtRunner(session) {
  if (session.submittedAttempt) {
    return renderReviewView(session);
  }

  const {
    meta,
    questions,
    rules,
    medium,
    answers,
    marked,
    currentIdx,
    activeSection,
    remainingSec,
    showConfirmModal,
    showMobilePalette,
  } = session;

  const currentQ = questions[currentIdx];
  const activeDisplay = currentQ ? resolveQuestionDisplay(currentQ, medium) : null;
  const chosenForCurrent = currentQ ? answers[currentQ.id] : undefined;
  const isMarked = currentQ ? marked.has(currentQ.id) : false;

  const sectionTabs = meta.sections
    .map((sec) => {
      const secQs = questions.filter((q) => q.section === sec);
      const secDone = secQs.filter((q) => Boolean(answers[q.id])).length;
      return `
        <button type="button" class="sec-pill ${activeSection === sec ? 'active' : ''}" data-action="cbt-section" data-sec="${esc(sec)}">
          ${esc(medium === 'HI' ? SECTION_LABEL_HI[sec] : sec)} (${secDone}/${secQs.length})
        </button>
      `;
    })
    .join('');

  const optionsHtml = activeDisplay
    ? ['A', 'B', 'C', 'D', 'E']
        .map((k) => {
          const selected = chosenForCurrent === k;
          const cls = selected ? (k === 'E' ? 'selected-e' : 'selected') : '';
          return `
            <button type="button" role="radio" aria-checked="${selected ? 'true' : 'false'}" class="cbt-opt-btn ${cls}" data-action="cbt-option" data-key="${k}">
              <span class="cbt-opt-key">${k}</span>
              <span style="flex:1;padding-top:2px;line-height:1.4">
                ${esc(activeDisplay.options[k])}
                ${
                  k === 'E' && rules.id === 'TRE4'
                    ? `<span class="cbt-opt-hint">${
                        medium === 'HI'
                          ? 'सुरक्षित छोड़ें (0 दंड; यदि "उपर्युक्त में से कोई नहीं" वास्तव में सही हो तो +1 अंक)'
                          : 'Safe skip (0 penalty if not the true answer; +1 if "None of the above" is genuinely right)'
                      }</span>`
                    : ''
                }
              </span>
            </button>
          `;
        })
        .join('')
    : '';

  let liveAnswered = 0;
  let liveOptE = 0;
  let liveBlank = 0;
  for (const q of questions) {
    const a = answers[q.id];
    if (!a) liveBlank += 1;
    else if (a === 'E') liveOptE += 1;
    else liveAnswered += 1;
  }

  const paletteMarkup = renderPalette(session);

  return `
    <div class="cbt-shell">
      <header class="cbt-header">
        <div class="container cbt-header-inner">
          <div class="cbt-title-wrap">
            <button type="button" class="btn-icon" data-action="cbt-exit" aria-label="Exit test">${icon('arrowLeft', 'icon')}</button>
            <div style="min-width:0">
              <div class="cbt-title">${esc(meta.title)}</div>
              <div class="cbt-sub">${esc(rules.id === 'TRE4' ? 'TRE-4: +1, −1/3 wrong, −1/3 blank, 0 for E' : rules.label)}</div>
            </div>
          </div>
          <div class="cbt-controls">
            <div class="timer-box ${remainingSec < 300 ? 'low' : ''}" id="cbt-timer" aria-live="polite">
              ${icon('clock', 'icon icon-sm')}
              <span id="cbt-timer-text">${esc(formatTimeMMSS(remainingSec))}</span>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" data-testid="language-toggle" data-action="cbt-toggle-lang" aria-pressed="${medium === 'HI' ? 'true' : 'false'}" aria-label="${medium === 'EN' ? 'Switch language to Hindi' : 'Switch language to English'}">
              ${icon('languages', 'icon icon-sm text-blue')}
              <span>${medium === 'EN' ? 'EN → हिन्दी' : 'हिन्दी → EN'}</span>
            </button>
            <button type="button" class="btn-icon palette-mobile-toggle" data-action="cbt-open-palette" aria-label="Open question palette">
              ${icon('grid', 'icon')}
            </button>
          </div>
        </div>
        <div class="section-bar">
          <div class="container section-bar-inner">${sectionTabs}</div>
        </div>
      </header>

      <main class="container cbt-main">
        <div class="grid-12">
          <section class="card col-span-8 xl-span-9 cbt-q-card">
            ${
              currentQ && activeDisplay
                ? `
                  <div>
                    <div class="cbt-q-meta">
                      <span class="font-bold tabular-nums" style="color:var(--text)">
                        ${medium === 'HI' ? 'प्रश्न' : 'Question'} ${currentIdx + 1} ${medium === 'HI' ? '/' : 'of'} ${questions.length}
                        <span class="font-medium text-subtle" style="margin-left:4px">(${esc(currentQ.label || `Q${currentQ.qNo}`)} · ${esc(medium === 'HI' ? SECTION_LABEL_HI[currentQ.section] : currentQ.section)})</span>
                      </span>
                      <span class="text-subtle">${esc(currentQ.subject)} · ${esc(currentQ.difficulty)}</span>
                    </div>

                    ${
                      activeDisplay.isTextFallback
                        ? `<div class="notice-bar" style="margin-top:12px">
                            <span>इस प्रश्न का हिन्दी अनुवाद उपलब्ध नहीं है — अंग्रेजी संस्करण दिखाया जा रहा है (5 नए 120-प्रश्नों वाले मॉक पूर्णतः द्विभाषी हैं)।</span>
                            <button type="button" data-action="cbt-toggle-lang" style="font-weight:700;text-decoration:underline;color:var(--amber-ink)">EN देखें</button>
                          </div>`
                        : ''
                    }

                    <div class="cbt-q-stem">${esc(activeDisplay.text)}</div>
                    <div class="cbt-options" role="radiogroup" aria-label="${medium === 'HI' ? 'उत्तर विकल्प' : 'Answer options'}">${optionsHtml}</div>
                  </div>
                `
                : ''
            }

            <div class="cbt-footer">
              <div class="flex-wrap-gap">
                <button type="button" class="btn btn-secondary btn-sm ${isMarked ? 'btn-marked' : ''}" data-action="cbt-toggle-mark">
                  ${icon('flag', 'icon icon-sm')}
                  ${medium === 'HI' ? (isMarked ? 'चिह्न हटाएँ' : 'समीक्षा हेतु चिह्नित') : (isMarked ? 'Unmark Review' : 'Mark for Review')}
                </button>
                <button type="button" class="btn btn-secondary btn-sm" data-action="cbt-clear" ${chosenForCurrent ? '' : 'disabled'}>
                  ${medium === 'HI' ? 'उत्तर हटाएँ' : 'Clear Response'}
                </button>
                ${
                  !chosenForCurrent && rules.blankPenalty > 0
                    ? `<span class="text-11 font-medium text-red">${medium === 'HI' ? 'खाली छोड़ने पर −1/3 अंक कटेंगे — उत्तर या विकल्प E चुनें' : 'Blank burns −1/3 mark — pick an answer or Option E'}</span>`
                    : ''
                }
              </div>
              <div class="flex-wrap-gap">
                <button type="button" class="btn btn-secondary btn-sm" data-action="cbt-prev" ${currentIdx === 0 ? 'disabled' : ''}>
                  ${icon('arrowLeft', 'icon icon-sm')} ${medium === 'HI' ? 'पिछला' : 'Prev'}
                </button>
                ${
                  currentIdx < questions.length - 1
                    ? `<button type="button" class="btn btn-primary btn-sm" data-action="cbt-next">${medium === 'HI' ? 'अगला' : 'Next'} ${icon('arrowRight', 'icon icon-sm')}</button>`
                    : `<button type="button" class="btn btn-emerald btn-sm" data-action="cbt-open-submit">${medium === 'HI' ? 'जमा करें' : 'Finish & Submit'}</button>`
                }
              </div>
            </div>
          </section>

          <aside class="palette-desktop col-span-4 xl-span-3">
            <div class="card card-compact palette-sticky">
              <h2 class="section-title-sm" style="margin-bottom:12px">${medium === 'HI' ? 'प्रश्न पैलेट' : 'Question Palette'}</h2>
              ${paletteMarkup}
            </div>
          </aside>
        </div>
      </main>

      ${
        showMobilePalette
          ? `<div class="backdrop backdrop-drawer" data-action="cbt-close-palette-bg">
              <div class="drawer-card">
                <div class="flex-between" style="margin-bottom:14px">
                  <h2 class="section-title-sm">${medium === 'HI' ? 'प्रश्न पैलेट' : 'Question Palette'}</h2>
                  <button type="button" class="btn-icon" data-action="cbt-close-palette" aria-label="Close question palette">${icon('x', 'icon')}</button>
                </div>
                ${paletteMarkup}
              </div>
            </div>`
          : ''
      }

      ${
        showConfirmModal
          ? `<div class="backdrop" role="dialog" aria-modal="true" aria-labelledby="submit-modal-title">
              <div class="modal-card stack-16">
                <h2 id="submit-modal-title" class="section-title">${medium === 'HI' ? 'टेस्ट जमा करें और परिणाम देखें?' : 'Submit Test & View Results?'}</h2>
                <div class="ev-grid">
                  <div class="ev-box" style="background:var(--blue-soft);border-color:var(--blue-border)">
                    <div class="text-11 text-subtle">${medium === 'HI' ? 'उत्तर दिया' : 'Answered'}</div>
                    <div class="font-display font-bold text-blue tabular-nums" style="font-size:20px;margin-top:4px">${liveAnswered}</div>
                  </div>
                  <div class="ev-box" style="background:var(--amber-soft);border-color:var(--amber-border)">
                    <div class="text-11 text-subtle">${medium === 'HI' ? 'विकल्प E' : 'Option E'}</div>
                    <div class="font-display font-bold text-amber tabular-nums" style="font-size:20px;margin-top:4px">${liveOptE}</div>
                  </div>
                  <div class="ev-box ev-box-red">
                    <div class="text-11 text-subtle">${medium === 'HI' ? 'खाली' : 'Blank'}</div>
                    <div class="font-display font-bold text-red tabular-nums" style="font-size:20px;margin-top:4px">${liveBlank}</div>
                  </div>
                </div>
                ${
                  liveBlank > 0 && rules.blankPenalty > 0
                    ? `<p class="text-xs font-medium text-red" style="display:flex;align-items:flex-start;gap:6px">
                        ${icon('alertTriangle', 'icon')}
                        <span>${
                          medium === 'HI'
                            ? `चेतावनी: TRE-4 नियम के अनुसार ${liveBlank} खाली प्रश्न(ों) पर −${(liveBlank / 3).toFixed(2)} अंक कटेंगे! अनुमान के बजाय विकल्प E चुनें।`
                            : `Warning: ${liveBlank} blank question(s) will incur −${(liveBlank / 3).toFixed(2)} marks under TRE-4 rules! Consider marking Option E on pure guesses.`
                        }</span>
                      </p>`
                    : ''
                }
                <div class="flex-wrap-gap" style="justify-content:flex-end">
                  <button type="button" class="btn btn-secondary btn-sm" data-action="cbt-cancel-submit">${medium === 'HI' ? 'टेस्ट जारी रखें' : 'Continue Test'}</button>
                  <button type="button" class="btn btn-emerald btn-sm" data-action="cbt-confirm-submit">${medium === 'HI' ? 'जमा की पुष्टि करें' : 'Confirm Submit'}</button>
                </div>
              </div>
            </div>`
          : ''
      }
    </div>
  `;
}
