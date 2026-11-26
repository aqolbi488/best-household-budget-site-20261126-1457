// In-memory state for HearthLedger. Views read through these helpers so an
// added transaction immediately changes every total, bar and chart.

import { CATEGORIES, TRANSACTIONS, INCOME } from './data.js';

let transactions = TRANSACTIONS.map((t) => ({ ...t }));

export function allTransactions() {
  return [...transactions].sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
}

export function addTransaction(entry) {
  transactions.push({ ...entry });
}

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) || { id, label: id, budget: 0, color: '#64748b' };
}

export function spentInCategory(id) {
  return transactions
    .filter((t) => t.cat === id && t.amount < 0)
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);
}

export function totalIncome() {
  return INCOME.reduce((sum, i) => sum + i.amount, 0);
}

export function totalSpent() {
  return transactions.filter((t) => t.amount < 0).reduce((sum, t) => sum + Math.abs(t.amount), 0);
}

export function totalBudget() {
  return CATEGORIES.reduce((sum, c) => sum + c.budget, 0);
}

export function savingsRate() {
  const income = totalIncome();
  if (!income) return 0;
  return Math.max(0, Math.round(((income - totalSpent()) / income) * 100));
}

export function runningBalances() {
  let balance = 0;
  return allTransactions().map((t) => {
    balance += t.amount;
    return { ...t, balance };
  });
}

export function recentActivity(count) {
  return [...transactions]
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
    .slice(0, count);
}
