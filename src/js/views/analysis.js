import { esc, safeHref } from '../dom.js';
import { icon } from '../icons.js';
import { ALL_PYQ_QUESTIONS } from '../data/tests.js';
import {
  EXAMINER_TRAPS,
  PAPER_INVENTORIES,
  REPEATED_QUESTIONS,
  UNASKED_SYLLABUS_UNITS,
} from '../data/analysisMeta.js';
import { EXTERNAL_PYQ_REPORT } from '../data/externalPyqAnalysis.js';
import { buildDistributionByField } from '../utils/analytics.js';
import {
  renderPriorityScatterChart,
  renderStackedDistributionChart,
  renderTopicComparisonChart,
} from '../charts.js';

const PHASE_TABS = [
  { id: 'inventory', label: 'Phase 1: Inventory' },
  { id: 'tagging', label: 'Phase 2: Tagging (420 Qs)' },
  { id: 'patterns', label: 'Phase 3: Patterns' },
  { id: 'behaviour', label: 'Phase 4: Examiner' },
  { id: 'priority', label: 'Phase 5: Priority' },
  { id: 'externalReport', label: 'PDF Report' },
];

function renderTrend(trend) {
  if (trend === 'Rising') {
    return `<span class="font-medium text-emerald" style="display:inline-flex;align-items:center;gap:4px">${icon('trendingUp', 'icon icon-sm')} Rising</span>`;
  }
  if (trend === 'Falling') {
    return `<span class="font-medium text-amber" style="display:inline-flex;align-items:center;gap:4px">${icon('trendingDown', 'icon icon-sm')} Falling</span>`;
  }
  return `<span class="font-medium text-subtle" style="display:inline-flex;align-items:center;gap:4px">${icon('minus', 'icon icon-sm')} Stable</span>`;
}

export function renderAnalysisView({ priorityRows, progress, state }) {
  const {
    phase,
    search,
    paperFilter,
    sectionFilter,
    diffFilter,
    flaggedOnly,
    biharOnly,
    caOnly,
    expandedQ,
    visibleLimit,
    patternSection,
  } = state;

  const flaggedQuestions = ALL_PYQ_QUESTIONS.filter((q) => Boolean(q.flag));

  const tabsHtml = PHASE_TABS.map(
    (t) =>
      `<button type="button" class="phase-tab ${phase === t.id ? 'active' : ''}" data-action="analysis-phase" data-phase="${esc(t.id)}">${esc(t.label)}</button>`,
  ).join('');

  let bodyHtml = '';

  if (phase === 'inventory') {
    const cards = PAPER_INVENTORIES.map((p) => {
      const partsHtml = p.parts
        .map(
          (part) => `
          <div class="meta-dl-row">
            <dt>${esc(part.name)} <span class="text-faint">(${esc(part.range)})</span></dt>
            <dd class="tabular-nums font-semibold">${esc(part.count)} Qs · ${esc(part.percent)}%</dd>
          </div>
        `,
        )
        .join('');
      return `
        <article class="card card-flex">
          <div>
            <div class="flex-between" style="align-items:flex-start">
              <h2 class="section-title-sm">${esc(p.title)}</h2>
              <span class="text-xs font-semibold text-blue tabular-nums">${esc(p.readableQuestions)}/${esc(p.totalQuestions)} Qs</span>
            </div>
            <div class="text-11 text-subtle" style="margin-top:4px">${esc(p.bookletCode)} · ${esc(p.series)} · ${esc(p.examDate)}</div>
            <div class="text-11 font-medium" style="margin-top:2px;color:var(--text-secondary)">${esc(p.shift)} · ${esc(p.status)}</div>
            <dl class="meta-dl">
              <div class="meta-dl-row"><dt>Date source</dt><dd>${esc(p.dateSource)}</dd></div>
              <div class="meta-dl-row"><dt>Duration / Max marks</dt><dd class="tabular-nums">${esc(p.durationMin)} min / ${esc(p.maxMarks)}</dd></div>
              <div class="meta-dl-row"><dt>Negative marking</dt><dd>${esc(p.negativeMarking)}</dd></div>
            </dl>
            <dl class="meta-dl">
              <div class="text-xs font-semibold" style="color:var(--text);margin-bottom:2px">Section Split (%)</div>
              ${partsHtml}
            </dl>
          </div>
          <div class="text-xs text-muted" style="border-top:1px solid var(--surface-subtle);padding-top:12px">
            <p><strong style="color:var(--text)">Gaps:</strong> ${esc(p.gaps)}</p>
            <p style="margin-top:6px">${esc(p.notes)}</p>
          </div>
        </article>
      `;
    }).join('');

    bodyHtml = `
      <div class="stack-20">
        <div class="grid-3">${cards}</div>
        <div class="card">
          <h3 class="section-title-sm">Structural Comparison Warning (Why Percentages Beat Raw Counts)</h3>
          <p class="text-sm text-muted" style="margin-top:6px">
            TRE-1&apos;s attached booklet contains <strong>120 questions</strong> (40 GS + 80 Maths, Language conducted separately), while TRE-2 and TRE-3 contain <strong>150 questions</strong> (30 Language + 40 GS + 80 Maths). All Phase 3 &amp; Phase 5 comparisons normalize every topic against its <em>own section denominator</em> (80 for Maths, 40 for GS, 30 for Language). Urdu &amp; Bangla optional pages inside the TRE-3 PDF are excluded from counts to avoid double-counting against Hindi (H-9 to H-30).
          </p>
        </div>
      </div>
    `;
  } else if (phase === 'tagging') {
    const qLower = search.trim().toLowerCase();
    const filtered = ALL_PYQ_QUESTIONS.filter((q) => {
      if (paperFilter !== 'ALL' && q.paperId !== paperFilter) return false;
      if (sectionFilter !== 'ALL' && q.section !== sectionFilter) return false;
      if (diffFilter !== 'ALL' && q.difficulty !== diffFilter) return false;
      if (flaggedOnly && !q.flag) return false;
      if (biharOnly && !q.biharSpecific) return false;
      if (caOnly && !q.currentAffairs) return false;
      if (qLower) {
        const hay = `${q.paperId} Q${q.qNo} ${q.label || ''} ${q.subject} ${q.topic} ${q.subtopic} ${q.ncertRef} ${q.textEn} ${q.flag || ''}`.toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });

    const rowsHtml = filtered
      .slice(0, visibleLimit)
      .map((q) => {
        const isOpen = expandedQ === q.id;
        const diffCls = q.difficulty === 'Easy' ? 'text-emerald' : q.difficulty === 'Hard' ? 'text-red' : 'text-amber';
        const tags = [q.biharSpecific ? 'Bihar' : null, q.currentAffairs ? 'CA' : null, q.flag ? 'Flag' : null]
          .filter(Boolean)
          .join(' · ') || '—';
        let detailRow = '';
        if (isOpen) {
          const text = progress.medium === 'HI' && q.textHi ? q.textHi : q.textEn;
          const opts = ['A', 'B', 'C', 'D', 'E']
            .map((k) => {
              const ot = progress.medium === 'HI' && q.optionsHi && q.optionsHi[k] ? q.optionsHi[k] : q.optionsEn[k];
              return `<div class="opt-chip ${q.answer === k ? 'correct' : ''}">(${k}) ${esc(ot)}</div>`;
            })
            .join('');
          detailRow = `
            <tr>
              <td colspan="9" class="expanded-cell">
                <p class="font-medium text-sm break-words" style="color:var(--text)">${esc(text)}</p>
                <div class="opt-grid">${opts}</div>
                <p class="text-xs text-muted" style="margin-top:10px">
                  <strong style="color:var(--text)">Verified Solution:</strong> ${esc(q.explanation)}
                </p>
                ${q.flag ? `<p class="text-xs font-medium text-amber" style="margin-top:6px;display:flex;align-items:flex-start;gap:6px">${icon('alertTriangle', 'icon icon-sm')}<span>Analyst Flag: ${esc(q.flag)}</span></p>` : ''}
              </td>
            </tr>
          `;
        }
        return `
          <tr>
            <td class="font-semibold whitespace-nowrap tabular-nums" style="color:var(--text)">${esc(q.paperId)} · ${esc(q.label || `Q${q.qNo}`)}</td>
            <td class="whitespace-nowrap">${esc(q.subject)}</td>
            <td>
              <div class="font-medium" style="color:var(--text)">${esc(q.topic)}</div>
              <div class="text-11 text-subtle">${esc(q.subtopic)}</div>
            </td>
            <td class="text-subtle">${esc(q.ncertRef)}</td>
            <td class="whitespace-nowrap" style="text-transform:capitalize">${esc(q.qType)}</td>
            <td class="font-semibold whitespace-nowrap ${diffCls}">${esc(q.difficulty)}</td>
            <td class="text-11 text-subtle whitespace-nowrap">${esc(tags)}</td>
            <td class="font-bold text-blue whitespace-nowrap">${esc(q.answer)}</td>
            <td class="num">
              <button type="button" class="btn-link" data-action="analysis-expand" data-qid="${esc(q.id)}">
                ${isOpen ? `Hide ${icon('chevronUp', 'icon icon-sm')}` : `View ${icon('chevronDown', 'icon icon-sm')}`}
              </button>
            </td>
          </tr>
          ${detailRow}
        `;
      })
      .join('');

    bodyHtml = `
      <div class="stack-16">
        <div class="card card-compact stack-12">
          <div class="flex-wrap-gap" style="width:100%">
            <div class="search-wrap">
              ${icon('search', 'icon')}
              <input type="text" class="input" data-action="analysis-search" value="${esc(search)}" placeholder="Search question text, topic, NCERT chapter, or Q# (e.g. Q139, trigonometry, Kunwar)..." />
            </div>
            <select class="select" data-action="analysis-paper" aria-label="Filter by paper">
              <option value="ALL" ${paperFilter === 'ALL' ? 'selected' : ''}>All Papers</option>
              <option value="TRE-1" ${paperFilter === 'TRE-1' ? 'selected' : ''}>TRE-1</option>
              <option value="TRE-2" ${paperFilter === 'TRE-2' ? 'selected' : ''}>TRE-2</option>
              <option value="TRE-3" ${paperFilter === 'TRE-3' ? 'selected' : ''}>TRE-3</option>
            </select>
            <select class="select" data-action="analysis-section" aria-label="Filter by section">
              <option value="ALL" ${sectionFilter === 'ALL' ? 'selected' : ''}>All Sections</option>
              <option value="Mathematics" ${sectionFilter === 'Mathematics' ? 'selected' : ''}>Mathematics</option>
              <option value="GS" ${sectionFilter === 'GS' ? 'selected' : ''}>General Studies</option>
              <option value="Language" ${sectionFilter === 'Language' ? 'selected' : ''}>Language</option>
            </select>
            <select class="select" data-action="analysis-diff" aria-label="Filter by difficulty">
              <option value="ALL" ${diffFilter === 'ALL' ? 'selected' : ''}>All Difficulty</option>
              <option value="Easy" ${diffFilter === 'Easy' ? 'selected' : ''}>Easy</option>
              <option value="Medium" ${diffFilter === 'Medium' ? 'selected' : ''}>Medium</option>
              <option value="Hard" ${diffFilter === 'Hard' ? 'selected' : ''}>Hard</option>
            </select>
          </div>
          <div class="flex-between">
            <div class="flex-wrap-gap" style="gap:16px">
              <label class="checkbox-label"><input type="checkbox" data-action="analysis-flagged" ${flaggedOnly ? 'checked' : ''} /> Flagged / Misprints / Traps (${flaggedQuestions.length})</label>
              <label class="checkbox-label"><input type="checkbox" data-action="analysis-bihar" ${biharOnly ? 'checked' : ''} /> Bihar-specific</label>
              <label class="checkbox-label"><input type="checkbox" data-action="analysis-ca" ${caOnly ? 'checked' : ''} /> Current Affairs</label>
            </div>
            <span class="text-xs font-medium text-subtle tabular-nums">Showing ${Math.min(visibleLimit, filtered.length)} of ${filtered.length} matching questions</span>
          </div>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Paper / Q#</th>
                <th>Subject</th>
                <th>Topic / Subtopic</th>
                <th>NCERT / SCERT</th>
                <th>Type</th>
                <th>Difficulty</th>
                <th>Tags</th>
                <th>Key</th>
                <th class="num">Solve</th>
              </tr>
            </thead>
            <tbody>${rowsHtml || '<tr><td colspan="9" class="center text-subtle" style="padding:24px">No matching questions found.</td></tr>'}</tbody>
          </table>
        </div>

        ${
          filtered.length > visibleLimit
            ? `<div style="text-align:center">
                <button type="button" class="btn btn-secondary btn-sm" data-action="analysis-load-more">
                  Load next 100 questions (${filtered.length - visibleLimit} remaining)
                </button>
              </div>`
            : ''
        }
      </div>
    `;
  } else if (phase === 'patterns') {
    const topicDist = buildDistributionByField(ALL_PYQ_QUESTIONS, (q) => q.topic, patternSection);
    const diffDist = buildDistributionByField(ALL_PYQ_QUESTIONS, (q) => q.difficulty, patternSection);
    const typeDist = buildDistributionByField(ALL_PYQ_QUESTIONS, (q) => q.qType, patternSection);

    const secBtns = ['Mathematics', 'GS', 'Language']
      .map(
        (sec) =>
          `<button type="button" class="seg-btn ${patternSection === sec ? 'active' : ''}" data-action="analysis-pattern-sec" data-val="${esc(sec)}">${esc(sec)}</button>`,
      )
      .join('');

    const repeatRows = REPEATED_QUESTIONS.map(
      (r) => `
      <tr>
        <td class="font-semibold whitespace-nowrap" style="color:var(--text)">${esc(r.patternType)}</td>
        <td class="whitespace-nowrap">${esc(r.topic)}</td>
        <td class="font-mono text-11 text-blue whitespace-nowrap">${esc(r.refs)}</td>
        <td>
          <div>${esc(r.summary)}</div>
          <div class="text-11 font-medium text-emerald" style="margin-top:2px">${esc(r.answerHint)}</div>
        </td>
      </tr>
    `,
    ).join('');

    const unaskedRows = UNASKED_SYLLABUS_UNITS.map(
      (u) => `
      <tr>
        <td>
          <div class="font-semibold" style="color:var(--text)">${esc(u.unit)}</div>
          <div class="text-11 text-subtle">${esc(u.subtopics)}</div>
        </td>
        <td class="whitespace-nowrap">${esc(u.level)}</td>
        <td class="font-medium text-amber whitespace-nowrap">${esc(u.pyqPresence)}</td>
        <td>${esc(u.advice)}</td>
      </tr>
    `,
    ).join('');

    bodyHtml = `
      <div class="stack-20">
        <div class="flex-between">
          <h2 class="section-title">Normalized Topic Share across TRE-1, TRE-2 &amp; TRE-3</h2>
          <div class="segmented">${secBtns}</div>
        </div>
        <div class="card">${renderTopicComparisonChart(topicDist)}</div>
        <div class="grid-2-lg">
          <div class="card">${renderStackedDistributionChart(`${patternSection} Difficulty Mix`, diffDist, ['#15803D', '#B45309', '#B91C1C'])}</div>
          <div class="card">${renderStackedDistributionChart(`${patternSection} Question Type Mix`, typeDist, ['#1D4ED8', '#0284C7', '#475569', '#B45309', '#15803D', '#7C3AED', '#DC2626'])}</div>
        </div>
        <div class="card stack-12">
          <div>
            <h3 class="section-title">Repeated, Near-Repeated &amp; Recurring Formula Patterns</h3>
            <p class="section-subtitle">Verified directly from attached booklets — examiners recycle exact wording and formula templates.</p>
          </div>
          <div class="table-wrap-plain">
            <table class="data-table">
              <thead><tr><th>Pattern</th><th>Topic</th><th>Exact References</th><th>Summary &amp; Takeaway</th></tr></thead>
              <tbody>${repeatRows}</tbody>
            </table>
          </div>
        </div>
        <div class="card stack-12">
          <div>
            <h3 class="section-title">Syllabus Topics Not Yet Asked (Gap Audit)</h3>
            <p class="section-subtitle">Comparison of the TRE 4.0 syllabus guide (Advt. 15/2026) against 240 actual Class 9–10 Maths PYQs.</p>
          </div>
          <div class="table-wrap-plain">
            <table class="data-table">
              <thead><tr><th>Unit</th><th>Level</th><th>PYQ Presence</th><th>Recommended Action</th></tr></thead>
              <tbody>${unaskedRows}</tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  } else if (phase === 'behaviour') {
    const trapCards = EXAMINER_TRAPS.map(
      (t) => `
      <div class="card card-flex">
        <div class="stack-8">
          <h3 class="section-title-sm">${esc(t.trapName)}</h3>
          <div class="text-xs font-medium text-amber">${esc(t.frequency)}</div>
          <p class="text-xs text-muted">${esc(t.mechanism)}</p>
          <p class="text-11 text-subtle"><strong>Evidence:</strong> ${esc(t.examples)}</p>
        </div>
        <div class="text-xs font-medium text-emerald" style="border-top:1px solid var(--surface-subtle);padding-top:10px">
          Counter: ${esc(t.counterMeasure)}
        </div>
      </div>
    `,
    ).join('');

    const anomalyRows = flaggedQuestions
      .map(
        (q) => `
        <tr>
          <td class="font-semibold whitespace-nowrap tabular-nums" style="color:var(--text)">${esc(q.paperId)} · ${esc(q.label || `Q${q.qNo}`)}</td>
          <td class="whitespace-nowrap">${esc(q.topic)}</td>
          <td class="font-bold text-blue whitespace-nowrap">${esc(q.answer)}</td>
          <td class="text-amber">${esc(q.flag)}</td>
        </tr>
      `,
      )
      .join('');

    bodyHtml = `
      <div class="stack-20">
        <div class="grid-3">${trapCards}</div>
        <div class="card stack-12">
          <h3 class="section-title">Depth vs NCERT / SCERT Benchmarks</h3>
          <div class="grid-3">
            <div class="ev-box" style="text-align:left;padding:14px">
              <div class="font-semibold text-xs" style="color:var(--text)">Mathematics (80 Marks)</div>
              <p class="text-xs text-muted" style="margin-top:6px">Core depth is <strong>NCERT/SCERT Class 8–10</strong>, not Graduation Honours. Expect ~20–24 rapid commercial arithmetic items plus direct textbook Mensuration, Trig, Stats, and Circle theorems.</p>
            </div>
            <div class="ev-box" style="text-align:left;padding:14px">
              <div class="font-semibold text-xs" style="color:var(--text)">General Studies (40 Marks)</div>
              <p class="text-xs text-muted" style="margin-top:6px">Strict 8+8+8+8+8 blueprint: Class 9–10 Science concepts, Modern History dates/personalities (heavy Bihar 1857–1946 lens), Indian/Bihar rivers &amp; soils, 8 elementary math items, and 6–8 recent CA items.</p>
            </div>
            <div class="ev-box" style="text-align:left;padding:14px">
              <div class="font-semibold text-xs" style="color:var(--text)">Language (30 Qualifying)</div>
              <p class="text-xs text-muted" style="margin-top:6px">Simple Class 6–10 level. In TRE-3, 12+ marks came straight from 3 short unseen passages (1 English + 2 Hindi). Basic sandhi, samas, articles, and synonyms comfortably clear the 9/30 floor.</p>
            </div>
          </div>
        </div>
        <div class="card stack-12">
          <div>
            <h3 class="section-title">Complete Flagged Question &amp; Anomaly Audit (${flaggedQuestions.length} Items)</h3>
            <p class="section-subtitle">Questions flagged for print typos, omitted answers (Option E), dual valid choices (Option D), or EN/HI translation drift.</p>
          </div>
          <div class="table-wrap-plain table-scroll-y">
            <table class="data-table">
              <thead><tr><th>Paper / Q#</th><th>Topic</th><th>Verified Key</th><th>Forensic Flag Note</th></tr></thead>
              <tbody>${anomalyRows}</tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  } else if (phase === 'priority') {
    const pRows = priorityRows
      .map((row) => {
        const isWeak = progress.weakTopics.includes(row.topic);
        const isMastered = progress.masteredTopics.includes(row.topic);
        const tierCls = row.tier === 'A' ? 'text-blue font-bold' : row.tier === 'B' ? 'text-amber font-bold' : 'text-subtle font-semibold';
        return `
          <tr>
            <td class="whitespace-nowrap ${tierCls}">Tier ${esc(row.tier)}</td>
            <td>
              <div class="font-semibold" style="color:var(--text)">${esc(row.topic)} <span class="text-faint font-medium">· ${esc(row.section)}</span></div>
              <div class="text-11 text-subtle">${esc(row.chapters)}</div>
            </td>
            <td class="tabular-nums whitespace-nowrap text-subtle">${esc(row.tre1Pct)}% / ${esc(row.tre2Pct)}% / ${esc(row.tre3Pct)}%</td>
            <td class="num font-semibold" style="color:var(--text)">${esc(row.weightedPct.toFixed(1))}%</td>
            <td class="num font-semibold text-blue">${esc(row.expectedMarks)}</td>
            <td class="whitespace-nowrap">${renderTrend(row.trend)}</td>
            <td class="whitespace-nowrap">${esc(row.effort)}</td>
            <td class="center"><input type="checkbox" data-action="toggle-weak" data-topic="${esc(row.topic)}" aria-label="Mark ${esc(row.topic)} as weak area" ${isWeak ? 'checked' : ''} style="accent-color:var(--amber);cursor:pointer" /></td>
            <td class="center"><input type="checkbox" data-action="toggle-mastered" data-topic="${esc(row.topic)}" aria-label="Mark ${esc(row.topic)} as mastered" ${isMastered ? 'checked' : ''} style="accent-color:var(--emerald);cursor:pointer" /></td>
          </tr>
        `;
      })
      .join('');

    bodyHtml = `
      <div class="stack-20">
        <div class="card">
          <div class="flex-between" style="margin-bottom:12px">
            <div>
              <h2 class="section-title">Expected Marks vs Study Effort Matrix</h2>
              <p class="section-subtitle">Formula: Weighted Share = (3×TRE-3 + 2×TRE-2 + 1×TRE-1) / 6 · Weak areas receive a 1.25× priority boost</p>
            </div>
            <div class="flex-wrap-gap text-xs text-subtle">
              <span class="legend-item"><span class="legend-dot" style="background:#1D4ED8;border-radius:50%"></span>Tier A</span>
              <span class="legend-item"><span class="legend-dot" style="background:#B45309;border-radius:50%"></span>Tier B</span>
              <span class="legend-item"><span class="legend-dot" style="background:#64748B;border-radius:50%"></span>Tier C</span>
            </div>
          </div>
          ${renderPriorityScatterChart(priorityRows)}
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Tier</th>
                <th>Topic &amp; Exact Chapters</th>
                <th>T1 / T2 / T3 (%)</th>
                <th class="num">Weighted %</th>
                <th class="num">Exp. Marks</th>
                <th>Trend</th>
                <th>Effort</th>
                <th class="center">Weak Area</th>
                <th class="center">Mastered</th>
              </tr>
            </thead>
            <tbody>${pRows}</tbody>
          </table>
        </div>
      </div>
    `;
  } else {
    // External 8-page PDF PYQ analysis report
    const R = EXTERNAL_PYQ_REPORT;
    bodyHtml = `
      <div class="stack-20">
        <div class="card flex-between" style="align-items:flex-start">
          <div class="stack-8" style="max-width:780px">
            <h2 class="section-title">${esc(R.title)}</h2>
            <p class="text-xs text-subtle">Report date: ${esc(R.date)} · 360 questions (Language omitted; 120 GS + 240 Maths)</p>
            <p class="text-xs text-muted">${esc(R.summaryNote)}</p>
          </div>
          <a href="${safeHref(R.pdfPath)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
            ${icon('externalLink', 'icon icon-sm')} Open Source PDF (8 Pages)
          </a>
        </div>

        <div class="grid-2-lg">
          <section class="card stack-12">
            <h3 class="section-title-sm">What to Do First</h3>
            <ol class="plain-list">${R.firstActions.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
          </section>
          <section class="card-amber stack-8">
            <h3 class="section-title-sm" style="color:var(--amber-ink)">How This Reconciles With Phases 1–5</h3>
            <p class="text-xs" style="line-height:1.6">${esc(R.reconciliationNote)}</p>
          </section>
        </div>

        <section class="card stack-12">
          <h3 class="section-title">Papers Analysed</h3>
          <div class="table-wrap-plain">
            <table class="data-table">
              <thead><tr><th>Paper</th><th>Series</th><th>Questions Used</th><th>Answer Check</th></tr></thead>
              <tbody>
                ${R.papers.map((p) => `<tr><td class="font-semibold" style="color:var(--text)">${esc(p.paper)}</td><td>${esc(p.series)}</td><td class="tabular-nums">${esc(p.questionsUsed)}</td><td>${esc(p.answerCheck)}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        </section>

        <div class="grid-2-lg">
          <section class="card stack-12">
            <h3 class="section-title">Maths Topic Weightage (80 Qs / Paper)</h3>
            <div class="table-wrap-plain">
              <table class="data-table">
                <thead><tr><th>Topic</th><th class="num">T1</th><th class="num">T2</th><th class="num">T3</th><th class="num">Wtd %</th><th>Trend</th></tr></thead>
                <tbody>
                  ${R.mathsTopics.map((r) => `<tr><td class="font-medium" style="color:var(--text)">${esc(r.topic)}</td><td class="num">${esc(r.tre1)}</td><td class="num">${esc(r.tre2)}</td><td class="num font-semibold" style="color:var(--text)">${esc(r.tre3)}</td><td class="num font-bold text-blue">${esc(r.weightedPct.toFixed(1))}%</td><td class="whitespace-nowrap text-subtle">${esc(r.trend)}</td></tr>`).join('')}
                </tbody>
              </table>
            </div>
          </section>
          <section class="card stack-12">
            <h3 class="section-title">General Studies Weightage (40 Qs / Paper)</h3>
            <div class="table-wrap-plain">
              <table class="data-table">
                <thead><tr><th>Topic</th><th class="num">T1</th><th class="num">T2</th><th class="num">T3</th><th class="num">Wtd %</th><th>Trend</th></tr></thead>
                <tbody>
                  ${R.gsTopics.map((r) => `<tr><td class="font-medium" style="color:var(--text)">${esc(r.topic)}</td><td class="num">${esc(r.tre1)}</td><td class="num">${esc(r.tre2)}</td><td class="num font-semibold" style="color:var(--text)">${esc(r.tre3)}</td><td class="num font-bold text-blue">${esc(r.weightedPct.toFixed(1))}%</td><td class="whitespace-nowrap text-subtle">${esc(r.trend)}</td></tr>`).join('')}
                </tbody>
              </table>
            </div>
            <p class="text-11 text-subtle">Elementary maths has been exactly 8 questions every paper (Q1–8 in TRE-1; Q31–38 in TRE-2 and TRE-3).</p>
          </section>
        </div>

        <section class="card stack-12">
          <h3 class="section-title">Maths Question Numbers by Topic</h3>
          <div class="table-wrap-plain">
            <table class="data-table">
              <thead><tr><th>Topic</th><th>TRE-1</th><th>TRE-2</th><th>TRE-3</th></tr></thead>
              <tbody>
                ${R.mathsQMap.map((r) => `<tr><td class="font-semibold whitespace-nowrap" style="color:var(--text)">${esc(r.topic)}</td><td class="font-mono text-11">${esc(r.tre1)}</td><td class="font-mono text-11">${esc(r.tre2)}</td><td class="font-mono text-11">${esc(r.tre3)}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        </section>

        <div class="grid-12">
          <section class="card col-span-5 stack-12">
            <h3 class="section-title">Question Types</h3>
            <div class="table-wrap-plain">
              <table class="data-table">
                <thead><tr><th>Category</th><th class="num">T1</th><th class="num">T2</th><th class="num">T3</th></tr></thead>
                <tbody>
                  ${R.questionTypes.map((r) => `<tr><td>${esc(r.category)}</td><td class="num">${esc(r.tre1)}</td><td class="num">${esc(r.tre2)}</td><td class="num font-semibold" style="color:var(--text)">${esc(r.tre3)}</td></tr>`).join('')}
                </tbody>
              </table>
            </div>
            <p class="text-11 text-subtle">${esc(R.difficultyNote)}</p>
          </section>
          <section class="card col-span-7 stack-12">
            <h3 class="section-title">Repeats Worth Learning (${R.repeats.length})</h3>
            <div class="table-wrap-plain">
              <table class="data-table">
                <thead><tr><th>What Repeated</th><th>Where</th></tr></thead>
                <tbody>
                  ${R.repeats.map((r) => `<tr><td>${esc(r.what)}</td><td class="font-mono text-11 text-blue whitespace-nowrap">${esc(r.where)}</td></tr>`).join('')}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <div class="grid-2-lg">
          <section class="card stack-12">
            <h3 class="section-title">Examiner Habits &amp; Option D/E Breakdown</h3>
            <ul class="plain-list">${R.habits.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
            <div class="ev-box" style="text-align:left;padding:12px;font-size:12px">
              <strong style="color:var(--text)">Option D &amp; E Note:</strong> ${esc(R.optionDENote)}
            </div>
          </section>
          <section class="card stack-12">
            <h3 class="section-title">Common Traps (${R.traps.length})</h3>
            <div class="table-wrap-plain">
              <table class="data-table">
                <thead><tr><th>Trap</th><th>Example</th></tr></thead>
                <tbody>
                  ${R.traps.map((t) => `<tr><td>${esc(t.trap)}</td><td class="font-mono text-11 text-amber whitespace-nowrap">${esc(t.example)}</td></tr>`).join('')}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <div class="grid-12">
          <section class="card col-span-8 stack-12">
            <h3 class="section-title">Maths Priority List &amp; NCERT Chapters (out of 80)</h3>
            <div class="table-wrap-plain">
              <table class="data-table">
                <thead><tr><th>Group</th><th>Topic</th><th class="num">Avg Marks</th><th>NCERT Chapters</th></tr></thead>
                <tbody>
                  ${R.mathsPriority.map((r) => {
                    const cls = r.group.startsWith('A') ? 'text-blue' : r.group.startsWith('B') ? 'text-amber' : 'text-subtle';
                    return `<tr><td class="font-semibold whitespace-nowrap ${cls}">${esc(r.group)}</td><td class="font-semibold whitespace-nowrap" style="color:var(--text)">${esc(r.topic)}</td><td class="num font-semibold" style="color:var(--text)">${esc(r.avgMarks)}</td><td class="text-subtle">${esc(r.chapters)}</td></tr>`;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </section>
          <section class="card col-span-4 stack-12">
            <h3 class="section-title">GS Priority List (out of 40)</h3>
            <div class="table-wrap-plain">
              <table class="data-table">
                <thead><tr><th>Group</th><th>Topic</th><th class="num">Avg</th></tr></thead>
                <tbody>
                  ${R.gsPriority.map((r) => {
                    const cls = r.group.startsWith('A') ? 'text-blue' : 'text-amber';
                    return `<tr><td class="font-semibold whitespace-nowrap ${cls}">${esc(r.group.split(':')[0])}</td><td>${esc(r.topic)}</td><td class="num font-semibold" style="color:var(--text)">${esc(r.avgMarks)}</td></tr>`;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <section class="card stack-12">
          <div>
            <h3 class="section-title">Doubtful Keys &amp; Misprints (${R.doubtfulKeys.length})</h3>
            <p class="section-subtitle">${esc(R.doubtfulKeysIntro)}</p>
          </div>
          <div class="table-wrap-plain">
            <table class="data-table">
              <thead><tr><th>Question</th><th>Issue</th></tr></thead>
              <tbody>
                ${R.doubtfulKeys.map((d) => `<tr><td class="font-mono text-11 font-semibold whitespace-nowrap" style="color:var(--text)">${esc(d.question)}</td><td class="text-amber">${esc(d.issue)}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    `;
  }

  return `
    <div class="stack-24">
      <div class="page-header">
        <h1 class="page-title">Forensic PYQ Analysis (Phases 1–5)</h1>
        <p class="page-subtitle">
          Every count, repeat, and anomaly derives strictly from the three attached booklets (420 legible questions).
        </p>
        <div class="phase-tabs">${tabsHtml}</div>
      </div>
      ${bodyHtml}
    </div>
  `;
}
