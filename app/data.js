// HearthLedger seed data: one household's real figures for November 2026.
// All money in whole US dollars. Amounts: negative = money out.

export const HOUSEHOLD = {
  name: 'The Hartley household',
  members: 'Maya & Tom, two kids',
  monthLabel: 'November 2026',
  today: '2026-11-26',
};

export const INCOME = [
  { label: 'Maya — salary (teaching)', amount: 3420 },
  { label: 'Tom — salary (logistics)', amount: 2980 },
  { label: 'Weekend market stall', amount: 260 },
];

export const CATEGORIES = [
  { id: 'housing', label: 'Housing', budget: 1850, color: '#0f766e' },
  { id: 'groceries', label: 'Groceries', budget: 720, color: '#16a34a' },
  { id: 'transport', label: 'Transport', budget: 380, color: '#2563eb' },
  { id: 'utilities', label: 'Utilities', budget: 310, color: '#7c3aed' },
  { id: 'dining', label: 'Dining out', budget: 220, color: '#db2777' },
  { id: 'health', label: 'Health', budget: 180, color: '#dc2626' },
  { id: 'kids', label: 'Kids & school', budget: 240, color: '#ea580c' },
  { id: 'fun', label: 'Fun & hobbies', budget: 160, color: '#ca8a04' },
  { id: 'savings', label: 'Savings', budget: 600, color: '#0891b2' },
];

export const TRANSACTIONS = [
  { date: '2026-11-01', desc: 'Rent — Maple St flat', cat: 'housing', amount: -1650 },
  { date: '2026-11-02', desc: 'Weekly groceries — FreshMart', cat: 'groceries', amount: -142 },
  { date: '2026-11-03', desc: 'Electricity bill', cat: 'utilities', amount: -96 },
  { date: '2026-11-04', desc: 'Bus passes (family)', cat: 'transport', amount: -120 },
  { date: '2026-11-05', desc: 'Maya salary', cat: 'income', amount: 3420 },
  { date: '2026-11-06', desc: 'Pharmacy — inhaler refill', cat: 'health', amount: -38 },
  { date: '2026-11-07', desc: 'School lunches top-up', cat: 'kids', amount: -60 },
  { date: '2026-11-08', desc: 'Groceries — FreshMart', cat: 'groceries', amount: -128 },
  { date: '2026-11-09', desc: 'Pizza night with neighbours', cat: 'dining', amount: -54 },
  { date: '2026-11-10', desc: 'Tom salary', cat: 'income', amount: 2980 },
  { date: '2026-11-11', desc: 'Water & waste bill', cat: 'utilities', amount: -64 },
  { date: '2026-11-12', desc: 'Fuel — car', cat: 'transport', amount: -72 },
  { date: '2026-11-13', desc: 'Groceries — market', cat: 'groceries', amount: -96 },
  { date: '2026-11-14', desc: 'Kids swimming lessons', cat: 'kids', amount: -80 },
  { date: '2026-11-15', desc: 'Streaming + music subs', cat: 'fun', amount: -29 },
  { date: '2026-11-16', desc: 'Groceries — FreshMart', cat: 'groceries', amount: -151 },
  { date: '2026-11-17', desc: 'Dentist check-up (Tom)', cat: 'health', amount: -85 },
  { date: '2026-11-18', desc: 'Internet bill', cat: 'utilities', amount: -55 },
  { date: '2026-11-19', desc: 'Weekend market stall takings', cat: 'income', amount: 260 },
  { date: '2026-11-20', desc: 'Groceries — FreshMart', cat: 'groceries', amount: -133 },
  { date: '2026-11-21', desc: 'Cinema — family tickets', cat: 'fun', amount: -48 },
  { date: '2026-11-22', desc: 'Transfer to emergency fund', cat: 'savings', amount: -400 },
  { date: '2026-11-23', desc: 'Groceries — market', cat: 'groceries', amount: -88 },
  { date: '2026-11-24', desc: 'Car service deposit', cat: 'transport', amount: -150 },
  { date: '2026-11-25', desc: 'School trip payment', cat: 'kids', amount: -45 },
  { date: '2026-11-26', desc: 'Groceries — FreshMart', cat: 'groceries', amount: -67 },
];

export const BILLS = [
  { name: 'Rent — Maple St flat', due: '2026-12-01', amount: 1650, status: 'scheduled' },
  { name: 'Electricity', due: '2026-12-03', amount: 98, status: 'scheduled' },
  { name: 'Car insurance (quarterly)', due: '2026-12-05', amount: 212, status: 'scheduled' },
  { name: 'Internet', due: '2026-12-08', amount: 55, status: 'scheduled' },
  { name: 'Mobile phones (2 lines)', due: '2026-12-10', amount: 64, status: 'scheduled' },
  { name: 'Water & waste', due: '2026-12-11', amount: 66, status: 'scheduled' },
  { name: 'Kids swimming (term 2)', due: '2026-12-14', amount: 160, status: 'scheduled' },
  { name: 'Electricity — October', due: '2026-11-03', amount: 96, status: 'paid' },
  { name: 'Water & waste — October', due: '2026-11-11', amount: 64, status: 'paid' },
  { name: 'Internet — November', due: '2026-11-18', amount: 55, status: 'paid' },
];

export const GOALS = [
  { name: 'Emergency fund (3 months)', target: 9000, saved: 5400, note: '$400/mo auto-transfer' },
  { name: 'Summer holiday — coast trip', target: 2400, saved: 1150, note: 'Booked cottage, balance due March' },
  { name: 'New washing machine', target: 650, saved: 650, note: 'Reached — bought 12 Nov' },
  { name: 'Kids education pot', target: 3000, saved: 720, note: 'Started September 2026' },
];

export const MONTHS = [
  { label: 'Jun', income: 6410, spent: 5210 },
  { label: 'Jul', income: 6480, spent: 5480 },
  { label: 'Aug', income: 6590, spent: 5690 },
  { label: 'Sep', income: 6520, spent: 5340 },
  { label: 'Oct', income: 6610, spent: 5510 },
  { label: 'Nov', income: 6660, spent: 4127 },
];
