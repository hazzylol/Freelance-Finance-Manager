// screens.jsx — Dashboard, Invoices, Clients
const { useState, useEffect } = React;

function ActivityRow({ a }) {
  const inc = a.type === 'income';
  return (
    <div className="act-row">
      <div className={'act-ic ' + (inc ? 'inc' : 'exp')}>
        <Icon name={inc ? 'arrowDown' : 'arrowUp'} size={17} stroke={2.4} />
      </div>
      <div className="act-mid">
        <div className="act-title">{a.title}</div>
        <div className="act-note">{a.note}</div>
      </div>
      <div className="act-right">
        <div className={'act-amt mono ' + (inc ? 'pos' : '')}>{money(inc ? a.amount : -a.amount, { sign: true })}</div>
        <div className="act-date">{a.date}</div>
      </div>
    </div>
  );
}

// ---------------- DASHBOARD ----------------
function Dashboard({ state, onQuickAdd, onNav }) {
  const { user, month, activity, invoices, pnl } = state;
  const incomeThis = pnl[pnl.length - 1].income;
  const incomeLast = pnl[pnl.length - 2].income;
  const delta = Math.round((incomeThis - incomeLast) / incomeLast * 100);
  const outstanding = invoices.filter(i => i.status !== 'paid');
  const outstandingAmt = outstanding.reduce((s, i) => s + i.amount, 0);
  const overdueCount = invoices.filter(i => i.status === 'overdue').length;
  const taxSet = Math.round(incomeThis * 0.25);
  const sparkMax = Math.max(...pnl.map(p => p.income));

  return (
    <div className="screen">
      <div className="screen-scroll">
        <div className="dash-top">
          <div>
            <div className="dash-hi">Good morning,</div>
            <div className="dash-name">{user.name.split(' ')[0]}</div>
          </div>
          <div className="dash-top-actions">
            <IconBtn name="bell" badge={overdueCount} ghost />
            <Avatar name={user.name} size={42} />
          </div>
        </div>

        {/* hero income */}
        <Card className="hero">
          <div className="hero-row">
            <div>
              <div className="lbl">Income · {month}</div>
              <div className="hero-num mono">{money(incomeThis)}</div>
            </div>
            <div className={'delta ' + (delta >= 0 ? 'up' : 'down')}>
              <Icon name={delta >= 0 ? 'trending' : 'arrowDown'} size={14} stroke={2.2} />
              {Math.abs(delta)}%
            </div>
          </div>
          <div className="spark">
            {pnl.map((p, i) => (
              <div key={i} className={'spark-bar' + (i === pnl.length - 1 ? ' now' : '')}
                   style={{ height: (p.income / sparkMax * 100) + '%' }} />
            ))}
          </div>
          <div className="spark-axis">
            {pnl.map((p, i) => <span key={i}>{p.m}</span>)}
          </div>
        </Card>

        {/* stat duo */}
        <div className="duo">
          <Card className="stat" onClick={() => onNav('invoices')}>
            <div className="stat-top"><Icon name="invoice" size={18} /><Icon name="chevronRight" size={16} style={{ opacity: .4 }} /></div>
            <div className="stat-num mono">{outstanding.length}</div>
            <div className="stat-lbl">Outstanding invoices</div>
            <div className="stat-foot mono">{money(outstandingAmt)} <span>· {overdueCount} overdue</span></div>
          </Card>
          <Card className="stat" onClick={() => onNav('tax')}>
            <div className="stat-top"><Icon name="tax" size={18} /><Icon name="chevronRight" size={16} style={{ opacity: .4 }} /></div>
            <div className="stat-num mono">{money(taxSet)}</div>
            <div className="stat-lbl">Tax set aside</div>
            <div className="stat-foot"><span className="chip-mini">25% of income</span></div>
          </Card>
        </div>

        {/* quick add */}
        <div className="quickadd">
          <button className="qa-btn inc" onClick={() => onQuickAdd('income')}>
            <span className="qa-ic"><Icon name="arrowDown" size={18} stroke={2.4} /></span>
            <span>Add income</span>
          </button>
          <button className="qa-btn exp" onClick={() => onQuickAdd('expense')}>
            <span className="qa-ic"><Icon name="arrowUp" size={18} stroke={2.4} /></span>
            <span>Add expense</span>
          </button>
        </div>

        {/* recent activity */}
        <div className="sec-head">
          <span>Recent activity</span>
          <button className="link">See all</button>
        </div>
        <Card className="list">
          {activity.slice(0, 5).map((a, i) => <ActivityRow key={a.id} a={a} />)}
        </Card>
        <div className="scr-pad" />
      </div>
    </div>
  );
}

// ---------------- INVOICES ----------------
function Invoices({ state, onCreate }) {
  const [filter, setFilter] = useState('all');
  const tabs = [
    { id: 'all', label: 'All' },
    { id: 'unpaid', label: 'Unpaid' },
    { id: 'overdue', label: 'Overdue' },
    { id: 'paid', label: 'Paid' },
  ];
  const list = state.invoices.filter(i => filter === 'all' ? true : i.status === filter);
  const outstanding = state.invoices.filter(i => i.status !== 'paid').reduce((s, i) => s + i.amount, 0);
  const overdueAmt = state.invoices.filter(i => i.status === 'overdue').reduce((s, i) => s + i.amount, 0);

  return (
    <div className="screen">
      <div className="screen-scroll">
        <ScreenHeader title="Invoices" sub={state.invoices.length + ' total'}
          right={<button className="primary-sm" onClick={onCreate}><Icon name="plus" size={17} stroke={2.4} />New</button>} />

        <div className="duo">
          <Card className="mini">
            <div className="mini-lbl">Outstanding</div>
            <div className="mini-num mono">{money(outstanding)}</div>
          </Card>
          <Card className="mini">
            <div className="mini-lbl">Overdue</div>
            <div className="mini-num mono neg">{money(overdueAmt)}</div>
          </Card>
        </div>

        <div className="chips">
          {tabs.map(t => (
            <button key={t.id} className={'chip' + (filter === t.id ? ' on' : '')} onClick={() => setFilter(t.id)}>{t.label}</button>
          ))}
        </div>

        <div className="inv-list">
          {list.map(inv => (
            <Card className="inv" key={inv.id}>
              <div className="inv-l">
                <div className="inv-top">
                  <span className="inv-client">{inv.client}</span>
                  <StatusBadge status={inv.status} />
                </div>
                <div className="inv-meta">#{inv.num} · {inv.items} item{inv.items > 1 ? 's' : ''} · due {inv.due}</div>
              </div>
              <div className="inv-amt mono">{money(inv.amount)}</div>
            </Card>
          ))}
          {list.length === 0 && <div className="empty">No {filter} invoices</div>}
        </div>
        <div className="scr-pad" />
      </div>
    </div>
  );
}

// ---------------- CLIENTS ----------------
function Clients({ state }) {
  const totalBilled = state.clients.reduce((s, c) => s + c.billed, 0);
  const activeProjects = state.clients.reduce((s, c) => s + c.projects, 0);
  return (
    <div className="screen">
      <div className="screen-scroll">
        <ScreenHeader title="Clients" sub={state.clients.length + ' clients'}
          right={<button className="primary-sm"><Icon name="plus" size={17} stroke={2.4} />Add</button>} />

        <div className="duo">
          <Card className="mini">
            <div className="mini-lbl">Total billed</div>
            <div className="mini-num mono">{money(totalBilled)}</div>
          </Card>
          <Card className="mini">
            <div className="mini-lbl">Active projects</div>
            <div className="mini-num mono">{activeProjects}</div>
          </Card>
        </div>

        <div className="searchbar">
          <Icon name="search" size={18} style={{ opacity: .5 }} />
          <span>Search clients</span>
        </div>

        <div className="client-list">
          {state.clients.slice().sort((a, b) => b.billed - a.billed).map(c => (
            <Card className="client" key={c.id}>
              <Avatar name={c.name} color={c.color} size={46} />
              <div className="client-mid">
                <div className="client-name">{c.name}</div>
                <div className="client-sub">{c.contact} · last paid {c.lastPay}</div>
              </div>
              <div className="client-right">
                <div className="client-billed mono">{money(c.billed)}</div>
                <div className={'proj-tag' + (c.projects === 0 ? ' off' : '')}>
                  {c.projects > 0 ? c.projects + ' active' : 'No active'}
                </div>
              </div>
            </Card>
          ))}
        </div>
        <div className="scr-pad" />
      </div>
    </div>
  );
}

Object.assign(window, { Dashboard, Invoices, Clients, ActivityRow });
