// HearthLedger router and control wiring. Hash routes keep every page one
// static file: #/ dashboard, #/budgets, #/transactions, #/bills, #/goals,
// #/reports, #/planner.

import { addTransaction } from './store.js';
import {
  dashboardView, budgetsView, transactionsView, billsView, goalsView,
  reportsView, plannerView, plannerResult, notFoundView,
} from './views.js';

const ROUTES = {
  '/': dashboardView,
  '/budgets': budgetsView,
  '/transactions': transactionsView,
  '/bills': billsView,
  '/goals': goalsView,
  '/reports': reportsView,
  '/planner': plannerView,
};

function currentPath() {
  const hash = window.location.hash.replace(/^#/, '');
  return hash === '' ? '/' : hash;
}

function render() {
  const path = currentPath();
  const view = ROUTES[path] || notFoundView;
  const main = document.getElementById('app');
  main.innerHTML = view();
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#${path}`);
  });
  wireControls(path);
  window.scrollTo(0, 0);
}

function wireControls(path) {
  if (path === '/transactions') {
    const form = document.getElementById('add-tx');
    if (form) {
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        const data = new FormData(form);
        const rawAmount = Math.abs(Number(data.get('amount')) || 0);
        const isIncome = data.get('isIncome') === 'on' || data.get('cat') === 'income';
        const desc = String(data.get('desc') || '').trim();
        const date = String(data.get('date') || '');
        if (!desc || !date || rawAmount <= 0) {
          document.getElementById('tx-note').textContent = 'Fill in a date, a description and an amount above zero.';
          return;
        }
        addTransaction({ date, desc, cat: String(data.get('cat')), amount: isIncome ? rawAmount : -rawAmount });
        render();
        const note = document.getElementById('tx-note');
        if (note) note.textContent = `Added “${desc}”. Totals, bars and charts now include it.`;
      });
    }
  }
  if (path === '/planner') {
    const form = document.getElementById('planner-form');
    const out = document.getElementById('planner-out');
    const input = document.getElementById('planner-income');
    const update = () => {
      const income = Math.max(0, Number(input.value) || 0);
      out.innerHTML = plannerResult(income);
    };
    if (form && out && input) {
      update();
      form.addEventListener('submit', (event) => { event.preventDefault(); update(); });
      input.addEventListener('input', update);
    }
  }
}

window.addEventListener('hashchange', render);
render();
