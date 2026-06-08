// reports.jsx — P&L Report + Tax Calculator
const { useState } = React;

// ---------------- P&L REPORT ----------------
function Reports({ state }) {
  const { pnl, expenseCats } = state;
  const income = pnl.reduce((s, p) => s + p.income, 0);
  const expense = pnl.reduce((s, p) => s + p.expense, 0);
  const net = income - expense;
  const margin = Math.round(net / income * 100);
  const expTotal = expenseCats.reduce((s, c) => s + c.amount, 0);

  return (
    <div className="screen">
      <div className="screen-scroll">
        <ScreenHeader title="Profit & Loss"
          right={<button className="range-btn">Last 6 months <Icon name="chevronDown" size={15} /></button>} />

        {/* net profit hero */}
        <Card className="hero">
          <div className="lbl">Net profit</div>
          <div className="hero-row" style={{ alignItems: 'flex-end' }}>
            <div className="hero-num mono pos">{money(net)}</div>
            <div className="delta up"><Icon name="trending" size={14} stroke={2.2} />{margin}% margin</div>
          </div>
          <div className="pnl-legend">
            <div className="pl-item"><span className="dot" style={{ background: 'var(--pos)' }} />Income <b className="mono">{money(income)}</b></div>
            <div className="pl-item"><span className="dot" style={{ background: 'var(--neg)' }} />Expenses <b className="mono">{money(expense)}</b></div>
          </div>
        </Card>

        {/* bar chart */}
        <div className="sec-head"><span>Monthly performance</span></div>
        <Card className="chartcard">
          <BarChart data={pnl} />
        </Card>

        {/* donut */}
        <div className="sec-head"><span>Expense breakdown</span></div>
        <Card className="chartcard donutcard">
          <Donut data={expenseCats} total={expTotal} />
          <div className="donut-legend">
            {expenseCats.map(c => (
              <div className="dl-row" key={c.label}>
                <span className="dot" style={{ background: c.color }} />
                <span className="dl-label">{c.label}</span>
                <span className="dl-pct mono">{Math.round(c.amount / expTotal * 100)}%</span>
                <span className="dl-amt mono">{money(c.amount)}</span>
              </div>
            ))}
          </div>
        </Card>
        <div className="scr-pad" />
      </div>
    </div>
  );
}

// ---------------- TAX CALCULATOR ----------------
function Tax({ state }) {
  const { pnl, month } = state;
  const [rate, setRate] = useState(25);
  const earnedThis = pnl[pnl.length - 1].income;
  const ytdIncome = pnl.reduce((s, p) => s + p.income, 0);
  const ytdExpense = pnl.reduce((s, p) => s + p.expense, 0);
  const taxableYtd = ytdIncome - ytdExpense;
  const projectedAnnual = Math.round(taxableYtd / pnl.length * 12);
  const annualTax = Math.round(projectedAnnual * rate / 100);
  const setAsideSoFar = Math.round(taxableYtd * rate / 100);
  const goal = Math.round(taxableYtd * rate / 100); // matches what should be aside YTD
  const setAsidePct = 1; // on track in this seed
  const effRate = rate;

  const quarters = [
    { q: 'Q1', range: 'Jan–Mar', due: 'Apr 15', amt: Math.round(annualTax * 0.24), status: 'paid' },
    { q: 'Q2', range: 'Apr–Jun', due: 'Jun 15', amt: Math.round(annualTax * 0.26), status: 'due' },
    { q: 'Q3', range: 'Jul–Sep', due: 'Sep 15', amt: Math.round(annualTax * 0.25), status: 'upcoming' },
    { q: 'Q4', range: 'Oct–Dec', due: 'Jan 15', amt: Math.round(annualTax * 0.25), status: 'upcoming' },
  ];

  return (
    <div className="screen">
      <div className="screen-scroll">
        <ScreenHeader title="Tax Estimator" sub="2026 · self-employed" />

        {/* projected annual tax hero */}
        <Card className="hero taxhero">
          <div className="taxhero-grid">
            <div>
              <div className="lbl">Projected tax owed · 2026</div>
              <div className="hero-num mono">{money(annualTax)}</div>
              <div className="taxhero-foot">on ~{money(projectedAnnual)} projected taxable income</div>
            </div>
            <Ring pct={setAsidePct} size={104} thickness={11} color="var(--pos)">
              <div className="ring-pct mono">{Math.round(setAsideSoFar / goal * 100)}%</div>
              <div className="ring-cap">set aside</div>
            </Ring>
          </div>
        </Card>

        {/* this month + rate slider */}
        <Card className="ratecard">
          <div className="rate-row">
            <div>
              <div className="lbl">Earned this month · {month}</div>
              <div className="rate-earned mono">{money(earnedThis)}</div>
            </div>
            <div className="rate-pill mono">{rate}%</div>
          </div>
          <div className="rate-slider">
            <input type="range" min="15" max="40" step="1" value={rate}
              onChange={e => setRate(+e.target.value)}
              style={{ '--fill': ((rate - 15) / 25 * 100) + '%' }} />
          </div>
          <div className="rate-foot">
            <span>Set-aside rate</span>
            <span className="mono">{money(Math.round(earnedThis * rate / 100))} this month</span>
          </div>
        </Card>

        {/* breakdown */}
        <div className="sec-head"><span>Breakdown · year to date</span></div>
        <Card className="list">
          <Brk label="Gross income" val={money(ytdIncome)} />
          <Brk label="Deductible expenses" val={'− ' + money(ytdExpense)} neg />
          <Brk label="Taxable income" val={money(taxableYtd)} bold />
          <Brk label="Effective set-aside" val={effRate + '%'} />
          <Brk label="Set aside so far" val={money(setAsideSoFar)} pos />
        </Card>

        {/* quarterly */}
        <div className="sec-head"><span>Quarterly estimates</span></div>
        <Card className="list">
          {quarters.map(q => (
            <div className="qrow" key={q.q}>
              <div className={'qbadge ' + q.status}>{q.q}</div>
              <div className="qmid">
                <div className="qrange">{q.range}</div>
                <div className="qdue">Due {q.due}</div>
              </div>
              <div className="qright">
                <div className="qamt mono">{money(q.amt)}</div>
                <div className={'qstatus ' + q.status}>
                  {q.status === 'paid' ? 'Paid' : q.status === 'due' ? 'Due soon' : 'Upcoming'}
                </div>
              </div>
            </div>
          ))}
        </Card>
        <div className="scr-pad" />
      </div>
    </div>
  );
}

function Brk({ label, val, neg, pos, bold }) {
  return (
    <div className={'brk' + (bold ? ' bold' : '')}>
      <span className="brk-l">{label}</span>
      <span className={'brk-v mono' + (neg ? ' neg' : '') + (pos ? ' pos' : '')}>{val}</span>
    </div>
  );
}

Object.assign(window, { Reports, Tax, Brk });
