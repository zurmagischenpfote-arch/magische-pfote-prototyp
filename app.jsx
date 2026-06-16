// ===== Klickbarer Prototyp — Magische Pfote =====

const PALETTES = {
  plum: {
    vars: {
      "--ink": "#1f1e24", "--ink-soft": "#6b5f6b", "--ink-mute": "#a098a0",
      "--paper": "#f7edf2", "--paper-warm": "#eadce3", "--paper-card": "#FFFFFF",
      "--plum": "#9b3a78", "--plum-deep": "#6b2656", "--plum-soft": "#b86a9c",
      "--rose": "#eac0d8", "--rose-bg": "#f5d4e6", "--terracotta": "#c06878",
      "--sage": "#6baa7e", "--gold": "#c9a458", "--line": "#dcd0d8", "--line-soft": "#ece2e9",
    },
    canvas: "#f7edf2",
  },
  sage: {
    vars: {
      "--ink": "#1a2420", "--ink-soft": "#4e5d52", "--ink-mute": "#8a9d8e",
      "--paper": "#eef5f0", "--paper-warm": "#dfe9e2", "--paper-card": "#FAFCFA",
      "--plum": "#2f6048", "--plum-deep": "#1a3a28", "--plum-soft": "#5a9a6e",
      "--rose": "#c4dcc8", "--rose-bg": "#d8ead8", "--terracotta": "#8a6a4c",
      "--sage": "#4a9060", "--gold": "#b8a060", "--line": "#c8d8cc", "--line-soft": "#dceade",
    },
    canvas: "#eef5f0",
  },
  rose: {
    vars: {
      "--ink": "#2a1820", "--ink-soft": "#6b4a58", "--ink-mute": "#a68a96",
      "--paper": "#faf0f4", "--paper-warm": "#f2e0e8", "--paper-card": "#FFFCFD",
      "--plum": "#a03454", "--plum-deep": "#6a1c34", "--plum-soft": "#c06878",
      "--rose": "#f0c0cc", "--rose-bg": "#f8dce4", "--terracotta": "#d88a8a",
      "--sage": "#a09688", "--gold": "#c9a080", "--line": "#e8d0d8", "--line-soft": "#f0e0e6",
    },
    canvas: "#faf0f4",
  },
  midnight: {
    vars: {
      "--ink": "#f0e4f0", "--ink-soft": "#b0a4b8", "--ink-mute": "#7a6e88",
      "--paper": "#1a1025", "--paper-warm": "#261934", "--paper-card": "#2d1c3a",
      "--plum": "#c76aaa", "--plum-deep": "#9b3a78", "--plum-soft": "#d48cbe",
      "--rose": "rgba(155,58,120,0.35)", "--rose-bg": "rgba(155,58,120,0.20)", "--terracotta": "#d88c9a",
      "--sage": "#6baa7e", "--gold": "#d4b06a", "--line": "rgba(255,255,255,0.10)", "--line-soft": "rgba(255,255,255,0.06)",
    },
    canvas: "#1a1025",
  },
};

function applyPalette(id) {
  const p = PALETTES[id] || PALETTES.plum;
  const root = document.documentElement;
  Object.entries(p.vars).forEach(([k, v]) => root.style.setProperty(k, v));
  document.body.style.backgroundColor = p.canvas;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', p.canvas);
}

function PrototypApp() {
  const [screen, setScreen] = React.useState('onboarding');
  const [onbStep, setOnbStep] = React.useState(0);
  const [overlay, setOverlay] = React.useState(null);
  const [history, setHistory] = React.useState([]);
  const [theme, setTheme] = React.useState('plum');
  const [routeDay, setRouteDay] = React.useState(2);

  const changeTheme = (id) => { setTheme(id); applyPalette(id); };
  React.useEffect(() => { applyPalette(theme); }, []);

  const navigate = (target) => {
    setHistory(h => [...h, screen]);
    setOverlay(null);
    setScreen(target);
  };

  const goBack = () => {
    if (overlay) { setOverlay(null); return; }
    if (history.length > 0) {
      const prev = history[history.length - 1];
      setHistory(h => h.slice(0, -1));
      setScreen(prev);
    }
  };

  const openOverlay = (name) => {
    setOverlay(name);
  };

  const onTabChange = (tab) => {
    setOverlay(null);
    setHistory(h => [...h, screen]);
    setScreen(tab);
  };

  const onbScreens = [
    'welcome', 'story', 'language', 'theme', 'account', 'address', 'pricing', 'done'
  ];

  const nextOnb = () => {
    if (onbStep < onbScreens.length - 1) {
      setOnbStep(onbStep + 1);
    } else {
      navigate('heute');
    }
  };

  const prevOnb = () => {
    if (onbStep > 0) setOnbStep(onbStep - 1);
  };

  if (screen === 'onboarding') {
    return (
      <OnboardingNavigator
        step={onbStep}
        onNext={nextOnb}
        onBack={prevOnb}
        onSkipToApp={() => navigate('heute')}
        theme={theme}
        onChangeTheme={changeTheme}
      />
    );
  }

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      {overlay === 'termin-neu' && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 100 }}
          onClick={(e) => { if (e.target === e.currentTarget) setOverlay(null); }}>
          <ScreenTerminNeuNav onClose={() => setOverlay(null)} />
        </div>
      )}
      {overlay === 'kunde-neu' && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 100 }}
          onClick={(e) => { if (e.target === e.currentTarget) setOverlay(null); }}>
          <ScreenKundeNeuNav onClose={() => setOverlay(null)} />
        </div>
      )}

      {screen === 'heute' && <ScreenHeuteNav onSettings={() => navigate('einstellungen')} onAddTerpin={() => openOverlay('termin-neu')} />}
      {screen === 'kalender' && <ScreenKalenderNav onAdd={() => openOverlay('termin-neu')} onSettings={() => navigate('einstellungen')} onViewRoute={(day) => { setRouteDay(day); navigate('route'); }} />}
      {screen === 'kunden' && <ScreenKundenNav onAdd={() => openOverlay('kunde-neu')} onSelectPet={() => navigate('tierprofil')} onSettings={() => navigate('einstellungen')} />}
      {screen === 'tierprofil' && <ScreenTierprofilNav onBack={goBack} />}
      {screen === 'route' && <ScreenRoute initialDay={routeDay} onSettings={() => navigate('einstellungen')} />}
      {screen === 'rechnung' && <ScreenRechnungNav onBack={goBack} />}
      {screen === 'steuer' && <ScreenSteuer />}
      {screen === 'einstellungen' && <ScreenEinstellungenNav onBack={goBack} theme={theme} onChangeTheme={changeTheme} onTabChange={onTabChange} />}

      {!overlay && screen !== 'tierprofil' && screen !== 'einstellungen' && (
        <Tabbar active={screen} onChange={onTabChange} />
      )}
    </div>
  );
}

// === Onboarding Navigator ===
function OnboardingNavigator({ step, onNext, onBack, onSkipToApp, theme, onChangeTheme }) {
  const screens = [
    () => <ScreenOnbWelcome onNext={onNext} />,
    () => <ScreenOnbStory onNext={onNext} onSkip={onSkipToApp} />,
    () => <ScreenOnbLanguage onNext={onNext} onBack={onBack} />,
    () => <ScreenOnbTheme onNext={onNext} onBack={onBack} theme={theme} onChangeTheme={onChangeTheme} />,
    () => <ScreenOnbAccount onNext={onNext} onBack={onBack} />,
    () => <ScreenOnbAddress onNext={onNext} onBack={onBack} />,
    () => <ScreenOnbPricing onNext={onNext} onBack={onBack} />,
    () => <ScreenOnbDone onNext={onNext} />,
  ];

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}
      onClick={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const w = rect.width;
        if (e.target.closest('button, a, [role="button"]')) return;
        if (x > w * 0.65) onNext();
        else if (x < w * 0.35 && step > 0) onBack();
      }}>
      {screens[step]()}
      <NavHint step={step} total={screens.length} onSkip={onSkipToApp} />
    </div>
  );
}

function NavHint({ step, total, onSkip }) {
  return (
    <div style={{
      position: 'absolute', top: 0, left: 0, right: 0,
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '6px 12px',
      background: 'rgba(26,16,37,0.7)', color: '#fff',
      fontSize: 11, fontWeight: 600, zIndex: 200,
      backdropFilter: 'blur(8px)',
    }}>
      <span>{step > 0 ? '< Links tippen = Zurueck' : ''}</span>
      <span>{step + 1}/{total}</span>
      <span style={{ cursor: 'pointer' }} onClick={onSkip}>
        {step < total - 1 ? 'Rechts tippen = Weiter >' : 'Zur App >'}
      </span>
    </div>
  );
}

// === Screen wrappers that intercept clicks for navigation ===

function ScreenHeuteNav({ onSettings, onAddTerpin }) {
  return (
    <div style={{ width: '100%', height: '100%' }} onClick={(e) => {
      const t = e.target.closest('button, .icon-btn');
      if (t) {
        if (t.dataset.action === 'settings') { e.stopPropagation(); onSettings(); return; }
        if (t.querySelector('[class*="icon-btn--ink"]') || (t.textContent || '').includes('+')) {
          e.stopPropagation();
          onAddTerpin();
        }
      }
    }}>
      <ScreenHeute />
    </div>
  );
}

function ScreenKalenderNav({ onAdd, onSettings, onViewRoute }) {
  return (
    <div style={{ width: '100%', height: '100%' }} onClick={(e) => {
      const t = e.target.closest('button, .icon-btn');
      if (!t) return;
      if (t.dataset.action === 'settings') { e.stopPropagation(); onSettings?.(); return; }
      if (t.dataset.action === 'view-route') { e.stopPropagation(); onViewRoute?.(2); return; }
      if (t.dataset.dayIdx !== undefined) { e.stopPropagation(); onViewRoute?.(parseInt(t.dataset.dayIdx)); return; }
      if (t.classList.contains('icon-btn--ink')) { e.stopPropagation(); onAdd(); }
    }}>
      <ScreenKalender />
    </div>
  );
}

function ScreenKundenNav({ onAdd, onSelectPet, onSettings }) {
  return (
    <div style={{ width: '100%', height: '100%' }} onClick={(e) => {
      const t = e.target.closest('button, .icon-btn');
      if (t) {
        if (t.dataset.action === 'settings') { e.stopPropagation(); onSettings?.(); return; }
        if (t.classList.contains('icon-btn--ink')) { e.stopPropagation(); onAdd(); return; }
      }
      const row = e.target.closest('[style*="cursor: pointer"]');
      if (row && row.querySelector('.pet-av')) { e.stopPropagation(); onSelectPet(); }
    }}>
      <ScreenKundenListe />
    </div>
  );
}

function ScreenTierprofilNav({ onBack }) {
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <ScreenTierprofil />
      <BackButton onClick={onBack} />
    </div>
  );
}

function ScreenRechnungNav({ onBack }) {
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <ScreenRechnung />
    </div>
  );
}

function ScreenEinstellungenNav({ onBack, theme, onChangeTheme, onTabChange }) {
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <ScreenEinstellungen theme={theme} onChangeTheme={onChangeTheme} onBack={onBack} onTabChange={onTabChange} />
    </div>
  );
}

function ScreenTerminNeuNav({ onClose }) {
  return (
    <div style={{ width: '100%', height: '100%' }} onClick={(e) => {
      const close = e.target.closest('.icon-btn');
      if (close && close.querySelector('svg')) {
        const path = close.querySelector('path');
        if (path && path.getAttribute('d') && path.getAttribute('d').includes('18 6')) {
          e.stopPropagation();
          onClose();
        }
      }
    }}>
      <ScreenTerminNeu />
    </div>
  );
}

function ScreenKundeNeuNav({ onClose }) {
  return (
    <div style={{ width: '100%', height: '100%' }} onClick={(e) => {
      const close = e.target.closest('.icon-btn');
      if (close) { e.stopPropagation(); onClose(); }
    }}>
      <ScreenKundeNeu />
    </div>
  );
}

function BackButton({ onClick }) {
  return (
    <button onClick={onClick} style={{
      position: 'absolute', top: 58, left: 12, zIndex: 50,
      width: 36, height: 36, borderRadius: 18,
      background: 'rgba(255,255,255,0.85)', border: '1px solid rgba(0,0,0,0.08)',
      backdropFilter: 'blur(12px)', cursor: 'pointer',
      display: 'grid', placeItems: 'center',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    }}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1F1410" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 6l-6 6 6 6" />
      </svg>
    </button>
  );
}

applyPalette();
ReactDOM.createRoot(document.getElementById('root')).render(<PrototypApp />);
