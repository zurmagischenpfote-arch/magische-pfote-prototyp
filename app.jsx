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
};

function applyPalette() {
  const p = PALETTES.plum;
  const root = document.documentElement;
  Object.entries(p.vars).forEach(([k, v]) => root.style.setProperty(k, v));
}

function PrototypApp() {
  const [screen, setScreen] = React.useState('onboarding');
  const [onbStep, setOnbStep] = React.useState(0);
  const [overlay, setOverlay] = React.useState(null);
  const [history, setHistory] = React.useState([]);

  React.useEffect(() => { applyPalette(); }, []);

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
      {screen === 'kalender' && <ScreenKalenderNav onAdd={() => openOverlay('termin-neu')} />}
      {screen === 'kunden' && <ScreenKundenNav onAdd={() => openOverlay('kunde-neu')} onSelectPet={() => navigate('tierprofil')} />}
      {screen === 'tierprofil' && <ScreenTierprofilNav onBack={goBack} />}
      {screen === 'route' && <ScreenRoute />}
      {screen === 'rechnung' && <ScreenRechnungNav onBack={goBack} />}
      {screen === 'steuer' && <ScreenSteuer />}
      {screen === 'einstellungen' && <ScreenEinstellungenNav onBack={goBack} />}

      {!overlay && screen !== 'tierprofil' && screen !== 'einstellungen' && (
        <Tabbar active={screen} onChange={onTabChange} />
      )}
    </div>
  );
}

// === Onboarding Navigator ===
function OnboardingNavigator({ step, onNext, onBack, onSkipToApp }) {
  const screens = [
    () => <ScreenOnbWelcome onNext={onNext} />,
    () => <ScreenOnbStory onNext={onNext} />,
    () => <ScreenOnbLanguage onNext={onNext} />,
    () => <ScreenOnbTheme onNext={onNext} />,
    () => <ScreenOnbAccount onNext={onNext} />,
    () => <ScreenOnbAddress onNext={onNext} />,
    () => <ScreenOnbPricing onNext={onNext} />,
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
        const text = t.textContent || '';
        if (t.querySelector('[class*="icon-btn--ink"]') || text.includes('+')) {
          e.stopPropagation();
          onAddTerpin();
        }
      }
    }}>
      <ScreenHeute />
    </div>
  );
}

function ScreenKalenderNav({ onAdd }) {
  return (
    <div style={{ width: '100%', height: '100%' }} onClick={(e) => {
      const t = e.target.closest('.icon-btn--ink');
      if (t) { e.stopPropagation(); onAdd(); }
    }}>
      <ScreenKalender />
    </div>
  );
}

function ScreenKundenNav({ onAdd, onSelectPet }) {
  return (
    <div style={{ width: '100%', height: '100%' }} onClick={(e) => {
      const t = e.target.closest('.icon-btn--ink, .icon-btn');
      if (t && t.classList.contains('icon-btn--ink')) { e.stopPropagation(); onAdd(); return; }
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

function ScreenEinstellungenNav({ onBack }) {
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <ScreenEinstellungen />
      <BackButton onClick={onBack} />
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
