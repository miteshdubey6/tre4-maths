// Pure HTML/SVG chart renderers replacing React chart components.
import { esc } from './dom.js';

export function renderTopicComparisonChart(rows) {
  if (!rows || rows.length === 0) {
    return '<div class="empty-box">No topic distribution data available.</div>';
  }
  const maxPct = Math.max(
    10,
    ...rows.flatMap((r) => [r.tre1Pct, r.tre2Pct, r.tre3Pct]),
  );

  const items = rows
    .slice(0, 12)
    .map((r) => {
      const w1 = Math.min(100, (r.tre1Pct / maxPct) * 100).toFixed(1);
      const w2 = Math.min(100, (r.tre2Pct / maxPct) * 100).toFixed(1);
      const w3 = Math.min(100, (r.tre3Pct / maxPct) * 100).toFixed(1);
      return `
        <div class="bar-row">
          <div class="bar-label-row">
            <span class="font-medium" style="color:var(--text)">${esc(r.key)}</span>
            <span class="tabular-nums text-11 text-subtle">
              ${esc(r.tre1Pct)}% / ${esc(r.tre2Pct)}% / <strong style="color:var(--blue)">${esc(r.tre3Pct)}%</strong>
            </span>
          </div>
          <div class="bar-group">
            <div class="bar-track" title="TRE-1: ${esc(r.tre1Pct)}%">
              <div class="bar-seg" style="width:${w1}%;background:#94A3B8"></div>
            </div>
            <div class="bar-track" title="TRE-2: ${esc(r.tre2Pct)}%">
              <div class="bar-seg" style="width:${w2}%;background:#38BDF8"></div>
            </div>
            <div class="bar-track" title="TRE-3: ${esc(r.tre3Pct)}%">
              <div class="bar-seg" style="width:${w3}%;background:#1D4ED8"></div>
            </div>
          </div>
        </div>
      `;
    })
    .join('');

  return `
    <div>
      <div class="legend">
        <span class="legend-item"><span class="legend-dot" style="background:#94A3B8"></span>TRE-1 (Aug 2023)</span>
        <span class="legend-item"><span class="legend-dot" style="background:#38BDF8"></span>TRE-2 (Dec 2023)</span>
        <span class="legend-item"><span class="legend-dot" style="background:#1D4ED8"></span>TRE-3 (Jul 2024)</span>
      </div>
      <div class="chart-bars">${items}</div>
    </div>
  `;
}

export function renderStackedDistributionChart(title, rows, palette) {
  const papers = [
    { label: 'TRE-1', key: 'tre1Pct' },
    { label: 'TRE-2', key: 'tre2Pct' },
    { label: 'TRE-3', key: 'tre3Pct' },
  ];

  const legend = rows
    .map(
      (r, idx) =>
        `<span class="legend-item"><span class="legend-dot" style="background:${palette[idx % palette.length]}"></span>${esc(r.key)}</span>`,
    )
    .join('');

  const bars = papers
    .map((p) => {
      const total = rows.reduce((s, r) => s + Number(r[p.key] || 0), 0) || 1;
      const segs = rows
        .map((r, idx) => {
          const val = Number(r[p.key] || 0);
          if (val <= 0) return '';
          const w = ((val / total) * 100).toFixed(1);
          return `<div class="bar-seg" style="width:${w}%;background:${palette[idx % palette.length]}" title="${esc(p.label)} · ${esc(r.key)}: ${val}%"></div>`;
        })
        .join('');
      const summary = rows
        .map((r) => `${esc(r.key)} ${esc(r[p.key])}%`)
        .slice(0, 3)
        .join(' · ');
      return `
        <div class="bar-row">
          <div class="bar-label-row">
            <span class="font-semibold">${esc(p.label)}</span>
            <span class="text-11 text-subtle tabular-nums">${summary}</span>
          </div>
          <div class="bar-track" style="height:18px;border-radius:4px">${segs}</div>
        </div>
      `;
    })
    .join('');

  return `
    <div>
      <h3 class="section-title-sm" style="margin-bottom:10px">${esc(title)}</h3>
      <div class="legend">${legend}</div>
      <div class="chart-bars">${bars}</div>
    </div>
  `;
}

export function renderScoreTrajectoryChart(attempts) {
  if (!attempts || attempts.length === 0) {
    return '<div class="empty-box">Complete a mock or PYQ test to plot your merit score trajectory against the 88/120 target.</div>';
  }

  const ordered = [...attempts].reverse().slice(-12);
  const w = 520;
  const h = 190;
  const padL = 36;
  const padR = 16;
  const padT = 16;
  const padB = 30;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const pcts = ordered.map((a) =>
    a.summary.meritMaxScore > 0
      ? Math.max(0, Math.min(100, (a.summary.meritScore / a.summary.meritMaxScore) * 100))
      : 0,
  );

  const xAt = (i) =>
    ordered.length === 1 ? padL + plotW / 2 : padL + (i / (ordered.length - 1)) * plotW;
  const yAt = (val) => padT + plotH - (val / 100) * plotH;

  const targetPct = Math.round((88 / 120) * 100);
  const yTarget = yAt(targetPct);

  const pts = pcts.map((v, i) => `${xAt(i).toFixed(1)},${yAt(v).toFixed(1)}`).join(' ');
  const dots = pcts
    .map((v, i) => {
      const a = ordered[i];
      return `
        <g>
          <circle cx="${xAt(i).toFixed(1)}" cy="${yAt(v).toFixed(1)}" r="4.5" fill="#1D4ED8" stroke="#fff" stroke-width="1.5">
            <title>${esc(a.testId)}: ${esc(a.summary.meritScore)}/${esc(a.summary.meritMaxScore)} (${v.toFixed(1)}%)</title>
          </circle>
          <text x="${xAt(i).toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="9.5" fill="#64748B">#${i + 1}</text>
        </g>
      `;
    })
    .join('');

  const gridLines = [0, 25, 50, 75, 100]
    .map(
      (tick) => `
      <line x1="${padL}" y1="${yAt(tick)}" x2="${w - padR}" y2="${yAt(tick)}" stroke="#E2E8F0" stroke-width="1" />
      <text x="${padL - 6}" y="${yAt(tick) + 3}" text-anchor="end" font-size="9.5" fill="#64748B">${tick}%</text>
    `,
    )
    .join('');

  return `
    <svg class="svg-chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Merit score trajectory chart">
      ${gridLines}
      <line x1="${padL}" y1="${yTarget}" x2="${w - padR}" y2="${yTarget}" stroke="#047857" stroke-width="1.2" stroke-dasharray="4 4" />
      <text x="${w - padR}" y="${yTarget - 4}" text-anchor="end" font-size="9" fill="#047857" font-weight="600">Target ~73%</text>
      ${ordered.length > 1 ? `<polyline points="${pts}" fill="none" stroke="#1D4ED8" stroke-width="2.2" />` : ''}
      ${dots}
    </svg>
  `;
}

export function renderPriorityScatterChart(rows) {
  if (!rows || rows.length === 0) return '';
  const w = 680;
  const h = 260;
  const padL = 44;
  const padR = 20;
  const padT = 18;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const maxMarks = Math.max(12, ...rows.map((r) => r.expectedMarks)) + 2;
  const effortX = { Low: 1, Medium: 2, High: 3 };
  const tierColor = { A: '#1D4ED8', B: '#B45309', C: '#64748B' };

  const xAt = (effort, idx) => {
    const base = effortX[effort] || 2;
    const jitter = ((idx % 5) - 2) * 0.08;
    return padL + ((base - 0.5 + jitter) / 3) * plotW;
  };
  const yAt = (marks) => padT + plotH - (marks / maxMarks) * plotH;

  const yTicks = [0, 0.25, 0.5, 0.75, 1]
    .map((f) => {
      const val = Math.round(maxMarks * f);
      return `
        <line x1="${padL}" y1="${yAt(val)}" x2="${w - padR}" y2="${yAt(val)}" stroke="#E2E8F0" stroke-width="1" />
        <text x="${padL - 8}" y="${yAt(val) + 3}" text-anchor="end" font-size="10" fill="#64748B">${val}</text>
      `;
    })
    .join('');

  const xLabels = ['Low Effort', 'Medium Effort', 'High Effort']
    .map(
      (lbl, i) => `
      <text x="${padL + ((i + 0.5) / 3) * plotW}" y="${h - 10}" text-anchor="middle" font-size="10.5" fill="#475569" font-weight="600">${lbl}</text>
    `,
    )
    .join('');

  const points = rows
    .map((r, i) => {
      const cx = xAt(r.effort, i);
      const cy = yAt(r.expectedMarks);
      const shortName = r.topic.split(' ')[0];
      return `
        <g>
          <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.tier === 'A' ? 7 : 5.5}" fill="${tierColor[r.tier]}" fill-opacity="0.88" stroke="#fff" stroke-width="1.5">
            <title>${esc(r.topic)} (${esc(r.section)}) — ${esc(r.expectedMarks)} marks · Tier ${esc(r.tier)}</title>
          </circle>
          ${r.expectedMarks >= 5 ? `<text x="${cx.toFixed(1)}" y="${(cy - 10).toFixed(1)}" text-anchor="middle" font-size="9" fill="#334155" font-weight="600">${esc(shortName)}</text>` : ''}
        </g>
      `;
    })
    .join('');

  return `
    <svg class="svg-chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Expected marks vs study effort matrix">
      ${yTicks}
      ${xLabels}
      ${points}
    </svg>
  `;
}
