// Page views for HearthLedger. Each function returns an HTML string for one
// hash-routed page; main.js drops it into the shell and wires the controls.

import { HOUSEHOLD, CATEGORIES, BILLS, GOALS, MONTHS, INCOME } from './data.js';
import { money, signedMoney, pct, shortDate, longDate, escapeHtml } from './format.js';
import {
  allTransactions, categoryById, spentInCategory, totalIncome, totalSpent,
  totalBudget, savingsRate, runningBalances, recentActivity,
} from './store.js';
import { donutChart, monthlyBars, progressBar } from './charts.js';

function categoryRows() {
  return CATEGORIES.map((c) => ({ ...c, spent: spentInCategory(c.id) }));
}

function healthNote() {
  const rows = categoryRows();
  const over = rows.filter((r) => r.spent > r.budget);
  const near = rows.filter((r) => r.spent <= r.budget && r.spent / r.budget >= 0.85);
  if (over.length) return { tone: 'warn', text: `${over.map((r) => r.label).join(', ')} over budget — trim before month-end.` };
  if (near.length) return { tone: 'warn', text: `${near.map((r) => r.label).join(', ')} close to the limit (85%+ used).` };
  return { tone: 'good', text: 'Every category is inside its budget. Keep going.' };
}

export function dashboardView() {
  const income = totalIncome();
  const spent = totalSpent();
  const left = income - spent;
  const rate = savingsRate();
  const rows = categoryRows().sort((a, b) => b.spent - a.spent);
  const recent = recentActivity(6);
  const nextBill = BILLS.filter((b) => b.status === 'scheduled').sort((a, b) => (a.due < b.due ? -1 : 1))[0];
  const health = healthNote();
  const slices = rows.map((r) => ({ label: r.label, value: r.spent, color: r.color }));

  return `
  <section class="hero">
    <div>
      <h1>${escapeHtml(HOUSEHOLD.monthLabel)} at a glance</h1>
      <p class="muted">${escapeHtml(HOUSEHOLD.name)} · ${escapeHtml(HOUSEHOLD.members)} · updated ${longDate(HOUSEHOLD.today)}</p>
      <p class="health ${health.tone}">${escapeHtml(health.text)}</p>
    </div>
    <div class="hero-chart">${donutChart(slices, 170)}</div>
  </section>

  <section class="cards">
    <article class="card">
      <h2>Income</h2>
      <p class="big">${money(income)}</p>
      <p class="muted">${INCOME.map((i) => `${escapeHtml(i.label.split(' — ')[0])} ${money(i.amount)}`).join(' · ')}</p>
    </article>
    <article class="card">
      <h2>Spent so far</h2>
      <p class="big">${money(spent)}</p>
      <p class="muted">of ${money(totalBudget())} planned (${pct(spent, totalBudget())})</p>
    </article>
    <article class="card">
      <h2>Left this month</h2>
      <p class="big">${money(left)}</p>
      <p class="muted">Savings rate ${rate}% · next bill ${escapeHtml(nextBill.name)} ${money(nextBill.amount)} on ${shortDate(nextBill.due)}</p>
    </article>
  </section>

  <section class="panel">
    <div class="panel-head"><h2>Budgets — top categories</h2><a href="#/budgets">See all budgets</a></div>
    ${rows.slice(0, 5).map((r) => `
      <div class="budget-row">
        <span class="swatch" style="background:${r.color}"></span>
        <span class="budget-name">${escapeHtml(r.label)}</span>
        ${progressBar(r.spent, r.budget, r.color)}
        <span class="budget-fig">${money(r.spent)} <span class="muted">/ ${money(r.budget)}</span></span>
      </div>`).join('')}
  </section>

  <section class="panel">
    <div class="panel-head"><h2>Savings goals</h2><a href="#/goals">All goals</a></div>
    ${GOALS.map((g) => `
      <div class="budget-row">
        <span class="swatch" style="background:${g.saved >= g.target ? '#16a34a' : '#0891b2'}"></span>
        <span class="budget-name">${escapeHtml(g.name)}</span>
        ${progressBar(g.saved, g.target, '#0891b2')}
        <span class="budget-fig">${money(g.saved)} <span class="muted">/ ${money(g.target)} · ${pct(g.saved, g.target)}</span></span>
      </div>`).join('')}
  </section>

  <section class="panel">
    <div class="panel-head"><h2>Recent activity</h2><a href="#/transactions">Full ledger</a></div>
    <ul class="activity">
      ${recent.map((t) => `<li><span class="act-date">${shortDate(t.date)}</span><span class="act-desc">${escapeHtml(t.desc)}</span><span class="act-amt ${t.amount < 0 ? 'out' : 'in'}">${signedMoney(t.amount)}</span></li>`).join('')}
    </ul>
  </section>`;
}

export function budgetsView() {
  const rows = categoryRows();
  const income = totalIncome();
  return `
  <section class="page-head">
    <h1>Budgets</h1>
    <p class="muted">Planned ${money(totalBudget())} against ${money(income)} income for ${escapeHtml(HOUSEHOLD.monthLabel)}. Bars fill as spending lands.</p>
  </section>
  <section class="panel">
    ${rows.map((r) => {
      const left = r.budget - r.spent;
      return `
      <div class="budget-row tall">
        <span class="swatch" style="background:${r.color}"></span>
        <span class="budget-name">${escapeHtml(r.label)}</span>
        ${progressBar(r.spent, r.budget, r.color)}
        <span class="budget-fig">${money(r.spent)} <span class="muted">/ ${money(r.budget)}</span></span>
        <span class="budget-left ${left < 0 ? 'over' : ''}">${left < 0 ? `${money(Math.abs(left))} over` : `${money(left)} left`}</span>
      </div>`;
    }).join('')}
  </section>
  <section class="panel tip">
    <h2>How the plan was set</h2>
    <p>Housing is capped at 28% of income, groceries at $180/week for four, and savings is paid first on the 22nd. Dining and fun flex with the market-stall takings — when the stall has a good weekend, the fun budget breathes a little.</p>
    <p><a href="#/planner">Try the 50/30/20 planner</a> to test a different split.</p>
  </section>`;
}

export function transactionsView() {
  const rows = runningBalances();
  return `
  <section class="page-head">
    <h1>Transactions</h1>
    <p class="muted">Every entry this month, oldest first, with the running balance. Add one below and the whole site updates.</p>
  </section>

  <section class="panel">
    <h2>Add a transaction</h2>
    <form id="add-tx" class="tx-form">
      <label>Date <input type="date" name="date" value="${HOUSEHOLD.today}" required></label>
      <label>Description <input type="text" name="desc" placeholder="e.g. Groceries — FreshMart" required maxlength="60"></label>
      <label>Category
        <select name="cat">${CATEGORIES.map((c) => `<option value="${c.id}">${escapeHtml(c.label)}</option>`).join('')}<option value="income">Income</option></select>
      </label>
      <label>Amount ($) <input type="number" name="amount" step="1" min="1" placeholder="42" required></label>
      <label class="check"><input type="checkbox" name="isIncome"> This is income</label>
      <button type="submit" class="btn">Add entry</button>
      <p class="form-note" id="tx-note" aria-live="polite"></p>
    </form>
  </section>

  <section class="panel">
    <div class="table-wrap">
    <table>
      <thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th><th class="num">Balance</th></tr></thead>
      <tbody>
        ${rows.map((t) => `<tr><td>${shortDate(t.date)}</td><td>${escapeHtml(t.desc)}</td><td>${escapeHtml(categoryById(t.cat).label)}</td><td class="num ${t.amount < 0 ? 'out' : 'in'}">${signedMoney(t.amount)}</td><td class="num">${money(t.balance)}</td></tr>`).join('')}
      </tbody>
    </table>
    </div>
  </section>`;
}

export function billsView() {
  const upcoming = BILLS.filter((b) => b.status === 'scheduled').sort((a, b) => (a.due < b.due ? -1 : 1));
  const paid = BILLS.filter((b) => b.status === 'paid').sort((a, b) => (a.due < b.due ? 1 : -1));
  const upcomingTotal = upcoming.reduce((s, b) => s + b.amount, 0);
  return `
  <section class="page-head">
    <h1>Bills</h1>
    <p class="muted">${upcoming.length} bills coming up, ${money(upcomingTotal)} in total. Rent is the big one — it leaves on the 1st, right after payday week.</p>
  </section>
  <section class="panel">
    <h2>Coming up</h2>
    <div class="table-wrap"><table>
      <thead><tr><th>Bill</th><th>Due</th><th class="num">Amount</th><th>Status</th></tr></thead>
      <tbody>${upcoming.map((b) => `<tr><td>${escapeHtml(b.name)}</td><td>${longDate(b.due)}</td><td class="num">${money(b.amount)}</td><td><span class="pill soon">Scheduled</span></td></tr>`).join('')}</tbody>
    </table></div>
  </section>
  <section class="panel">
    <h2>Recently paid</h2>
    <div class="table-wrap"><table>
      <thead><tr><th>Bill</th><th>Paid</th><th class="num">Amount</th><th>Status</th></tr></thead>
      <tbody>${paid.map((b) => `<tr><td>${escapeHtml(b.name)}</td><td>${longDate(b.due)}</td><td class="num">${money(b.amount)}</td><td><span class="pill paid">Paid</span></td></tr>`).join('')}</tbody>
    </table></div>
  </section>`;
}

export function goalsView() {
  return `
  <section class="page-head">
    <h1>Savings goals</h1>
    <p class="muted">Four pots, one rule: the emergency fund gets paid first, every month, before anything fun.</p>
  </section>
  <section class="cards goals">
    ${GOALS.map((g) => {
      const done = g.saved >= g.target;
      return `
      <article class="card">
        <h2>${escapeHtml(g.name)}</h2>
        <p class="big">${money(g.saved)} <span class="muted small">of ${money(g.target)}</span></p>
        ${progressBar(g.saved, g.target, done ? '#16a34a' : '#0891b2')}
        <p class="muted">${pct(g.saved, g.target)} there · ${escapeHtml(g.note)}</p>
      </article>`;
    }).join('')}
  </section>
  <section class="panel tip">
    <h2>What happens at 100%</h2>
    <p>The washing-machine pot finished this month, so its $65/month rolls into the education pot from December. When the emergency fund hits three months of costs, the $400 transfer splits between the holiday and education pots instead.</p>
  </section>`;
}

export function reportsView() {
  const rows = categoryRows().sort((a, b) => b.spent - a.spent);
  const spent = totalSpent();
  const slices = rows.map((r) => ({ label: r.label, value: r.spent, color: r.color }));
  const avgSaved = Math.round(MONTHS.reduce((s, m) => s + (m.income - m.spent), 0) / MONTHS.length);
  return `
  <section class="page-head">
    <h1>Reports</h1>
    <p class="muted">Where the money went in ${escapeHtml(HOUSEHOLD.monthLabel)}, and how the last six months compare. Average kept per month: ${money(avgSaved)}.</p>
  </section>
  <section class="panel split">
    <div>
      <h2>Spending breakdown</h2>
      ${donutChart(slices, 210)}
    </div>
    <div class="legend">
      ${rows.map((r) => `<div class="legend-row"><span class="swatch" style="background:${r.color}"></span><span class="legend-name">${escapeHtml(r.label)}</span><span class="legend-fig">${money(r.spent)}</span><span class="legend-pct">${pct(r.spent, spent)}</span></div>`).join('')}
    </div>
  </section>
  <section class="panel">
    <h2>Income vs spending — last 6 months</h2>
    <p class="muted"><span class="key teal"></span> Income <span class="key amber"></span> Spending · figure above each pair is what was kept</p>
    ${monthlyBars(MONTHS)}
    <p class="muted">November is part-month (to the 26th), so its spending bar is shorter than a full month's. Rent and the savings transfer have already left, which is why the kept figure still looks healthy.</p>
  </section>`;
}

export function plannerView() {
  return `
  <section class="page-head">
    <h1>50/30/20 planner</h1>
    <p class="muted">A simple rule of thumb: 50% of take-home pay for needs, 30% for wants, 20% for savings and debt. Type an income and see the split.</p>
  </section>
  <section class="panel">
    <form id="planner-form" class="planner-form">
      <label>Monthly take-home pay ($) <input type="number" name="income" id="planner-income" value="${totalIncome()}" min="0" step="10"></label>
      <button type="submit" class="btn">Calculate split</button>
    </form>
    <div id="planner-out" aria-live="polite"></div>
  </section>
  <section class="panel tip">
    <h2>How this household compares</h2>
    <p>Needs here (housing, groceries, transport, utilities, health, kids) run about ${money(1850 + 720 + 380 + 310 + 180 + 240)} of planned spend — a touch over the 50% guide because rent in this city is high. The savings line is the one they protect: 20% would be ${money(Math.round(totalIncome() * 0.2))}, and the current $600 savings budget plus goal transfers gets close.</p>
  </section>`;
}

export function plannerResult(income) {
  const needs = Math.round(income * 0.5);
  const wants = Math.round(income * 0.3);
  const savings = income - needs - wants;
  return `
    <div class="cards planner-cards">
      <article class="card"><h2>Needs · 50%</h2><p class="big">${money(needs)}</p><p class="muted">Rent, groceries, bills, transport, minimum payments</p></article>
      <article class="card"><h2>Wants · 30%</h2><p class="big">${money(wants)}</p><p class="muted">Dining out, streaming, hobbies, holidays</p></article>
      <article class="card"><h2>Savings · 20%</h2><p class="big">${money(savings)}</p><p class="muted">Emergency fund, goals, extra debt payments</p></article>
    </div>
    <p class="muted">On ${money(income)} a month that is ${money(Math.round(needs / 4.33))} a week for needs and ${money(Math.round(savings / 4.33))} a week put aside.</p>`;
}

export function notFoundView() {
  return `<section class="page-head"><h1>Page not found</h1><p class="muted">That page does not exist. <a href="#/">Back to the dashboard</a>.</p></section>`;
}
