// Inline SVG charts for HearthLedger. No libraries, no network.

import { money } from './format.js';

// Donut of spending share. slices: [{label, value, color}]
export function donutChart(slices, size = 190) {
  const total = slices.reduce((s, x) => s + x.value, 0);
  if (!total) return '<p class="muted">No spending recorded yet.</p>';
  const r = 70;
  const c = 2 * Math.PI * r;
  let offset = 0;
  const arcs = slices
    .filter((x) => x.value > 0)
    .map((x) => {
      const frac = x.value / total;
      const dash = `${(frac * c).toFixed(2)} ${c.toFixed(2)}`;
      const el = `<circle cx="95" cy="95" r="${r}" fill="none" stroke="${x.color}" stroke-width="26" stroke-dasharray="${dash}" stroke-dashoffset="${(-offset * c).toFixed(2)}" transform="rotate(-90 95 95)"></circle>`;
      offset += frac;
      return el;
    })
    .join('');
  return `<svg viewBox="0 0 190 190" width="${size}" height="${size}" role="img" aria-label="Spending breakdown donut chart">${arcs}<text x="95" y="90" text-anchor="middle" class="donut-total">${money(total)}</text><text x="95" y="110" text-anchor="middle" class="donut-label">spent</text></svg>`;
}

// Grouped bars: income vs spent per month.
export function monthlyBars(months) {
  const max = Math.max(...months.flatMap((m) => [m.income, m.spent]), 1);
  const w = 560;
  const h = 220;
  const base = 190;
  const groupW = w / months.length;
  const barW = 26;
  const parts = [];
  months.forEach((m, i) => {
    const x = i * groupW + groupW / 2;
    const ih = Math.round((m.income / max) * 160);
    const sh = Math.round((m.spent / max) * 160);
    parts.push(`<rect x="${(x - barW - 3).toFixed(1)}" y="${base - ih}" width="${barW}" height="${ih}" rx="4" fill="#0f766e"></rect>`);
    parts.push(`<rect x="${(x + 3).toFixed(1)}" y="${base - sh}" width="${barW}" height="${sh}" rx="4" fill="#f59e0b"></rect>`);
    parts.push(`<text x="${x.toFixed(1)}" y="${base + 18}" text-anchor="middle" class="chart-axis">${m.label}</text>`);
    parts.push(`<text x="${x.toFixed(1)}" y="${base - Math.max(ih, sh) - 8}" text-anchor="middle" class="chart-value">${money(m.income - m.spent)}</text>`);
  });
  parts.push(`<line x1="0" y1="${base}" x2="${w}" y2="${base}" stroke="#cbd5e1" stroke-width="1"></line>`);
  return `<svg viewBox="0 0 ${w} ${h}" class="chart-wide" role="img" aria-label="Monthly income versus spending chart">${parts.join('')}</svg>`;
}

// Single horizontal progress bar.
export function progressBar(spent, budget, color) {
  const pctDone = budget > 0 ? Math.min(100, Math.round((spent / budget) * 100)) : 0;
  const over = spent > budget;
  return `<div class="bar" role="progressbar" aria-valuenow="${pctDone}" aria-valuemin="0" aria-valuemax="100"><span style="width:${pctDone}%;background:${over ? '#dc2626' : color}"></span></div>`;
}
