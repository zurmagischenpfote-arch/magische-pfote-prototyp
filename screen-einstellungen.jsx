// ===== Screen: Einstellungen =====
//
// Zentrale App-Konfiguration: Profil, Adresse, Sprache, Theme,
// Preismodell, Mitteilungen, Sicherheit, Konto.

function ScreenEinstellungen({ theme, onChangeTheme, onBack, onTabChange }) {
  const D = window.MP_DATA;

  const themes = [
    { id: 'plum',     swatch: ['#4D2235', '#FAF5EE', '#C97B5C'] },
    { id: 'sage',     swatch: ['#2F4538', '#F2F0E7', '#C19B6C'] },
    { id: 'rose',     swatch: ['#7A3344', '#FBF4F2', '#D88A8A'] },
    { id: 'midnight', swatch: ['#1C2438', '#F4EFE3', '#E0A458'] },
  ];

  const groups = [
    {
      label: 'Konto',
      items: [
        { icon: 'user',     label: 'Profil',          detail: D.user.name },
        { icon: 'building', label: 'Geschäftsdaten',  detail: D.user.business },
        { icon: 'pin',      label: 'Adresse',         detail: 'Venloer Str. 124, Köln' },
        { icon: 'mail',     label: 'E-Mail',          detail: 'diana@magische-pfote.de' },
      ],
    },
    {
      label: 'Mitteilungen',
      items: [
        { icon: 'bell',     label: 'Push-Mitteilungen',  toggle: true },
        { icon: 'clock',    label: 'Tagesüberblick 07:00', toggle: true },
        { icon: 'pill',     label: 'Medikamenten-Erinnerung', toggle: true },
        { icon: 'cake',     label: 'Geburtstage',         toggle: false },
      ],
    },
    {
      label: 'Datenschutz & Sicherheit',
      items: [
        { icon: 'lock',     label: 'Passwort ändern' },
        { icon: 'shield',   label: 'Face-ID beim Öffnen', toggle: true },
        { icon: 'doc',      label: 'Datenexport',         detail: 'JSON / CSV' },
      ],
    },
    {
      label: 'Rechtliches',
      items: [
        { icon: 'doc',      label: 'AGB' },
        { icon: 'shield',   label: 'Datenschutzerklärung' },
        { icon: 'note',     label: 'Impressum' },
      ],
    },
  ];

  return (
    <div className="phone-screen paper-texture" data-screen-label="07 Einstellungen">
      <div className="phone-scroll">
        {/* Top bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 22px 0' }}>
          <button className="icon-btn" onClick={onBack}>
            <Icon name="chevron" size={14} style={{ transform: 'scaleX(-1)' }} />
          </button>
          <div className="t-label" style={{ fontSize: 11 }}>Einstellungen</div>
          <div style={{ width: 38 }} />
        </div>

        {/* Header / profile card */}
        <div style={{ padding: '14px 22px 24px' }}>
          <div className="t-display" style={{ fontSize: 32, lineHeight: 1.05, marginBottom: 4 }}>
            <em style={{ fontStyle: 'italic', color: 'var(--plum)' }}>Hallo</em>, {D.user.name}.
          </div>
          <div className="t-small" style={{ color: 'var(--ink-mute)' }}>
            Verwalte dein Konto, dein Preismodell und das Erscheinungsbild.
          </div>
        </div>

        {/* Profile hero */}
        <div style={{ padding: '0 22px 22px' }}>
          <div style={{
            background: 'linear-gradient(165deg, #5C2D43, var(--plum) 50%, var(--plum-deep))',
            borderRadius: 24, padding: '20px 20px',
            color: '#F6E8D8', position: 'relative', overflow: 'hidden',
            boxShadow: '0 20px 40px rgba(45,19,32,0.18), inset 0 1px 0 rgba(255,255,255,0.10)',
          }}>
            <div style={{ position: 'absolute', right: -28, bottom: -36, opacity: 0.10 }}>
              <Icon name="paw" size={160} color="#F6E8D8" />
            </div>
            <span className="star star--lg" style={{ left: '14%', top: 12, '--dur': '3.3s', '--delay': '0.6s' }} />
            <span className="star" style={{ right: 40, top: 18, '--dur': '2.6s', '--delay': '1.3s', background: 'rgba(246,232,216,0.55)', boxShadow: 'none' }} />
            <span className="star star--soft" style={{ left: '52%', bottom: 14, '--dur': '4.2s', '--delay': '0.2s' }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, position: 'relative' }}>
              <div style={{
                width: 56, height: 56, borderRadius: 28,
                background: 'linear-gradient(135deg, var(--terracotta), #8B4D33)',
                color: '#FFF6E8',
                display: 'grid', placeItems: 'center',
                fontFamily: 'var(--font-script)', fontSize: 28, fontWeight: 700,
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.20)',
              }}>D</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 16, fontWeight: 600 }}>{D.user.name} Beckmann</div>
                <div style={{ fontSize: 12, opacity: 0.7, marginTop: 2 }}>{D.user.business} · {D.user.location}</div>
              </div>
              <button style={{
                background: 'rgba(246,232,216,0.16)', border: 'none',
                color: '#F6E8D8', borderRadius: 999,
                padding: '6px 12px', fontSize: 12, fontWeight: 600,
                cursor: 'pointer',
                backdropFilter: 'blur(8px)',
              }}>Bearbeiten</button>
            </div>
            <div style={{
              display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8,
              marginTop: 18,
            }}>
              {[
                { num: 6,     label: 'Kunden' },
                { num: 13,    label: 'Tiere' },
                { num: '12 Mo.', label: 'dabei' },
              ].map((s, i) => (
                <div key={i} style={{
                  background: 'rgba(246,232,216,0.10)', borderRadius: 12,
                  padding: '8px 10px', backdropFilter: 'blur(6px)',
                }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, letterSpacing: '-0.01em', lineHeight: 1 }}>
                    {s.num}
                  </div>
                  <div style={{ fontSize: 10, opacity: 0.7, letterSpacing: '0.04em', textTransform: 'uppercase', fontWeight: 600, marginTop: 4 }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Erscheinungsbild */}
        <SettingsSection title="Erscheinungsbild">
          <div style={{ padding: '12px 14px 6px' }}>
            <div className="t-tiny" style={{ marginBottom: 10 }}>Farbthema</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
              {themes.map((t) => {
                const active = t.id === (theme || 'plum');
                return (
                <button key={t.id} onClick={() => onChangeTheme?.(t.id)} style={{
                  border: 'none', cursor: 'pointer', padding: 4, borderRadius: 14,
                  background: active ? 'var(--paper-warm)' : 'transparent',
                  boxShadow: active ? 'inset 0 0 0 2px var(--plum)' : 'inset 0 0 0 1px var(--line-soft)',
                }}>
                  <div style={{
                    height: 56, borderRadius: 10, position: 'relative', overflow: 'hidden',
                    background: `linear-gradient(165deg, ${t.swatch[0]} 0%, ${t.swatch[0]} 55%, ${t.swatch[2]}cc 100%)`,
                  }}>
                    <div style={{
                      position: 'absolute', bottom: 4, left: 4,
                      fontFamily: 'var(--font-script)', fontSize: 11,
                      color: t.swatch[1], transform: 'rotate(-2deg)',
                    }}>Aa</div>
                    {active && (
                      <div style={{
                        position: 'absolute', top: 4, right: 4,
                        width: 16, height: 16, borderRadius: 8,
                        background: '#fff', color: t.swatch[0],
                        display: 'grid', placeItems: 'center',
                      }}>
                        <Icon name="check" size={10} color="currentColor" strokeWidth={3} />
                      </div>
                    )}
                  </div>
                </button>
                );
              })}
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--line-soft)', marginTop: 8 }}>
            <SettingsRow icon="globe" label="Sprache" detail="Deutsch" />
            <SettingsRow icon="sun"   label="Erscheinungsbild" detail="Hell · Auto" isLast />
          </div>
        </SettingsSection>

        {/* Preismodell */}
        <SettingsSection title="Mein Preismodell">
          <div style={{ padding: '14px 16px 8px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, marginBottom: 12 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>5 Standard-Leistungen</div>
                <div className="t-tiny" style={{ marginTop: 2 }}>+ 3 aktive Zuschläge</div>
              </div>
              <button style={{
                background: 'var(--paper-warm)', border: '1px solid var(--line-soft)',
                color: 'var(--plum)', borderRadius: 999, padding: '6px 12px',
                fontSize: 12, fontWeight: 600, cursor: 'pointer',
              }}>
                Bearbeiten
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 8 }}>
              {D.termArten.slice(0, 4).map((s, i) => (
                <div key={s.id} style={{
                  display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px',
                  background: 'var(--paper-warm)', borderRadius: 12,
                }}>
                  <div style={{
                    width: 26, height: 26, borderRadius: 8,
                    background: 'var(--paper-card)', color: 'var(--plum)',
                    display: 'grid', placeItems: 'center', flexShrink: 0,
                  }}>
                    <Icon name={s.icon} size={13} color="currentColor" />
                  </div>
                  <div style={{ flex: 1, fontSize: 13, fontWeight: 500 }}>{s.label}</div>
                  <div className="t-tiny" style={{ marginRight: 6 }}>{s.duration >= 120 ? `${s.duration/60} Std.` : `${s.duration} Min.`}</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, color: 'var(--ink)' }}>
                    €&thinsp;{s.price}
                  </div>
                </div>
              ))}
              <div style={{
                textAlign: 'center', padding: '6px 0',
                fontSize: 12, color: 'var(--ink-mute)', fontWeight: 500,
              }}>
                + 1 weitere · Wochenende +€&thinsp;6 · Feiertag +€&thinsp;10 · Schlüssel +€&thinsp;8
              </div>
            </div>
          </div>
        </SettingsSection>

        {/* Other groups */}
        {groups.map(g => (
          <SettingsSection key={g.label} title={g.label}>
            {g.items.map((it, i) => (
              <SettingsRow key={i} {...it} isLast={i === g.items.length - 1} />
            ))}
          </SettingsSection>
        ))}

        {/* Logout */}
        <div style={{ padding: '4px 22px 18px' }}>
          <button style={{
            background: 'var(--paper-card)', border: '1px solid var(--line-soft)',
            color: '#A85F44', borderRadius: 18, padding: '14px',
            width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            fontSize: 14, fontWeight: 600, cursor: 'pointer',
            boxShadow: 'var(--shadow-soft)',
          }}>
            <Icon name="logout" size={16} color="currentColor" />
            Abmelden
          </button>
        </div>

        {/* Version footer */}
        <div style={{ textAlign: 'center', padding: '4px 22px 18px' }}>
          <div style={{
            fontFamily: 'var(--font-script)',
            fontSize: 20, color: 'var(--plum-soft)',
            transform: 'rotate(-1deg)', display: 'inline-block',
            marginBottom: 4,
          }}>
            Mit Liebe gemacht ♡
          </div>
          <div className="t-tiny" style={{ color: 'var(--ink-mute)' }}>
            Magische Pfote<span style={{ fontSize: '0.7em', verticalAlign: 'super' }}>™</span> · v 1.0.0 (Mai 2026)
          </div>
        </div>
      </div>
      {onTabChange && <Tabbar active="heute" onChange={onTabChange} />}
    </div>
  );
}

function SettingsSection({ title, children }) {
  return (
    <div style={{ padding: '0 22px 22px' }}>
      <div className="t-label" style={{ marginBottom: 10, paddingLeft: 4 }}>{title}</div>
      <div style={{
        background: 'var(--paper-card)', borderRadius: 20,
        boxShadow: 'var(--shadow-card)',
        border: '1px solid var(--line-soft)',
        overflow: 'hidden',
      }}>
        {children}
      </div>
    </div>
  );
}

function SettingsRow({ icon, label, detail, toggle, isLast }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12, padding: '13px 14px',
      borderBottom: isLast ? 'none' : '1px solid var(--line-soft)',
      cursor: 'pointer',
    }}>
      <div className="settings-row__icon">
        <Icon name={icon} size={16} color="currentColor" />
      </div>
      <div style={{ flex: 1, fontSize: 14, fontWeight: 500 }}>{label}</div>
      {detail !== undefined && (
        <div className="t-small" style={{ color: 'var(--ink-mute)', maxWidth: 140, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {detail}
        </div>
      )}
      {typeof toggle === 'boolean' ? (
        <div style={{
          width: 36, height: 20, borderRadius: 10,
          background: toggle ? 'var(--plum)' : 'var(--line)',
          position: 'relative', flexShrink: 0,
        }}>
          <div style={{
            position: 'absolute', top: 2,
            left: toggle ? 18 : 2,
            width: 16, height: 16, borderRadius: 8,
            background: '#fff', boxShadow: '0 1px 2px rgba(0,0,0,0.15)',
          }} />
        </div>
      ) : (
        <Icon name="chevron" size={14} color="var(--ink-mute)" />
      )}
    </div>
  );
}

Object.assign(window, { ScreenEinstellungen, SettingsSection, SettingsRow });
