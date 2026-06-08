// components.jsx — shell, nav, primitives, charts
const { useState, useEffect, useRef } = React;

// ---------- helpers ----------
const money = (n, { sign = false, cents = false } = {}) => {
  const v = Math.abs(n);
  const s = '$' + v.toLocaleString('en-US', { minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: cents ? 2 : 0 });
  if (sign) return (n < 0 ? '−' : '+') + s;
  return (n < 0 ? '−' : '') + s;
};
const compact = (n) => n >= 1000 ? '$' + (n / 1000).toFixed(n % 1000 === 0 ? 0 : 1) + 'k' : '$' + n;

// ---------- phone shell ----------
function Phone({ children }) {
  return (
    <div className="phone">
      <div className="phone-screen">
        <StatusBar />
        {children}
      </div>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="statusbar">
      <span className="sb-time">9:41</span>
      <div className="sb-notch" />
      <div className="sb-icons">
        <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor"><rect x="0" y="6" width="3" height="6" rx="1"/><rect x="4.5" y="3.5" width="3" height="8.5" rx="1"/><rect x="9" y="1.5" width="3" height="10.5" rx="1" opacity="0.4"/></svg>
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M8 9.5 1.2 3.2a10 10 0 0 1 13.6 0L8 9.5Z"/></svg>
        <svg width="22" height="12" viewBox="0 0 22 12" fill="none"><rect x="0.6" y="0.6" width="17" height="10.8" rx="2.4" stroke="currentColor" strokeWidth="1.2" opacity="0.5"/><rect x="2" y="2" width="13" height="8" rx="1.4" fill="currentColor"/><rect x="19" y="3.5" width="1.6" height="5" rx="0.8" fill="currentColor" opacity="0.5"/></svg>
      </div>
    </div>
  );
}

// ---------- bottom nav ----------
const NAV = [
  { id: 'home',     label: 'Home',     icon: 'home' },
  { id: 'invoices', label: 'Invoices', icon: 'invoice' },
  { id: 'clients',  label: 'Clients',  icon: 'clients' },
  { id: 'reports',  label: 'Reports',  icon: 'chart' },
  { id: 'tax',      label: 'Tax',      icon: 'tax' },
];

function BottomNav({ active, onNav }) {
  return (
    <div className="bottomnav">
      {NAV.map(n => {
        const on = active === n.id;
        return (
          <button key={n.id} className={'navbtn' + (on ? ' on' : '')} onClick={() => onNav(n.id)}>
            <span className="navicon"><Icon name={n.icon} size={22} stroke={on ? 2.2 : 1.9} /></span>
            <span className="navlabel">{n.label}</span>
          </button>
        );
      })}
      <div className="navpill" />
    </div>
  );
}

// ---------- primitives ----------
function Card({ children, className = '', ...rest }) {
  return <div className={'card ' + className} {...rest}>{children}</div>;
}

function StatusBadge({ status }) {
  const map = {
    paid:    { t: 'Paid',    c: 'var(--pos)',  bg: 'rgba(74,222,128,.13)' },
    unpaid:  { t: 'Unpaid',  c: 'var(--warn)', bg: 'rgba(245,181,68,.14)' },
    overdue: { t: 'Overdue', c: 'var(--neg)',  bg: 'rgba(255,107,94,.14)' },
    draft:   { t: 'Draft',   c: 'var(--txt3)', bg: 'rgba(255,255,255,.06)' },
  };
  const m = map[status] || map.draft;
  return <span className="badge" style={{ color: m.c, background: m.bg }}>
    <span className="badge-dot" style={{ background: m.c }} />{m.t}
  </span>;
}

function Avatar({ name, color = 'var(--accent)', size = 42 }) {
  const initials = name.split(' ').map(w => w[0]).slice(0, 2).join('');
  return (
    <div className="avatar" style={{ width: size, height: size, '--ac': color }}>
      <span style={{ fontSize: size * 0.36 }}>{initials}</span>
    </div>
  );
}

function ScreenHeader({ title, sub, right }) {
  return (
    <div className="scr-header">
      <div>
        <div className="scr-title">{title}</div>
        {sub && <div className="scr-sub">{sub}</div>}
      </div>
      {right}
    </div>
  );
}

function IconBtn({ name, onClick, badge, ghost }) {
  return (
    <button className={'iconbtn' + (ghost ? ' ghost' : '')} onClick={onClick}>
      <Icon name={name} size={20} />
      {badge ? <span className="iconbtn-badge">{badge}</span> : null}
    </button>
  );
}

// ---------- grouped bar chart (income vs expense) ----------
function BarChart({ data }) {
  const max = Math.max(...data.map(d => d.income));
  const niceMax = Math.ceil(max / 2000) * 2000;
  const grid = [0, 0.25, 0.5, 0.75, 1].map(f => niceMax * f);
  return (
    <div className="barchart">
      <div className="bc-grid">
        {grid.slice().reverse().map((g, i) => (
          <div className="bc-gridline" key={i}>
            <span className="bc-glabel">{g === 0 ? '0' : '$' + (g / 1000) + 'k'}</span>
            <span className="bc-grule" />
          </div>
        ))}
      </div>
      <div className="bc-bars">
        {data.map(d => (
          <div className="bc-col" key={d.m}>
            <div className="bc-pair">
              <div className="bc-bar inc" style={{ height: (d.income / niceMax * 100) + '%' }} title={'Income ' + money(d.income)} />
              <div className="bc-bar exp" style={{ height: (d.expense / niceMax * 100) + '%' }} title={'Expense ' + money(d.expense)} />
            </div>
            <div className="bc-mlabel">{d.m}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------- donut chart ----------
function Donut({ data, total, size = 168, thickness = 26 }) {
  const r = (size - thickness) / 2;
  const C = 2 * Math.PI * r;
  let acc = 0;
  const sum = data.reduce((s, d) => s + d.amount, 0);
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="donut">
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,.06)" strokeWidth={thickness} />
      {data.map((d, i) => {
        const frac = d.amount / sum;
        const dash = frac * C;
        const off = acc * C;
        acc += frac;
        return (
          <circle key={i} cx={size/2} cy={size/2} r={r} fill="none"
            stroke={d.color} strokeWidth={thickness}
            strokeDasharray={`${dash} ${C - dash}`} strokeDashoffset={-off}
            transform={`rotate(-90 ${size/2} ${size/2})`} strokeLinecap="butt" />
        );
      })}
      <text x="50%" y="46%" textAnchor="middle" className="donut-num">{compact(total)}</text>
      <text x="50%" y="59%" textAnchor="middle" className="donut-cap">expenses</text>
    </svg>
  );
}

// ---------- progress ring ----------
function Ring({ pct, size = 130, thickness = 12, color = 'var(--pos)', children }) {
  const r = (size - thickness) / 2;
  const C = 2 * Math.PI * r;
  const dash = Math.min(pct, 1) * C;
  return (
    <div className="ringwrap" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="ring">
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,.07)" strokeWidth={thickness} />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={thickness}
          strokeDasharray={`${dash} ${C - dash}`} strokeLinecap="round"
          transform={`rotate(-90 ${size/2} ${size/2})`} />
      </svg>
      <div className="ring-center">{children}</div>
    </div>
  );
}

Object.assign(window, {
  money, compact, Phone, StatusBar, BottomNav, NAV, Card, StatusBadge,
  Avatar, ScreenHeader, IconBtn, BarChart, Donut, Ring,
});
