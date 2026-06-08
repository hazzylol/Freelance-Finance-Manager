// app.jsx — root: state, router, tweaks, mount
const { useState, useEffect } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#4ade80",
  "density": "regular"
}/*EDITMODE-END*/;

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [tab, setTab] = useState('home');
  const [quick, setQuick] = useState({ open: false, kind: 'income' });
  const [createOpen, setCreateOpen] = useState(false);

  const [invoices, setInvoices] = useState(SEED.invoices);
  const [activity, setActivity] = useState(SEED.activity);
  const [pnl, setPnl] = useState(SEED.pnl);

  // apply accent tweak to CSS (+ readable ink color on accent)
  useEffect(() => {
    const hex = t.accent.replace('#', '');
    const r = parseInt(hex.slice(0, 2), 16), g = parseInt(hex.slice(2, 4), 16), b = parseInt(hex.slice(4, 6), 16);
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    document.documentElement.style.setProperty('--accent', t.accent);
    document.documentElement.style.setProperty('--accent-ink', lum > 0.6 ? '#06120b' : '#ffffff');
  }, [t.accent]);

  const state = { ...SEED, invoices, activity, pnl };

  const addEntry = (e) => {
    setActivity(prev => [e, ...prev]);
    setPnl(prev => prev.map((p, i) => i === prev.length - 1
      ? { ...p, [e.type === 'income' ? 'income' : 'expense']: p[e.type === 'income' ? 'income' : 'expense'] + e.amount }
      : p));
  };
  const addInvoice = (inv) => setInvoices(prev => [inv, ...prev]);

  const openQuick = (kind) => setQuick({ open: true, kind });

  let screen;
  if (tab === 'home') screen = <Dashboard state={state} onQuickAdd={openQuick} onNav={setTab} />;
  else if (tab === 'invoices') screen = <Invoices state={state} onCreate={() => setCreateOpen(true)} />;
  else if (tab === 'clients') screen = <Clients state={state} />;
  else if (tab === 'reports') screen = <Reports state={state} />;
  else if (tab === 'tax') screen = <Tax state={state} />;

  return (
    <div className="stage">
      <Phone>
        <div className={'app-body density-' + t.density} key={tab}>
          {screen}
        </div>
        <BottomNav active={tab} onNav={setTab} />
        <QuickAdd open={quick.open} kind={quick.kind} onClose={() => setQuick(q => ({ ...q, open: false }))} onSave={addEntry} />
        <CreateInvoice open={createOpen} clients={state.clients} onClose={() => setCreateOpen(false)} onSave={addInvoice} />
      </Phone>

      <TweaksPanel>
        <TweakSection label="Brand" />
        <TweakColor label="Accent" value={t.accent}
          options={['#4ade80', '#5b8cff', '#ff8a73', '#c4b5fd', '#f5b544']}
          onChange={v => setTweak('accent', v)} />
        <TweakSection label="Layout" />
        <TweakRadio label="Density" value={t.density}
          options={['compact', 'regular', 'comfy']}
          onChange={v => setTweak('density', v)} />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
