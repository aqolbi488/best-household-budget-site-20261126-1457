// Money and date formatting helpers for HearthLedger.

export function money(n) {
  const sign = n < 0 ? '−' : '';
  const abs = Math.abs(Math.round(n));
  return `${sign}$${abs.toLocaleString('en-US')}`;
}

export function signedMoney(n) {
  if (n > 0) return `+$${Math.abs(Math.round(n)).toLocaleString('en-US')}`;
  return money(n);
}

export function pct(part, whole) {
  if (!whole) return '0%';
  return `${Math.round((part / whole) * 100)}%`;
}

const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function shortDate(iso) {
  const parts = iso.split('-').map(Number);
  const month = MONTHS_SHORT[(parts[1] || 1) - 1] || '';
  return `${parts[2]} ${month}`;
}

export function longDate(iso) {
  const parts = iso.split('-').map(Number);
  const month = MONTHS_SHORT[(parts[1] || 1) - 1] || '';
  return `${parts[2]} ${month} ${parts[0]}`;
}

export function escapeHtml(s) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
