import { esc } from '../dom.js';
import { icon } from '../icons.js';
import { STUDY_PLAN_90_DAYS } from '../data/analysisMeta.js';
import { renderScoreTrajectoryChart } from '../charts.js';

export function renderOverviewView({ progress, priorityRows }) {
  const completedDaysCount = progress.completedDays.length;
  const planPct = Math.round((completedDaysCount / 90) * 100);
  const attemptsCount = progress.attempts.length;

  const bestMerit =
    attemptsCount > 0
      ? Math.max(
          ...progress.attempts.map((a) =>
            a.summary.meritMaxScore > 0
              ? Math.round((a.summary.meritScore / a.summary.meritMaxScore) * 1200) / 10
              : 0,
          ),
        )
      : null;

  const avgAccuracy =
    attemptsCount > 0
      ? Math.round(
          (progress.attempts.reduce((s, a) => s + a.summary.accuracyPct, 0) / attemptsCount) * 10,
        ) / 10
      : null;

  const tierARows = priorityRows.filter((r) => r.tier === 'A').slice(0, 6);
  const nextDayItem =
    STUDY_PLAN_90_DAYS.find((d) => !progress.completedDays.includes(d.day)) ||
    STUDY_PLAN_90_DAYS[0];

  const tierATableRows = tierARows
    .map((row) => {
      const isWeak = progress.weakTopics.includes(row.topic);
      const trendCls =
        row.trend === 'Rising' ? 'text-emerald' : row.trend === 'Falling' ? 'text-amber' : 'text-subtle';
      return `
        <tr>
          <td>
            <div class="font-semibold" style="color:var(--text)">
              ${esc(row.topic)}
              ${isWeak ? '<span class="text-11 text-amber" style="margin-left:6px">· Weak</span>' : ''}
            </div>
            <div class="text-11 text-subtle">${esc(row.chapters)}</div>
          </td>
          <td class="num font-semibold" style="color:var(--text)">${esc(row.weightedPct.toFixed(1))}%</td>
          <td class="num font-semibold text-blue">${esc(row.expectedMarks)}</td>
          <td class="font-medium ${trendCls} whitespace-nowrap">${esc(row.trend)}</td>
        </tr>
      `;
    })
    .join('');

  return `
    <div class="stack-24">
      <section class="page-header">
        <div class="page-header-row">
          <div>
            <h1 class="page-title">BPSC TRE 4.0 · Class 9–10 Maths Prep</h1>
            <p class="page-subtitle">
              Forensic analysis of TRE-1, TRE-2, and TRE-3 (Jul 2024 re-exam) — 420 verified PYQs + 15 bilingual 120-Q mocks + 90-day study tracker.
            </p>
          </div>
          <div class="flex-wrap-gap">
            <label class="text-xs text-subtle" style="display:inline-flex;align-items:center;gap:6px">
              <span>Medium:</span>
              <select class="select" data-action="set-medium" aria-label="Preferred exam medium">
                <option value="EN" ${progress.medium === 'EN' ? 'selected' : ''}>English</option>
                <option value="HI" ${progress.medium === 'HI' ? 'selected' : ''}>हिन्दी</option>
              </select>
            </label>
          </div>
        </div>
      </section>

      <section class="grid-kpi">
        <div class="card">
          <div class="kpi-label">Countdown to TRE-4</div>
          <div class="kpi-value">${esc(progress.daysLeft)} <span class="kpi-sub">days</span></div>
          <div class="kpi-foot">Advt. 15/2026 · 150 MCQs · 2.5 hrs</div>
        </div>
        <div class="card">
          <div class="kpi-label">90-Day Plan Progress</div>
          <div class="kpi-value">${esc(completedDaysCount)} <span class="kpi-sub">/ 90</span></div>
          <div class="progress-track"><div class="progress-fill" style="width:${planPct}%"></div></div>
        </div>
        <div class="card">
          <div class="kpi-label">Best Merit Score (Scaled)</div>
          <div class="kpi-value">${bestMerit !== null ? `${esc(bestMerit)}` : '—'} <span class="kpi-sub">/ 120</span></div>
          <div class="kpi-foot">Target: ${esc(progress.targetScore)}/120 · ${esc(attemptsCount)} attempt${attemptsCount === 1 ? '' : 's'}</div>
        </div>
        <div class="card">
          <div class="kpi-label">Average Accuracy</div>
          <div class="kpi-value">${avgAccuracy !== null ? `${esc(avgAccuracy)}%` : '—'}</div>
          <div class="kpi-foot">${esc(progress.errorLog.length)} logged error${progress.errorLog.length === 1 ? '' : 's'}</div>
        </div>
      </section>

      <section class="grid-12">
        <div class="card col-span-7">
          <div class="flex-between" style="margin-bottom:14px">
            <div>
              <h2 class="section-title">Tier A Priority Topics (3:2:1 Weighted)</h2>
              <p class="section-subtitle">TRE-3 ×3, TRE-2 ×2, TRE-1 ×1 · Adjusted for effort &amp; weak areas</p>
            </div>
            <button type="button" class="btn-link" data-action="nav" data-tab="analysis">
              Full Analysis ${icon('arrowRight', 'icon icon-sm')}
            </button>
          </div>
          <div class="table-wrap-plain">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Topic</th>
                  <th class="num">Weighted %</th>
                  <th class="num">Exp. Marks</th>
                  <th>Trend</th>
                </tr>
              </thead>
              <tbody>${tierATableRows}</tbody>
            </table>
          </div>
        </div>

        <div class="card col-span-5">
          <div class="flex-between" style="margin-bottom:14px">
            <div>
              <h2 class="section-title">Merit Score Trajectory</h2>
              <p class="section-subtitle">Excluding 30-mark qualifying Language section</p>
            </div>
            <button type="button" class="btn-link" data-action="nav" data-tab="tests">
              Open Tests ${icon('arrowRight', 'icon icon-sm')}
            </button>
          </div>
          ${renderScoreTrajectoryChart(progress.attempts)}
        </div>
      </section>

      <section class="grid-3">
        <div class="card card-flex">
          <div class="stack-8">
            <div class="text-11 font-semibold text-blue" style="text-transform:uppercase;letter-spacing:0.05em">Next Study Day</div>
            <h3 class="section-title-sm">Day ${esc(nextDayItem.day)}: ${esc(nextDayItem.title)}</h3>
            <p class="text-xs text-muted">${esc(nextDayItem.task)}</p>
          </div>
          <button type="button" class="btn-link" data-action="nav" data-tab="plan">
            Open 90-Day Plan ${icon('arrowRight', 'icon icon-sm')}
          </button>
        </div>

        <div class="card card-flex">
          <div class="stack-8">
            <div class="text-11 font-semibold text-emerald" style="text-transform:uppercase;letter-spacing:0.05em">Bilingual Mock Test</div>
            <h3 class="section-title-sm">PDF Mock 1 (120 Qs · EN + हिन्दी)</h3>
            <p class="text-xs text-muted">40 GS + 80 Maths with instant English/Hindi switching, Hindi solutions, and Option E safe-skip rules.</p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" data-action="launch-test" data-test-id="PDF-MOCK-1" data-mode="TRE4">
            ${icon('play', 'icon icon-sm')} Launch PDF Mock 1
          </button>
        </div>

        <div class="card card-flex">
          <div class="stack-8">
            <div class="text-11 font-semibold text-amber" style="text-transform:uppercase;letter-spacing:0.05em">TRE-4 Attempt Rule</div>
            <h3 class="section-title-sm">Rule out ≥1 → Answer · Else E</h3>
            <p class="text-xs text-muted">Wrong and blank both cost −1/3. Option E costs 0. Pure guess averages 0; eliminating 1 choice yields +0.11 EV.</p>
          </div>
          <button type="button" class="btn-link" data-action="nav" data-tab="probable">
            View Probable Topics ${icon('arrowRight', 'icon icon-sm')}
          </button>
        </div>
      </section>
    </div>
  `;
}
