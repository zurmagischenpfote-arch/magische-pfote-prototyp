// ===== Onboarding — Erststart der App =====
//
// Acht Schritte:
//   1  Splash / Willkommen
//   2  Story  / Was die App kann (Feature-Karten)
//   3  Sprache wählen
//   4  Farbthema wählen
//   5  Account anlegen (Name, E-Mail, Passwort)
//   6  Adresse (für Routenplanung & Rechnungen)
//   7  Preismodell (Leistungen + Preise)
//   8  Fertig — los geht's

// ─── Gemeinsame Hülle ───────────────────────────────────────────
function OnbShell({ step, total = 7, onBack, onSkip, onNext, children, footer, scrollable = true }) {
  return (
    <div className="phone-screen onb-bg" data-no-tabbar="true" data-screen-label={`Onboarding ${String(step).padStart(2,'0')}`}>
      {/* Top bar: back + progress + skip */}
      <div style={{
        position: 'absolute', top: 52, left: 0, right: 0, zIndex: 5,
        padding: '12px 22px', display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <button className="icon-btn" onClick={typeof onBack === 'function' ? onBack : undefined} style={{ width: 34, height: 34, borderRadius: 17, opacity: onBack ? 1 : 0, pointerEvents: onBack ? 'auto' : 'none' }}>
          <Icon name="chevron" size={14} style={{ transform: 'scaleX(-1)' }} />
        </button>
        <div className="onb-dots" style={{ flex: 1, justifyContent: 'center' }}>
          {Array.from({ length: total }).map((_, i) => (
            <span key={i} data-active={i + 1 === step} />
          ))}
        </div>
        <button onClick={typeof onSkip === 'function' ? onSkip : undefined} style={{
          background: 'none', border: 'none', cursor: 'pointer',
          color: 'var(--ink-soft)', fontSize: 12, fontWeight: 600,
          letterSpacing: '0.04em', textTransform: 'uppercase',
          opacity: onSkip ? 1 : 0, padding: '6px 4px',
        }}>Überspringen</button>
      </div>

      {/* Body */}
      <div style={{
        position: 'absolute', top: 104, left: 0, right: 0, bottom: 110,
        overflow: scrollable ? 'auto' : 'hidden',
        scrollbarWidth: 'none',
      }}>
        {children}
      </div>

      {/* Footer / primary action */}
      {footer && (
        <div onClick={typeof onNext === 'function' ? onNext : undefined} style={{
          position: 'absolute', left: 0, right: 0, bottom: 0,
          padding: '14px 22px 28px',
          background: 'linear-gradient(180deg, rgba(250,245,238,0) 0%, rgba(250,245,238,0.85) 35%, var(--paper) 70%)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          cursor: 'pointer',
        }}>
          {footer}
        </div>
      )}
    </div>
  );
}

// ─── 01 · Splash / Willkommen ───────────────────────────────────
function ScreenOnbWelcome({ onNext }) {
  return (
    <div className="phone-screen onb-bg" data-no-tabbar="true" data-screen-label="Onboarding 01 Splash" style={{ overflow: 'hidden' }}>
      {/* Dekorative Pfötchen-Konstellation */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <div className="paw-float" style={{ top: '14%',  left: '12%', '--rot': '-18deg', '--delay': '0s'   }}><Icon name="paw" size={42} /></div>
        <div className="paw-float" style={{ top: '22%',  right: '14%','--rot': '24deg',  '--delay': '0.6s' }}><Icon name="paw" size={56} /></div>
        <div className="paw-float" style={{ top: '38%',  left: '6%',  '--rot': '10deg',  '--delay': '1.1s' }}><Icon name="paw" size={32} /></div>
        <div className="paw-float" style={{ bottom: '32%', right: '8%','--rot': '-8deg', '--delay': '0.3s' }}><Icon name="paw" size={48} /></div>
        <div className="paw-float" style={{ bottom: '20%', left: '18%','--rot': '14deg', '--delay': '0.9s' }}><Icon name="paw" size={38} /></div>
      </div>

      {/* Sanft blinkende Sterne */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <div className="star" style={{ top: '8%', left: '28%', '--dur': '2.8s', '--delay': '0s' }} />
        <div className="star star--soft" style={{ top: '16%', right: '22%', '--dur': '3.5s', '--delay': '1.2s' }} />
        <div className="star star--lg" style={{ top: '12%', left: '68%', '--dur': '4s', '--delay': '0.5s' }} />
        <div className="star" style={{ top: '30%', right: '30%', '--dur': '3.2s', '--delay': '2s' }} />
        <div className="star star--soft" style={{ top: '25%', left: '42%', '--dur': '2.5s', '--delay': '0.8s' }} />
        <div className="star" style={{ top: '45%', left: '82%', '--dur': '3.8s', '--delay': '1.5s' }} />
        <div className="star star--lg" style={{ top: '52%', left: '16%', '--dur': '3s', '--delay': '0.3s' }} />
        <div className="star star--soft" style={{ top: '60%', right: '18%', '--dur': '4.2s', '--delay': '2.4s' }} />
        <div className="star" style={{ top: '68%', left: '55%', '--dur': '2.6s', '--delay': '1.8s' }} />
        <div className="star star--lg star--soft" style={{ top: '75%', right: '35%', '--dur': '3.6s', '--delay': '0.6s' }} />
        <div className="star" style={{ top: '82%', left: '30%', '--dur': '3.3s', '--delay': '1s' }} />
        <div className="star star--soft" style={{ top: '5%', left: '50%', '--dur': '4.5s', '--delay': '2.2s' }} />
        <div className="star" style={{ top: '35%', left: '25%', '--dur': '3.1s', '--delay': '1.7s' }} />
        <div className="star star--lg" style={{ top: '88%', right: '25%', '--dur': '2.9s', '--delay': '0.9s' }} />
      </div>

      {/* Soft warm vignette */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 70% 50% at 50% 30%, rgba(255,255,255,0.5), transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{
        position: 'absolute', inset: 0, padding: '0 32px',
        display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
        textAlign: 'center',
      }}>
        {/* Animated paw monogram */}
        <div className="logo-pop" style={{
          width: 96, height: 96, borderRadius: 48,
          background: 'linear-gradient(165deg, #b84d94, var(--plum), var(--plum-deep))',
          color: '#FFF0F7',
          display: 'grid', placeItems: 'center',
          marginBottom: 28,
          boxShadow: '0 24px 48px rgba(26,16,37,0.32), inset 0 1px 0 rgba(255,255,255,0.18)',
          position: 'relative',
        }}>
          <Icon name="paw" size={48} color="currentColor" />
          <div className="sparkle-pulse" style={{
            position: 'absolute', top: -6, right: -2, color: 'var(--gold)',
          }}>
            <Icon name="sparkles" size={24} color="currentColor" />
          </div>
        </div>

        {/* Wordmark in handwritten script */}
        <div className="script-in" style={{
          fontFamily: 'var(--font-script)',
          fontSize: 64, fontWeight: 700,
          color: 'var(--plum)',
          letterSpacing: '-0.005em',
          lineHeight: 0.95,
          marginBottom: 4,
          transform: 'rotate(-1.5deg)',
        }}>
          Magische
        </div>
        <div className="script-in" style={{
          fontFamily: 'var(--font-script)',
          fontSize: 64, fontWeight: 700,
          color: 'var(--plum)',
          letterSpacing: '-0.005em',
          lineHeight: 0.95,
          marginBottom: 22,
          animationDelay: '0.25s',
          transform: 'rotate(-1.5deg)',
        }}>
          Pfote<span style={{ fontSize: 20, verticalAlign: 'super', fontFamily: 'var(--font-body)', fontWeight: 600 }}>™</span>
        </div>

        {/* Tagline */}
        <div className="fade-up" style={{
          fontFamily: 'var(--font-display)', fontStyle: 'italic',
          fontSize: 22, color: 'var(--ink-soft)',
          maxWidth: 280, lineHeight: 1.3,
          animationDelay: '0.6s',
        }}>
          Dein liebevoller Begleiter<br />für die tägliche Tierbetreuung.
        </div>
      </div>

      {/* Bottom action */}
      <div className="fade-up" style={{
        position: 'absolute', left: 0, right: 0, bottom: 0,
        padding: '24px 32px 38px',
        animationDelay: '0.9s',
      }}>
        <button className="btn btn--plum btn--block" onClick={onNext} style={{ height: 54, fontSize: 16, boxShadow: '0 12px 28px rgba(77,34,53,0.32)' }}>
          Beginnen <Icon name="arrow-right" size={16} color="currentColor" />
        </button>
        <div style={{ textAlign: 'center', marginTop: 14, fontSize: 13, color: 'var(--ink-soft)' }}>
          Schon dabei? <span style={{ color: 'var(--plum)', fontWeight: 600 }}>Anmelden</span>
        </div>
      </div>
    </div>
  );
}

// ─── 02 · Story / Features ──────────────────────────────────────
function ScreenOnbStory({ onNext, onSkip }) {
  const features = [
    { icon: 'calendar',  title: 'Termine im Griff',
      copy: 'Alle Gassi-Runden, Hausbesuche und Tierarzt-Termine auf einen Blick — mit Erinnerung für Medikamente.',
      tint: 'var(--paper-warm)', accent: 'var(--terracotta)' },
    { icon: 'route',     title: 'Clevere Tagesroute',
      copy: 'Stopps werden automatisch sortiert — du sparst Sprit und kommst entspannter durch den Tag.',
      tint: '#E5EBE3', accent: 'var(--sage)' },
    { icon: 'receipt',   title: 'Rechnung in 30 Sek.',
      copy: 'Kleinunternehmer-konform nach §19 UStG. PDF, fertig, abgehakt.',
      tint: 'var(--rose-bg)', accent: '#8C3F3E' },
    { icon: 'paw',       title: 'Jedes Tier wie zuhause',
      copy: 'Steckbrief, Schlüssel, Eigenheiten, Lieblingsorte — alles parat, wenn du klingelst.',
      tint: '#F6EAD0', accent: 'var(--gold)' },
  ];

  const [visibleCount, setVisibleCount] = React.useState(0);

  React.useEffect(() => {
    const timers = features.map((_, i) =>
      setTimeout(() => setVisibleCount(i + 1), 600 + i * 400)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <OnbShell
      step={1}
      onSkip={onSkip}
      onNext={onNext}
      footer={
        <button className="btn btn--plum btn--block" style={{ height: 52 }}>
          Weiter <Icon name="arrow-right" size={16} color="currentColor" />
        </button>
      }>
      <div style={{ padding: '0 28px 28px' }}>
        <div className="t-eyebrow fade-up" style={{ color: 'var(--terracotta)', marginBottom: 12 }}>Was die App kann</div>
        <div className="t-display fade-up" style={{ fontSize: 36, marginBottom: 10, animationDelay: '0.1s' }}>
          Dein Tag,<br />
          <em style={{ fontStyle: 'italic', color: 'var(--plum)' }}>liebevoll&nbsp;organisiert.</em>
        </div>
        <div className="t-small fade-up" style={{ marginBottom: 26, animationDelay: '0.25s' }}>
          Vier Bausteine, die dir den Rücken freihalten — damit mehr Zeit bleibt für das, was zählt.
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {features.map((f, i) => (
            <div key={i} className={i < visibleCount ? 'story-card-in' : ''} style={{
              background: 'var(--paper-card)', borderRadius: 22,
              padding: '18px 18px 18px 16px',
              boxShadow: 'var(--shadow-card)',
              border: '1px solid var(--line-soft)',
              display: 'flex', gap: 14, alignItems: 'flex-start',
              opacity: i < visibleCount ? 1 : 0,
              transform: i < visibleCount ? 'none' : 'translateX(60px) scale(0.92)',
              transition: 'none',
            }}>
              <div style={{
                width: 46, height: 46, borderRadius: 14,
                background: f.tint, color: f.accent,
                display: 'grid', placeItems: 'center', flexShrink: 0,
              }}>
                <Icon name={f.icon} size={22} color="currentColor" />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 3 }}>{f.title}</div>
                <div className="t-small">{f.copy}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{
          marginTop: 22, textAlign: 'center',
          fontFamily: 'var(--font-script)',
          fontSize: 22, color: 'var(--plum-soft)',
          transform: 'rotate(-1.5deg)',
          opacity: visibleCount >= features.length ? 1 : 0,
          transition: 'opacity 0.6s ease',
        }}>
          ... und vieles mehr ✺
        </div>
      </div>
    </OnbShell>
  );
}

// ─── 03 · Sprache ───────────────────────────────────────────────
function ScreenOnbLanguage({ onNext, onBack }) {
  const langs = [
    { code: 'de', flag: '🇩🇪', name: 'Deutsch',    sub: 'Deutschland' },
    { code: 'en', flag: '🇬🇧', name: 'English',    sub: 'United Kingdom' },
    { code: 'fr', flag: '🇫🇷', name: 'Français',   sub: 'France' },
    { code: 'nl', flag: '🇳🇱', name: 'Nederlands', sub: 'Nederland' },
    { code: 'it', flag: '🇮🇹', name: 'Italiano',   sub: 'Italia' },
    { code: 'es', flag: '🇪🇸', name: 'Español',    sub: 'España' },
    { code: 'pl', flag: '🇵🇱', name: 'Polski',     sub: 'Polska' },
  ];
  const selected = 'de';

  return (
    <OnbShell
      step={2}
      onBack={onBack}
      onNext={onNext}
      footer={
        <button className="btn btn--plum btn--block" style={{ height: 52 }}>
          Weiter <Icon name="arrow-right" size={16} color="currentColor" />
        </button>
      }>
      <div style={{ padding: '0 28px 28px' }}>
        <div className="t-eyebrow" style={{ color: 'var(--terracotta)', marginBottom: 10 }}>Schritt 1 von 6</div>
        <div className="t-display" style={{ fontSize: 36, marginBottom: 8 }}>
          Welche <em style={{ fontStyle: 'italic', color: 'var(--plum)' }}>Sprache</em><br /> sprichst du?
        </div>
        <div className="t-small" style={{ marginBottom: 24 }}>
          Du kannst sie jederzeit in den Einstellungen ändern.
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {langs.map(l => (
            <button key={l.code} className="onb-option" data-selected={l.code === selected}>
              <div style={{ fontSize: 28, lineHeight: 1, flexShrink: 0 }}>{l.flag}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 15, fontWeight: 600 }}>{l.name}</div>
                <div className="t-tiny" style={{ marginTop: 2 }}>{l.sub}</div>
              </div>
              {l.code === selected && (
                <div style={{
                  width: 22, height: 22, borderRadius: 11,
                  background: 'var(--plum)', color: '#FFF0F7',
                  display: 'grid', placeItems: 'center', flexShrink: 0,
                }}>
                  <Icon name="check" size={12} color="currentColor" strokeWidth={2.6} />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </OnbShell>
  );
}

// ─── 04 · Farbthema ─────────────────────────────────────────────
function ScreenOnbTheme({ onNext, onBack, theme, onChangeTheme }) {
  const themes = [
    { id: 'plum',     label: 'Warm Plum',     sub: 'Editorial, gemütlich',  swatches: ['#4D2235', '#FAF5EE', '#C97B5C', '#8FA68E'] },
    { id: 'sage',     label: 'Forest Sage',   sub: 'Erdig, ruhig',          swatches: ['#2F4538', '#F2F0E7', '#C19B6C', '#A66A4C'] },
    { id: 'rose',     label: 'Soft Rosé',     sub: 'Sanft, einladend',      swatches: ['#7A3344', '#FBF4F2', '#D88A8A', '#A89684'] },
    { id: 'midnight', label: 'Midnight Cream',sub: 'Modern, kontrastreich', swatches: ['#1C2438', '#F4EFE3', '#E0A458', '#5C8270'] },
  ];
  const selected = theme || 'plum';

  return (
    <OnbShell
      step={3}
      onBack={onBack}
      onNext={onNext}
      footer={
        <button className="btn btn--plum btn--block" style={{ height: 52 }}>
          Weiter <Icon name="arrow-right" size={16} color="currentColor" />
        </button>
      }>
      <div style={{ padding: '0 28px 28px' }}>
        <div className="t-eyebrow" style={{ color: 'var(--terracotta)', marginBottom: 10 }}>Schritt 2 von 6</div>
        <div className="t-display" style={{ fontSize: 36, marginBottom: 8 }}>
          Welche <em style={{ fontStyle: 'italic', color: 'var(--plum)' }}>Farbwelt</em><br />passt zu dir?
        </div>
        <div className="t-small" style={{ marginBottom: 24 }}>
          Vier Stimmungen — du kannst später wechseln, so oft du magst.
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {themes.map(t => (
            <button key={t.id} className="onb-option" data-selected={t.id === selected}
              onClick={() => onChangeTheme?.(t.id)}
              style={{ flexDirection: 'column', alignItems: 'stretch', padding: 0, overflow: 'hidden', minHeight: 188 }}>
              {/* Mini-Vorschau */}
              <div style={{
                height: 92, padding: '12px 12px', position: 'relative', overflow: 'hidden',
                background: `linear-gradient(165deg, ${t.swatches[0]} 0%, ${t.swatches[0]} 60%, ${t.swatches[2]}88 100%)`,
              }}>
                <div style={{
                  position: 'absolute', top: 10, left: 10,
                  color: t.swatches[1], opacity: 0.9,
                }}>
                  <Icon name="paw" size={14} color="currentColor" />
                </div>
                <div style={{
                  position: 'absolute', bottom: 8, left: 12,
                  fontFamily: 'var(--font-script)', fontSize: 18,
                  color: t.swatches[1], transform: 'rotate(-2deg)',
                }}>Diana</div>
                {/* Mini-Karten */}
                <div style={{
                  position: 'absolute', right: -4, bottom: -8,
                  width: 64, height: 50, borderRadius: 10,
                  background: t.swatches[1],
                  boxShadow: '0 4px 12px rgba(0,0,0,0.18)',
                  display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 3,
                }}>
                  <div style={{ width: 28, height: 4, borderRadius: 2, background: t.swatches[2] }} />
                  <div style={{ width: 36, height: 3, borderRadius: 2, background: t.swatches[3], opacity: 0.5 }} />
                  <div style={{ width: 22, height: 3, borderRadius: 2, background: t.swatches[3], opacity: 0.5 }} />
                </div>
              </div>
              <div style={{ padding: '12px 14px', textAlign: 'left' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>{t.label}</div>
                  {t.id === selected && (
                    <div style={{
                      width: 18, height: 18, borderRadius: 9,
                      background: 'var(--plum)', color: '#FFF0F7',
                      display: 'grid', placeItems: 'center',
                    }}>
                      <Icon name="check" size={10} color="currentColor" strokeWidth={2.8} />
                    </div>
                  )}
                </div>
                <div className="t-tiny">{t.sub}</div>
                {/* Swatches */}
                <div style={{ display: 'flex', gap: 4, marginTop: 8 }}>
                  {t.swatches.map((c, i) => (
                    <div key={i} style={{
                      width: 14, height: 14, borderRadius: 4,
                      background: c, border: '1px solid rgba(0,0,0,0.06)',
                    }} />
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </OnbShell>
  );
}

// ─── 05 · Account anlegen ───────────────────────────────────────
function ScreenOnbAccount({ onNext, onBack }) {
  return (
    <OnbShell
      step={4}
      onBack={onBack}
      onNext={onNext}
      footer={
        <button className="btn btn--plum btn--block" style={{ height: 52 }}>
          Konto anlegen <Icon name="arrow-right" size={16} color="currentColor" />
        </button>
      }>
      <div style={{ padding: '0 28px 28px' }}>
        <div className="t-eyebrow" style={{ color: 'var(--terracotta)', marginBottom: 10 }}>Schritt 3 von 6</div>
        <div className="t-display" style={{ fontSize: 36, marginBottom: 8 }}>
          Erzähl uns kurz<br />
          <em style={{ fontStyle: 'italic', color: 'var(--plum)' }}>von dir.</em>
        </div>
        <div className="t-small" style={{ marginBottom: 24 }}>
          Damit deine Rechnungen und Erinnerungen passen.
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="field">
            <label className="t-label">Vor- &amp; Nachname</label>
            <input className="field-input" placeholder="Diana Beckmann" defaultValue="Diana Beckmann" />
          </div>
          <div className="field">
            <label className="t-label">Geschäftsname <span style={{ color: 'var(--ink-mute)', textTransform: 'none', fontWeight: 400, letterSpacing: 0 }}>(optional)</span></label>
            <input className="field-input" placeholder="Zur Magischen Pfote™" defaultValue="Zur Magischen Pfote™" />
          </div>
          <div className="field">
            <label className="t-label">E-Mail</label>
            <div style={{ position: 'relative' }}>
              <input className="field-input" placeholder="diana@magische-pfote.de" defaultValue="diana@magische-pfote.de" style={{ paddingLeft: 42 }} />
              <Icon name="mail" size={16} color="var(--ink-mute)" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
            </div>
          </div>
          <div className="field">
            <label className="t-label">Passwort</label>
            <div style={{ position: 'relative' }}>
              <input type="password" className="field-input" placeholder="Mindestens 8 Zeichen" defaultValue="••••••••••" style={{ paddingLeft: 42 }} />
              <Icon name="lock" size={16} color="var(--ink-mute)" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
            </div>
          </div>

          <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginTop: 4, cursor: 'pointer' }}>
            <div style={{
              width: 20, height: 20, borderRadius: 6,
              background: 'var(--plum)', color: '#FFF0F7',
              display: 'grid', placeItems: 'center', flexShrink: 0, marginTop: 1,
            }}>
              <Icon name="check" size={12} color="currentColor" strokeWidth={2.6} />
            </div>
            <span className="t-small" style={{ lineHeight: 1.4 }}>
              Ich akzeptiere die <span style={{ color: 'var(--plum)', fontWeight: 600 }}>AGB</span> und die <span style={{ color: 'var(--plum)', fontWeight: 600 }}>Datenschutzerklärung</span>.
            </span>
          </label>
        </div>
      </div>
    </OnbShell>
  );
}

// ─── 06 · Adresse ───────────────────────────────────────────────
function ScreenOnbAddress({ onNext, onBack }) {
  return (
    <OnbShell
      step={5}
      onBack={onBack}
      onNext={onNext}
      footer={
        <button className="btn btn--plum btn--block" style={{ height: 52 }}>
          Weiter <Icon name="arrow-right" size={16} color="currentColor" />
        </button>
      }>
      <div style={{ padding: '0 28px 28px' }}>
        <div className="t-eyebrow" style={{ color: 'var(--terracotta)', marginBottom: 10 }}>Schritt 4 von 6</div>
        <div className="t-display" style={{ fontSize: 36, marginBottom: 8 }}>
          Wo ist <em style={{ fontStyle: 'italic', color: 'var(--plum)' }}>dein Start­punkt</em>?
        </div>
        <div className="t-small" style={{ marginBottom: 20 }}>
          Wir nutzen deine Adresse als Ausgangspunkt für die Tagesroute und für deine Rechnungen.
        </div>

        {/* Info card */}
        <div style={{
          background: 'var(--paper-warm)', border: '1px solid var(--line-soft)',
          borderRadius: 16, padding: '12px 14px',
          display: 'flex', gap: 10, alignItems: 'flex-start',
          marginBottom: 22,
        }}>
          <Icon name="shield" size={16} color="var(--plum)" style={{ flexShrink: 0, marginTop: 1 }} />
          <div className="t-small" style={{ color: 'var(--ink-soft)', lineHeight: 1.4 }}>
            Deine Adresse bleibt bei dir. Sie wird nur zur Routenberechnung und für deine eigenen Rechnungen verwendet.
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="field">
            <label className="t-label">Straße &amp; Hausnummer</label>
            <input className="field-input" placeholder="Venloer Str. 124" defaultValue="Venloer Str. 124" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 12 }}>
            <div className="field">
              <label className="t-label">PLZ</label>
              <input className="field-input" placeholder="50823" defaultValue="50823" />
            </div>
            <div className="field">
              <label className="t-label">Ort</label>
              <input className="field-input" placeholder="Köln" defaultValue="Köln" />
            </div>
          </div>
          <div className="field">
            <label className="t-label">Land</label>
            <button className="field-input" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', textAlign: 'left', cursor: 'pointer' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 20 }}>🇩🇪</span> Deutschland
              </span>
              <Icon name="chevron" size={14} color="var(--ink-mute)" style={{ transform: 'rotate(90deg)' }} />
            </button>
          </div>

          {/* USt.-ID optional */}
          <div className="field">
            <label className="t-label">Steuernummer <span style={{ color: 'var(--ink-mute)', textTransform: 'none', fontWeight: 400, letterSpacing: 0 }}>(für Rechnungen)</span></label>
            <input className="field-input" placeholder="z.B. 217/5432/0987" defaultValue="217/5432/0987" />
            <div className="t-tiny" style={{ marginTop: 2 }}>
              Kleinunternehmer nach §19 UStG — wird automatisch auf jeder Rechnung vermerkt.
            </div>
          </div>
        </div>
      </div>
    </OnbShell>
  );
}

// ─── 07 · Preismodell ───────────────────────────────────────────
function ScreenOnbPricing({ onNext, onBack }) {
  const services = [
    { id: 'gassi',      icon: 'walk',  label: 'Gassi gehen',  dur: 60, price: 24 },
    { id: 'haus',       icon: 'home',  label: 'Hausbesuch',   dur: 30, price: 18 },
    { id: 'kombi',      icon: 'paw',   label: 'Gassi + Haus', dur: 90, price: 36 },
    { id: 'tierarzt',   icon: 'pill',  label: 'Tierarzt-Fahrt',dur: 60, price: 30 },
    { id: 'uebernacht', icon: 'sun',   label: 'Übernachtung', dur: 720,price: 65 },
  ];
  const extras = [
    { id: 'we',     icon: 'sparkle', label: 'Wochenend-Zuschlag', sub: 'pro Termin',  price: 6,  active: true },
    { id: 'feier',  icon: 'cake',    label: 'Feiertag-Zuschlag',  sub: 'pro Termin',  price: 10, active: true },
    { id: 'key',    icon: 'key',     label: 'Schlüsselübergabe',  sub: 'einmalig',    price: 8,  active: true },
    { id: 'km',     icon: 'car',     label: 'Anfahrt > 8 km',     sub: 'pro km',      price: 0.55, active: false },
  ];
  const selected = 'haus';

  return (
    <OnbShell
      step={6}
      onBack={onBack}
      onNext={onNext}
      footer={
        <button className="btn btn--plum btn--block" style={{ height: 52 }}>
          Weiter <Icon name="arrow-right" size={16} color="currentColor" />
        </button>
      }>
      <div style={{ padding: '0 28px 28px' }}>
        <div className="t-eyebrow" style={{ color: 'var(--terracotta)', marginBottom: 10 }}>Schritt 5 von 6</div>
        <div className="t-display" style={{ fontSize: 36, marginBottom: 8 }}>
          Was sind <em style={{ fontStyle: 'italic', color: 'var(--plum)' }}>deine Preise</em>?
        </div>
        <div className="t-small" style={{ marginBottom: 22 }}>
          Wir legen deine Standard-Leistungen an. Tippe auf eine Zeile, um Preis oder Dauer zu ändern.
        </div>

        {/* Leistungen */}
        <div className="t-label" style={{ marginBottom: 10 }}>Leistungen</div>
        <div style={{
          background: 'var(--paper-card)', borderRadius: 20, overflow: 'hidden',
          border: '1px solid var(--line-soft)', boxShadow: 'var(--shadow-soft)',
          marginBottom: 22,
        }}>
          {services.map((s, i) => {
            const isSel = s.id === selected;
            return (
              <div key={s.id} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '14px 14px',
                borderBottom: i < services.length - 1 ? '1px solid var(--line-soft)' : 'none',
                background: isSel ? 'var(--paper-warm)' : 'transparent',
              }}>
                <div style={{
                  width: 38, height: 38, borderRadius: 12,
                  background: isSel ? 'var(--plum)' : 'var(--paper-warm)',
                  color: isSel ? '#FFF0F7' : 'var(--plum)',
                  display: 'grid', placeItems: 'center', flexShrink: 0,
                }}>
                  <Icon name={s.icon} size={18} color="currentColor" />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{s.label}</div>
                  <div className="t-tiny" style={{ marginTop: 2 }}>{s.dur >= 120 ? `${s.dur/60} Std.` : `${s.dur} Min.`}</div>
                </div>
                {/* Price chip with stepper feel */}
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 4,
                  background: isSel ? 'var(--plum)' : 'var(--paper-warm)',
                  color: isSel ? '#FFF0F7' : 'var(--ink)',
                  borderRadius: 999, padding: '4px 6px',
                  flexShrink: 0,
                }}>
                  <button style={{
                    width: 24, height: 24, borderRadius: 12, border: 'none',
                    background: isSel ? 'rgba(255,240,247,0.18)' : 'rgba(255,255,255,0.7)',
                    color: 'currentColor', cursor: 'pointer',
                    display: 'grid', placeItems: 'center',
                  }}>
                    <Icon name="minus" size={12} color="currentColor" strokeWidth={2.4} />
                  </button>
                  <div style={{
                    fontFamily: 'var(--font-display)', fontSize: 18,
                    minWidth: 48, textAlign: 'center', letterSpacing: '-0.01em',
                  }}>
                    €&thinsp;{s.price}
                  </div>
                  <button style={{
                    width: 24, height: 24, borderRadius: 12, border: 'none',
                    background: isSel ? 'rgba(255,240,247,0.18)' : 'rgba(255,255,255,0.7)',
                    color: 'currentColor', cursor: 'pointer',
                    display: 'grid', placeItems: 'center',
                  }}>
                    <Icon name="plus" size={12} color="currentColor" strokeWidth={2.4} />
                  </button>
                </div>
              </div>
            );
          })}
          {/* Add custom */}
          <button style={{
            display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px',
            background: 'transparent', border: 'none', width: '100%',
            cursor: 'pointer', borderTop: '1px dashed var(--line)',
            color: 'var(--plum)',
          }}>
            <div style={{
              width: 30, height: 30, borderRadius: 10,
              background: 'rgba(77,34,53,0.08)',
              display: 'grid', placeItems: 'center',
            }}>
              <Icon name="plus" size={14} color="currentColor" strokeWidth={2.4} />
            </div>
            <span style={{ fontSize: 13, fontWeight: 600 }}>Eigene Leistung hinzufügen</span>
          </button>
        </div>

        {/* Zuschläge */}
        <div className="t-label" style={{ marginBottom: 10 }}>Zuschläge &amp; Extras</div>
        <div style={{
          background: 'var(--paper-card)', borderRadius: 20, overflow: 'hidden',
          border: '1px solid var(--line-soft)', boxShadow: 'var(--shadow-soft)',
        }}>
          {extras.map((e, i) => (
            <div key={e.id} style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '13px 14px',
              borderBottom: i < extras.length - 1 ? '1px solid var(--line-soft)' : 'none',
              opacity: e.active ? 1 : 0.55,
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: 10,
                background: 'var(--rose-bg)', color: '#8C3F3E',
                display: 'grid', placeItems: 'center', flexShrink: 0,
              }}>
                <Icon name={e.icon} size={15} color="currentColor" />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{e.label}</div>
                <div className="t-tiny" style={{ marginTop: 1 }}>{e.sub}</div>
              </div>
              <div style={{
                fontFamily: 'var(--font-display)', fontSize: 16,
                color: 'var(--ink)', marginRight: 8,
              }}>
                €&thinsp;{e.price.toString().replace('.', ',')}
              </div>
              {/* Toggle */}
              <div style={{
                width: 36, height: 20, borderRadius: 10,
                background: e.active ? 'var(--plum)' : 'var(--line)',
                position: 'relative', flexShrink: 0,
                transition: 'background 0.15s',
              }}>
                <div style={{
                  position: 'absolute', top: 2,
                  left: e.active ? 18 : 2,
                  width: 16, height: 16, borderRadius: 8,
                  background: '#fff',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.15)',
                  transition: 'left 0.15s',
                }} />
              </div>
            </div>
          ))}
        </div>

        {/* Hint */}
        <div style={{
          marginTop: 18, textAlign: 'center',
          fontFamily: 'var(--font-script)',
          fontSize: 18, color: 'var(--plum-soft)',
          transform: 'rotate(-1deg)',
        }}>
          Du kannst alles später ändern.
        </div>
      </div>
    </OnbShell>
  );
}

// ─── 08 · Fertig ────────────────────────────────────────────────
function ScreenOnbDone({ onNext }) {
  return (
    <div className="phone-screen onb-bg" data-no-tabbar="true" data-screen-label="Onboarding 08 Fertig" style={{ overflow: 'hidden' }}>
      {/* Confetti / sparkle constellation */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <div className="paw-float" style={{ top: '12%', left: '14%', color: 'var(--gold)',     opacity: 0.5, '--rot': '14deg', '--delay': '0s' }}><Icon name="sparkles" size={22} /></div>
        <div className="paw-float" style={{ top: '18%', right: '12%', color: 'var(--terracotta)', opacity: 0.6, '--rot': '-12deg', '--delay': '0.4s' }}><Icon name="sparkles" size={28} /></div>
        <div className="paw-float" style={{ top: '38%', left: '10%', color: 'var(--plum-soft)', opacity: 0.5, '--rot': '8deg', '--delay': '0.8s' }}><Icon name="paw" size={26} /></div>
        <div className="paw-float" style={{ bottom: '32%', right: '10%', color: 'var(--sage)', opacity: 0.5, '--rot': '-22deg', '--delay': '0.2s' }}><Icon name="paw" size={32} /></div>
        <div className="paw-float" style={{ bottom: '24%', left: '20%', color: 'var(--gold)', opacity: 0.5, '--rot': '20deg', '--delay': '1s' }}><Icon name="sparkles" size={20} /></div>
      </div>

      {/* Top progress */}
      <div style={{
        position: 'absolute', top: 52, left: 0, right: 0, padding: '12px 22px',
      }}>
        <div className="onb-dots" style={{ justifyContent: 'center' }}>
          {Array.from({ length: 7 }).map((_, i) => (
            <span key={i} data-active={i === 6} />
          ))}
        </div>
      </div>

      <div style={{
        position: 'absolute', inset: 0, padding: '0 32px',
        display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
        textAlign: 'center',
      }}>
        <div className="fade-up" style={{
          width: 96, height: 96, borderRadius: 48,
          background: 'linear-gradient(165deg, #D88A6A 0%, var(--terracotta), #A85F44 100%)',
          color: '#FFF0F7',
          display: 'grid', placeItems: 'center',
          marginBottom: 26,
          boxShadow: '0 20px 40px rgba(201,123,92,0.42), inset 0 1px 0 rgba(255,255,255,0.25)',
        }}>
          <Icon name="check" size={48} color="currentColor" strokeWidth={2.4} />
        </div>

        <div className="fade-up" style={{
          fontFamily: 'var(--font-script)', fontSize: 56, lineHeight: 0.95,
          color: 'var(--plum)', transform: 'rotate(-1.5deg)',
          marginBottom: 14, animationDelay: '0.1s',
        }}>
          Bereit, Diana!
        </div>

        <div className="fade-up" style={{
          fontFamily: 'var(--font-display)', fontStyle: 'italic',
          fontSize: 20, color: 'var(--ink-soft)', maxWidth: 290, lineHeight: 1.35,
          animationDelay: '0.3s',
        }}>
          Heute warten <strong style={{ fontStyle: 'normal', color: 'var(--plum)' }}>3 Tiere</strong> aus deinem Demo-Datensatz auf dich. Du kannst sie jederzeit löschen.
        </div>

        {/* Summary chips */}
        <div className="fade-up" style={{
          display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center',
          marginTop: 26, maxWidth: 300, animationDelay: '0.5s',
        }}>
          {[
            { icon: 'globe', label: 'Deutsch' },
            { icon: 'palette', label: 'Warm Plum' },
            { icon: 'pin', label: 'Köln' },
            { icon: 'euro', label: '5 Leistungen' },
          ].map((c, i) => (
            <div key={i} style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              background: 'var(--paper-card)', border: '1px solid var(--line-soft)',
              borderRadius: 999, padding: '6px 12px 6px 10px',
              fontSize: 12, fontWeight: 600, color: 'var(--ink-soft)',
              boxShadow: 'var(--shadow-soft)',
            }}>
              <Icon name={c.icon} size={13} color="var(--plum)" />
              {c.label}
            </div>
          ))}
        </div>
      </div>

      <div className="fade-up" style={{
        position: 'absolute', left: 0, right: 0, bottom: 0,
        padding: '24px 32px 38px', animationDelay: '0.8s',
      }}>
        <button className="btn btn--plum btn--block" onClick={onNext} style={{
          height: 56, fontSize: 16,
          boxShadow: '0 12px 28px rgba(77,34,53,0.32)',
        }}>
          Magische Pfote<span style={{ fontSize: '0.65em', verticalAlign: 'super' }}>™</span> öffnen
          <Icon name="arrow-right" size={16} color="currentColor" />
        </button>
      </div>
    </div>
  );
}

Object.assign(window, {
  OnbShell,
  ScreenOnbWelcome,
  ScreenOnbStory,
  ScreenOnbLanguage,
  ScreenOnbTheme,
  ScreenOnbAccount,
  ScreenOnbAddress,
  ScreenOnbPricing,
  ScreenOnbDone,
});
