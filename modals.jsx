// modals.jsx — Sheet shell, QuickAdd, CreateInvoice
const { useState, useEffect } = React;

function Sheet({ open, onClose, children, title, sub }) {
  return (
    <div className={'sheet-root' + (open ? ' open' : '')}>
      <div className="sheet-backdrop" onClick={onClose} />
      <div className="sheet">
        <div className="sheet-grab" />
        <div className="sheet-head">
          <div>
            <div className="sheet-title">{title}</div>
            {sub && <div className="sheet-sub">{sub}</div>}
          </div>
          <button className="sheet-x" onClick={onClose}><Icon name="x" size={18} /></button>
        </div>
        <div className="sheet-body">{children}</div>
      </div>
    </div>
  );
}

// ---------------- QUICK ADD ----------------
const CATS = {
  income: ['Client work', 'Retainer', 'Royalties', 'Other'],
  expense: ['Software', 'Equipment', 'Travel', 'Contractors', 'Office'],
};

function QuickAdd({ open, kind, onClose, onSave }) {
  const [type, setType] = useState(kind || 'income');
  const [amt, setAmt] = useState('');
  const [cat, setCat] = useState('');
  const [src, setSrc] = useState('');

  useEffect(() => { if (open) { setType(kind || 'income'); setAmt(''); setCat(''); setSrc(''); } }, [open, kind]);

  const press = (k) => {
    setAmt(prev => {
      if (k === 'del') return prev.slice(0, -1);
      if (k === '.') return prev.includes('.') ? prev : (prev === '' ? '0.' : prev + '.');
      if (prev.includes('.') && prev.split('.')[1].length >= 2) return prev;
      if (prev === '0') return k;
      return prev + k;
    });
  };
  const val = parseFloat(amt || '0') || 0;
  const can = val > 0 && cat;

  const save = () => {
    onSave({
      id: 'a' + Date.now(), type,
      title: src || (type === 'income' ? cat : cat), note: cat,
      amount: Math.round(val), date: 'Jun 6', cat,
    });
    onClose();
  };

  return (
    <Sheet open={open} onClose={onClose} title="Quick add" sub="Log income or expense">
      <div className="seg">
        <button className={'seg-btn' + (type === 'income' ? ' on inc' : '')} onClick={() => { setType('income'); setCat(''); }}>Income</button>
        <button className={'seg-btn' + (type === 'expense' ? ' on exp' : '')} onClick={() => { setType('expense'); setCat(''); }}>Expense</button>
      </div>

      <div className="amt-display">
        <span className={'amt-sign ' + type}>{type === 'income' ? '+' : '−'}</span>
        <span className="amt-cur">$</span>
        <span className="amt-val mono">{amt === '' ? '0' : amt}</span>
      </div>

      <div className="cat-row">
        {CATS[type].map(c => (
          <button key={c} className={'cat-chip' + (cat === c ? ' on' : '')} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>

      <div className="keypad">
        {['1','2','3','4','5','6','7','8','9','.','0','del'].map(k => (
          <button key={k} className="key" onClick={() => press(k)}>
            {k === 'del' ? <Icon name="chevronLeft" size={20} /> : k}
          </button>
        ))}
      </div>

      <button className={'cta' + (can ? '' : ' disabled')} disabled={!can} onClick={save}>
        {can ? `Add ${type} · ${money(val)}` : 'Enter amount & category'}
      </button>
    </Sheet>
  );
}

// ---------------- CREATE INVOICE ----------------
const DUE_OPTS = [
  { id: 7, label: 'Net 7', due: 'Jun 13' },
  { id: 14, label: 'Net 14', due: 'Jun 20' },
  { id: 30, label: 'Net 30', due: 'Jul 6' },
];

function CreateInvoice({ open, clients, onClose, onSave }) {
  const [step, setStep] = useState(1);
  const [client, setClient] = useState(null);
  const [items, setItems] = useState([{ desc: '', amount: '' }]);
  const [due, setDue] = useState(DUE_OPTS[1]);

  useEffect(() => { if (open) { setStep(1); setClient(null); setItems([{ desc: '', amount: '' }]); setDue(DUE_OPTS[1]); } }, [open]);

  const total = items.reduce((s, it) => s + (parseFloat(it.amount) || 0), 0);
  const validItems = items.filter(it => it.desc && parseFloat(it.amount) > 0);
  const canStep1 = client && validItems.length > 0;

  const setItem = (i, key, v) => setItems(prev => prev.map((it, idx) => idx === i ? { ...it, [key]: v } : it));
  const addItem = () => setItems(prev => [...prev, { desc: '', amount: '' }]);
  const rmItem = (i) => setItems(prev => prev.length > 1 ? prev.filter((_, idx) => idx !== i) : prev);

  const create = () => {
    onSave({
      id: 'i' + Date.now(),
      num: String(1046 + Math.floor(Math.random() * 9)),
      client: client.name, amount: Math.round(total),
      status: 'unpaid', issued: 'Jun 6', due: due.due, items: validItems.length,
    });
    onClose();
  };

  return (
    <Sheet open={open} onClose={onClose} title="New invoice"
      sub={step === 1 ? 'Step 1 of 2 · Details' : 'Step 2 of 2 · Review'}>
      <div className="steps">
        <span className={'step-dot' + (step >= 1 ? ' on' : '')} />
        <span className={'step-bar' + (step >= 2 ? ' on' : '')} />
        <span className={'step-dot' + (step >= 2 ? ' on' : '')} />
      </div>

      {step === 1 && (
        <div className="ci-step">
          <div className="field-lbl">Client</div>
          <div className="ci-clients">
            {clients.map(c => (
              <button key={c.id} className={'ci-client' + (client?.id === c.id ? ' on' : '')} onClick={() => setClient(c)}>
                <Avatar name={c.name} color={c.color} size={34} />
                <span>{c.name}</span>
                {client?.id === c.id && <span className="ci-check"><Icon name="check" size={15} stroke={2.6} /></span>}
              </button>
            ))}
          </div>

          <div className="field-lbl">Line items</div>
          {items.map((it, i) => (
            <div className="li-row" key={i}>
              <input className="li-desc" placeholder="Description" value={it.desc} onChange={e => setItem(i, 'desc', e.target.value)} />
              <div className="li-amt-wrap">
                <span>$</span>
                <input className="li-amt mono" placeholder="0" inputMode="decimal" value={it.amount} onChange={e => setItem(i, 'amount', e.target.value.replace(/[^0-9.]/g, ''))} />
              </div>
              <button className="li-rm" onClick={() => rmItem(i)}><Icon name="x" size={15} /></button>
            </div>
          ))}
          <button className="add-line" onClick={addItem}><Icon name="plus" size={16} stroke={2.4} /> Add line item</button>

          <div className="field-lbl">Payment terms</div>
          <div className="due-row">
            {DUE_OPTS.map(d => (
              <button key={d.id} className={'due-chip' + (due.id === d.id ? ' on' : '')} onClick={() => setDue(d)}>
                <span>{d.label}</span><span className="due-date">{d.due}</span>
              </button>
            ))}
          </div>

          <div className="ci-total">
            <span>Total</span><span className="mono">{money(total)}</span>
          </div>
          <button className={'cta' + (canStep1 ? '' : ' disabled')} disabled={!canStep1} onClick={() => setStep(2)}>
            Review invoice
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="ci-step">
          <div className="review">
            <div className="rev-head">
              <Avatar name={client.name} color={client.color} size={44} />
              <div>
                <div className="rev-client">{client.name}</div>
                <div className="rev-sub">{client.contact}</div>
              </div>
              <StatusBadge status="draft" />
            </div>
            <div className="rev-items">
              {validItems.map((it, i) => (
                <div className="rev-li" key={i}>
                  <span>{it.desc}</span>
                  <span className="mono">{money(Math.round(parseFloat(it.amount)))}</span>
                </div>
              ))}
            </div>
            <div className="rev-meta">
              <div><span>Issued</span><b>Jun 6, 2026</b></div>
              <div><span>Due</span><b>{due.due}, 2026 · {due.label}</b></div>
            </div>
            <div className="rev-total">
              <span>Amount due</span><span className="mono">{money(Math.round(total))}</span>
            </div>
          </div>
          <div className="ci-actions">
            <button className="cta-ghost" onClick={() => setStep(1)}>Back</button>
            <button className="cta" onClick={create}><Icon name="send" size={17} /> Create & send</button>
          </div>
        </div>
      )}
    </Sheet>
  );
}

Object.assign(window, { Sheet, QuickAdd, CreateInvoice });
