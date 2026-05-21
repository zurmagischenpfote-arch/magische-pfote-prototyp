// ===== Klickbarer Prototyp — Magische Pfote =====

const PALETTES = {
  plum: {
    vars: {
      "--ink": "#1F1410", "--ink-soft": "#6B5A52", "--ink-mute": "#A89684",
      "--paper": "#FAF5EE", "--paper-warm": "#F3EAE0", "--paper-card": "#FFFFFF",
      "--plum": "#4D2235", "--plum-deep": "#2D1320", "--plum-soft": "#8B4D6A",
      "--rose": "#E8C4C0", "--rose-bg": "#F7E4DD", "--terracotta": "#C97B5C",
      "--sage": "#8FA68E", "--gold": "#C9A458", "--line": "#EAD9C5", "--line-soft": "#F1E5D3",
    },
    canvas: "#FAF5EE",
  },
  sage: {
    vars: {
      "--ink": "#1A2318", "--ink-soft": "#4E5D4A", "--ink-mute": "#8A957E",
      "--paper": "#F2F0E7", "--paper-warm": "#E8E5D8", "--paper-card": "#FAFAF5",
      "--plum": "#2F4538", "--plum-deep": "#1A2B20", "--plum-soft": "#5A7A62",
      "--rose": "#D4C9B0", "--rose-bg": "#EAE4D4", "--terracotta": "#A66A4C",
      "--sage": "#6B8F6B", "--gold": "#C19B6C", "--line": "#D6D2C4", "--line-soft": "#E4E0D4",
    },
    canvas: "#F2F0E7",
  },
  rose: {
    vars: {
      "--ink": "#2A1418", "--ink-soft": "#6B4A52", "--ink-mute": "#A68A90",
      "--paper": "#FBF4F2", "--paper-warm": "#F5EAE6", "--paper-card": "#FFFCFB",
      "--plum": "#7A3344", "--plum-deep": "#4A1C28", "--plum-soft": "#B06878",
      "--rose": "#E8C0C0", "--rose-bg": "#F7E0E0", "--terracotta": "#D88A8A",
      "--sage": "#A89684", "--gold": "#C9A080", "--line": "#E8D8D4", "--line-soft": "#F0E4E0",
    },
    canvas: "#FBF4F2",
  },
  midnight: {
    vars: {
      "--ink": "#E8E0D0", "--ink-soft": "#B0A898", "--ink-mute": "#7A7468",
      "--paper": "#1C2438", "--paper-warm": "#242E44", "--paper-card": "#2A3550",
      "--plum": "#E0A458", "--plum-deep": "#C88A3C", "--plum-soft": "#E8BC78",
      "--rose": "#3A4560", "--rose-bg": "#2E3A52", "--terracotta": "#E0A458",
      "--sage": "#5C8270", "--gold": "#E0A458", "--line": "#344058", "--line-soft": "#2E3A50",
    },
    canvas: "#1C2438",
  },
};

function applyPalette(id) {
  const p = PALETTES[id] || PALETTES.plum;
  const root = document.documentElement;
  Object.entries(p.vars).forEach(([k, v]) => root.style.setProperty(k, v));
  document.body.style.background = p.canvas;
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
      background: 'rgba(31,20,16,0.7)', color: '#fff',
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
