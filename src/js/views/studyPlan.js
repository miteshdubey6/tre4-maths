import { esc } from '../dom.js';
import { icon } from '../icons.js';
import { STRATEGY_CHECKLIST, STUDY_PLAN_90_DAYS } from '../data/analysisMeta.js';
import { computeAttemptEV } from '../utils/scoring.js';

export function renderStudyPlanView({ progress, state }) {
  const { selectedWeek, eliminated, editingNoteDay, errSource, errTopic, errType, errNote } = state;
  const evResult = computeAttemptEV(4, eliminated);

  const visibleDays =
    selectedWeek === 'ALL'
      ? STUDY_PLAN_90_DAYS
      : STUDY_PLAN_90_DAYS.filter((d) => d.week === Number(selectedWeek));

  const evRows = [0, 1, 2, 3]
    .map((k) => {
      const r = computeAttemptEV(4, k);
      return `
        <tr class="${k === eliminated ? 'row-highlight' : ''}">
          <td>${k} of 4 (${r.remaining} left)</td>
          <td class="num">${r.evAttempt > 0 ? `+${r.evAttempt.toFixed(2)}` : r.evAttempt.toFixed(2)}</td>
          <td class="num ${r.recommendation === 'ATTEMPT' ? 'text-emerald' : 'text-amber'}">${r.recommendation === 'ATTEMPT' ? 'Answer' : 'Mark E'}</td>
        </tr>
      `;
    })
    .join('');

  const strategyHtml = STRATEGY_CHECKLIST.map((item) => {
    const done = progress.checklistDone.includes(item.id);
    return `
      <label class="strategy-item">
        <input type="checkbox" data-action="toggle-strategy" data-id="${esc(item.id)}" ${done ? 'checked' : ''} />
        <div>
          <div class="text-xs font-semibold ${done ? 'strategy-title-done' : ''}" style="${done ? '' : 'color:var(--text)'}">${esc(item.title)}</div>
          <div class="text-11 text-subtle" style="margin-top:2px">${esc(item.detail)}</div>
        </div>
      </label>
    `;
  }).join('');

  const weekOptions = Array.from({ length: 13 }, (_, i) => i + 1)
    .map((w) => {
      const wDays = STUDY_PLAN_90_DAYS.filter((d) => d.week === w);
      const wDone = wDays.filter((d) => progress.completedDays.includes(d.day)).length;
      return `<option value="${w}" ${String(selectedWeek) === String(w) ? 'selected' : ''}>Week ${w} (${wDone}/${wDays.length} done)</option>`;
    })
    .join('');

  const dayRows = visibleDays
    .map((d) => {
      const done = progress.completedDays.includes(d.day);
      const note = progress.dayNotes[d.day] || '';
      const isEditing = editingNoteDay === d.day;
      return `
        <tr class="${done ? 'row-done' : ''}">
          <td class="center" style="width:44px">
            <button type="button" data-action="toggle-day" data-day="${d.day}" aria-label="Mark Day ${d.day} ${done ? 'incomplete' : 'complete'}" class="${done ? 'text-emerald' : 'text-faint'}">
              ${icon(done ? 'checkCircle' : 'circle', 'icon icon-lg')}
            </button>
          </td>
          <td class="font-semibold whitespace-nowrap tabular-nums" style="color:var(--text)">
            Day ${d.day}
            <div class="text-11 text-faint font-medium">W${d.week}</div>
          </td>
          <td>
            <div class="font-semibold" style="color:var(--text)">
              ${esc(d.title)}
              ${d.isMockDay ? '<span class="text-11 text-blue" style="margin-left:6px;text-transform:uppercase">· Mock</span>' : ''}
            </div>
            <div class="text-11 text-subtle" style="margin-top:2px">${esc(d.task)}</div>
          </td>
          <td class="whitespace-nowrap">${esc(d.primarySection)}</td>
          <td class="num font-medium" style="color:var(--text)">${esc(d.targetHours)}h</td>
          <td style="min-width:160px">
            ${
              isEditing
                ? `<input type="text" class="input" data-action="save-day-note-input" data-day="${d.day}" value="${esc(note)}" placeholder="Add quick note..." style="width:100%;padding:4px 8px;font-size:12px" />`
                : `<button type="button" class="day-note-btn" data-action="edit-day-note" data-day="${d.day}">${esc(note || '+ Add note')}</button>`
            }
          </td>
        </tr>
      `;
    })
    .join('');

  const errorRows = progress.errorLog
    .map(
      (e) => `
      <tr>
        <td class="text-subtle whitespace-nowrap tabular-nums">${esc(e.date)}</td>
        <td class="font-medium whitespace-nowrap" style="color:var(--text)">${esc(e.sourceTest)}</td>
        <td>${esc(e.topic)}</td>
        <td class="font-medium text-amber whitespace-nowrap">${esc(e.errorType)}</td>
        <td>${esc(e.note)}</td>
        <td class="num">
          <button type="button" class="btn-danger-ghost" data-action="remove-error" data-id="${esc(e.id)}" aria-label="Delete error entry">
            ${icon('trash', 'icon icon-sm')}
          </button>
        </td>
      </tr>
    `,
    )
    .join('');

  return `
    <div class="stack-24">
      <div class="page-header">
        <h1 class="page-title">Phase 7: 90-Day Plan, Strategy &amp; Error Log</h1>
        <p class="page-subtitle">
          Day-by-day execution schedule anchored to your 3:2:1 priorities, TRE-4 attempt math, and post-mock error tracker.
        </p>
      </div>

      <section class="grid-12">
        <div class="card col-span-5 card-flex">
          <div class="stack-16">
            <div>
              <h2 class="section-title" style="display:flex;align-items:center;gap:8px">${icon('calculator', 'icon text-blue')} TRE-4 Attempt Rule EV Simulator</h2>
              <p class="section-subtitle">Active options A–D (+1 right, −1/3 wrong, −1/3 blank, 0 for Option E).</p>
            </div>
            <div>
              <div class="flex-between text-xs font-medium">
                <label for="elim-range">Options you can confidently eliminate:</label>
                <span class="font-bold text-blue tabular-nums">${eliminated} of 4</span>
              </div>
              <input id="elim-range" type="range" min="0" max="3" step="1" value="${eliminated}" class="range-input" data-action="ev-range" />
              <div class="flex-between text-11 text-faint tabular-nums" style="margin-top:2px">
                <span>0 (Guess)</span><span>1 ruled out</span><span>2 ruled out</span><span>3 (Sure)</span>
              </div>
            </div>
            <div class="ev-grid">
              <div class="ev-box">
                <div class="text-11 text-subtle">Attempt EV</div>
                <div class="font-display font-bold tabular-nums ${evResult.evAttempt > 0 ? 'text-emerald' : ''}" style="font-size:18px;margin-top:3px">
                  ${evResult.evAttempt > 0 ? '+' : ''}${evResult.evAttempt.toFixed(2)}
                </div>
                <div class="text-11 text-subtle tabular-nums">${evResult.pCorrect}% hit rate</div>
              </div>
              <div class="ev-box">
                <div class="text-11 text-subtle">Mark E</div>
                <div class="font-display font-bold tabular-nums" style="font-size:18px;margin-top:3px">0.00</div>
                <div class="text-11 text-subtle">No penalty</div>
              </div>
              <div class="ev-box ev-box-red">
                <div class="text-11 text-red">Leave Blank</div>
                <div class="font-display font-bold text-red tabular-nums" style="font-size:18px;margin-top:3px">−0.33</div>
                <div class="text-11 text-red">Guaranteed loss</div>
              </div>
            </div>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Eliminated</th><th class="num">Attempt EV</th><th class="num">Action</th></tr></thead>
                <tbody>${evRows}</tbody>
              </table>
            </div>
          </div>
          <div class="ev-box" style="text-align:left;font-size:12px">
            <strong>Verdict:</strong>
            ${
              evResult.recommendation === 'ATTEMPT'
                ? `<span class="text-emerald font-semibold">ANSWER (${evResult.remaining} choices left → +${evResult.evAttempt.toFixed(2)} marks expected per question).</span>`
                : `<span class="text-amber font-semibold">MARK E (pure guess breaks even at 0; never leave blank at −0.33).</span>`
            }
          </div>
        </div>

        <div class="card col-span-7 stack-12">
          <div class="flex-between">
            <h2 class="section-title">Exam-Hall Strategy Checklist</h2>
            <span class="text-xs font-semibold text-blue tabular-nums">${progress.checklistDone.length} / ${STRATEGY_CHECKLIST.length} Active</span>
          </div>
          <div>${strategyHtml}</div>
        </div>
      </section>

      <section class="card stack-16">
        <div class="flex-between">
          <div>
            <h2 class="section-title" style="display:flex;align-items:center;gap:8px">${icon('calendar', 'icon text-blue')} 90-Day Study Plan (${progress.completedDays.length} / 90 completed)</h2>
            <p class="section-subtitle">Weeks 1–5 cover Tier A (~70% marks) · Weeks 6–8 cover Tier B/C + 11–12 bridge · Weeks 9–13 mocks &amp; revision.</p>
          </div>
          <select class="select" data-action="plan-week" aria-label="Filter by week">
            <option value="ALL" ${selectedWeek === 'ALL' ? 'selected' : ''}>All 13 Weeks (90 Days)</option>
            ${weekOptions}
          </select>
        </div>
        <div class="table-wrap-plain">
          <table class="data-table">
            <thead>
              <tr><th class="center">Done</th><th>Day</th><th>Focus &amp; Daily Task</th><th>Section</th><th class="num">Hours</th><th>Notes</th></tr>
            </thead>
            <tbody>${dayRows}</tbody>
          </table>
        </div>
      </section>

      <section class="card stack-16">
        <div>
          <h2 class="section-title">Post-Mock Error Log (${progress.errorLog.length} entries)</h2>
          <p class="section-subtitle">Automatically populated after each mock submission, or log study mistakes manually to reprioritize weak chapters.</p>
        </div>
        <form class="error-form" data-action="add-error-form">
          <input type="text" class="input" name="source" value="${esc(errSource)}" placeholder="Source (e.g. TRE-3 Q114)" />
          <input type="text" class="input" name="topic" value="${esc(errTopic)}" placeholder="Topic" />
          <select class="select" name="errorType" aria-label="Error type">
            ${['Concept Gap', 'Calculation Slip', 'Trap (D/E)', 'Blank Penalty', 'Time Pressure', 'Misread Question']
              .map((t) => `<option value="${esc(t)}" ${errType === t ? 'selected' : ''}>${esc(t)}</option>`)
              .join('')}
          </select>
          <input type="text" class="input" name="note" value="${esc(errNote)}" placeholder="What went wrong & fix..." />
          <button type="submit" class="btn btn-primary btn-sm">${icon('plus', 'icon icon-sm')} Log Error</button>
        </form>
        ${
          progress.errorLog.length === 0
            ? '<div class="empty-box">No errors logged yet. Complete a test or add a mistake manually above.</div>'
            : `
              <div class="table-wrap-plain">
                <table class="data-table">
                  <thead><tr><th>Date</th><th>Source</th><th>Topic</th><th>Category</th><th>Note</th><th class="num">Del</th></tr></thead>
                  <tbody>${errorRows}</tbody>
                </table>
              </div>
            `
        }
      </section>
    </div>
  `;
}
