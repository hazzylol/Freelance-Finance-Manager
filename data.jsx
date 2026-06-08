// data.jsx — seed data for the Freelancer Finance Manager prototype

const SEED = {
  user: { name: 'Maya Okafor', trade: 'Brand & Motion Designer', initials: 'MO' },
  month: 'June 2026',

  // Recent income/expense activity (most recent first)
  activity: [
    { id: 'a1', type: 'income',  title: 'Northwind Studio',   note: 'Invoice #1042 paid',   amount: 4800, date: 'Jun 4', cat: 'Client work' },
    { id: 'a2', type: 'expense', title: 'Adobe Creative Cloud', note: 'Subscription',         amount: 59,   date: 'Jun 3', cat: 'Software' },
    { id: 'a3', type: 'income',  title: 'Lumen Health',        note: 'Retainer · June',      amount: 2500, date: 'Jun 1', cat: 'Retainer' },
    { id: 'a4', type: 'expense', title: 'Figma',               note: 'Org seat',             amount: 45,   date: 'May 30', cat: 'Software' },
    { id: 'a5', type: 'expense', title: 'Wacom tablet',        note: 'Equipment',            amount: 380,  date: 'May 28', cat: 'Equipment' },
    { id: 'a6', type: 'income',  title: 'Cedar & Co.',         note: 'Invoice #1039 paid',   amount: 3200, date: 'May 26', cat: 'Client work' },
  ],

  invoices: [
    { id: 'i1', num: '1045', client: 'Lumen Health',    amount: 2500, status: 'unpaid',  issued: 'Jun 1',  due: 'Jun 15', items: 1 },
    { id: 'i2', num: '1044', client: 'Atlas Ventures',  amount: 6200, status: 'overdue', issued: 'May 5',  due: 'May 20', items: 3 },
    { id: 'i3', num: '1043', client: 'Cedar & Co.',     amount: 1800, status: 'unpaid',  issued: 'Jun 2',  due: 'Jun 18', items: 2 },
    { id: 'i4', num: '1042', client: 'Northwind Studio',amount: 4800, status: 'paid',    issued: 'May 18', due: 'Jun 2',  items: 4 },
    { id: 'i5', num: '1041', client: 'Wavelength FM',   amount: 950,  status: 'overdue', issued: 'Apr 28', due: 'May 12', items: 1 },
    { id: 'i6', num: '1039', client: 'Cedar & Co.',     amount: 3200, status: 'paid',    issued: 'May 10', due: 'May 24', items: 2 },
    { id: 'i7', num: '1038', client: 'Northwind Studio',amount: 2100, status: 'paid',    issued: 'Apr 22', due: 'May 6',  items: 2 },
  ],

  clients: [
    { id: 'c1', name: 'Northwind Studio', contact: 'Devon Ray',   billed: 28400, lastPay: 'Jun 4',  projects: 2, color: '#4ade80' },
    { id: 'c2', name: 'Atlas Ventures',   contact: 'Priya Shah',  billed: 19600, lastPay: 'Apr 30', projects: 1, color: '#5b8cff' },
    { id: 'c3', name: 'Lumen Health',     contact: 'Sam Cole',    billed: 15000, lastPay: 'May 28', projects: 1, color: '#c4b5fd' },
    { id: 'c4', name: 'Cedar & Co.',      contact: 'Iris Vaughn', billed: 12200, lastPay: 'May 26', projects: 2, color: '#f5b544' },
    { id: 'c5', name: 'Wavelength FM',    contact: 'Theo Park',   billed: 6800,  lastPay: 'Mar 14', projects: 0, color: '#ff8a73' },
  ],

  // P&L — 6-month income/expense history
  pnl: [
    { m: 'Jan', income: 7200,  expense: 2400 },
    { m: 'Feb', income: 9100,  expense: 2900 },
    { m: 'Mar', income: 6400,  expense: 3300 },
    { m: 'Apr', income: 10800, expense: 3100 },
    { m: 'May', income: 12500, expense: 4200 },
    { m: 'Jun', income: 11300, expense: 2800 },
  ],

  expenseCats: [
    { label: 'Software',    amount: 1240, color: '#4ade80' },
    { label: 'Equipment',   amount: 980,  color: '#5b8cff' },
    { label: 'Contractors', amount: 1600, color: '#c4b5fd' },
    { label: 'Travel',      amount: 540,  color: '#f5b544' },
    { label: 'Office',      amount: 320,  color: '#ff8a73' },
  ],
};

window.SEED = SEED;
