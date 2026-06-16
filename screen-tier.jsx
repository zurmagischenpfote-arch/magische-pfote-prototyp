// ===== Screen: Tierprofil (Detail) =====

function ScreenTierprofil() {
  const D = window.MP_DATA;
  // Show Mimi (Frau Berger) as it has medication and richer info
  const customer = D.customers.find(c => c.id === 'c2');
  const pet = customer.pets[0]; // Mimi

  return (
    <div className="phone-screen" data-screen-label="04 Tierprofil">
      <div className="phone-scroll">
        {/* Top bar */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '14px 18px 12px',
        }}>
          <button className="icon-btn">
            <Icon name="chevron" size={16} color="currentColor" strokeWidth={2} style={{ transform: 'rotate(180deg)' }} />
          </button>
          <div className="t-tiny" style={{ letterSpacing: '0.12em', color: 'var(--ink-mute)' }}>
            TIERPROFIL
          </div>
          <button className="icon-btn">
            <Icon name="menu" size={18} />
          </button>
        </div>

        {/* Hero — pet photo area + name */}
        <div style={{ padding: '0 22px 0' }}>
          <div style={{
            position: 'relative',
            background: `linear-gradient(160deg, ${pet.color1}, ${pet.color2})`,
            borderRadius: 32,
            height: 260,
            overflow: 'hidden',
            color: '#fff',
          }}>
            {/* Soft highlight */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'radial-gradient(circle at 30% 25%, rgba(255,255,255,0.30), transparent 55%)',
            }} />
            {/* Subtle paws */}
            <Icon name="paw" size={130} color="rgba(255,255,255,0.10)" />
            <div style={{ position: 'absolute', right: -20, bottom: -30 }}>
              <Icon name="paw" size={180} color="rgba(255,255,255,0.12)" />
            </div>

            {/* Initial as photo placeholder — large, subtle, shifted right */}
            <div style={{
              position: 'absolute', inset: 0,
              display: 'grid', placeItems: 'center',
              fontFamily: 'var(--font-display)',
              fontSize: 220, lineHeight: 1, letterSpacing: '-0.04em',
              fontStyle: 'italic',
              color: 'rgba(255,255,255,0.32)',
              paddingLeft: '40%',
              paddingTop: '5%',
              userSelect: 'none',
            }}>
              {pet.initial}
            </div>

            <div style={{ position: 'absolute', left: 22, top: 22, fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.85, fontWeight: 600 }}>
              {pet.species} · {pet.breed}
            </div>

            <div style={{ position: 'absolute', left: 22, bottom: 22, right: 22 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 56, lineHeight: 0.95, letterSpacing: '-0.02em' }}>
                {pet.name}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 6, opacity: 0.88, fontSize: 13 }}>
                <span>{pet.age}</span>
                <span style={{ width: 3, height: 3, background: 'currentColor', borderRadius: 2, opacity: 0.6 }} />
                <span>🎂 {pet.birthday}</span>
                <span style={{ width: 3, height: 3, background: 'currentColor', borderRadius: 2, opacity: 0.6 }} />
                <span>{customer.name}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ padding: '18px 22px 12px', display: 'flex', gap: 24, borderBottom: '1px solid var(--line-soft)', overflowX: 'auto' }}>
          <ProfileTab label="Steckbrief" active />
          <ProfileTab label="Medikamente" badge="2x" />
          <ProfileTab label="Notizen" />
          <ProfileTab label="Termine" badge="14" />
          <ProfileTab label="Schlüssel" />
        </div>

        {/* Quick info row */}
        <div style={{ padding: '18px 22px 16px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <InfoTile icon="pin" label="Adresse" value="Berrenrather Str. 184" sub="50937 Köln-Sülz" />
          <InfoTile icon="key" label="Schlüssel" value="Schrank A · #07" sub="Seit März 2024" color="var(--gold)" />
        </div>

        {/* Medication */}
        <div style={{ padding: '0 22px 16px' }}>
          <div className="section-head" style={{ marginBottom: 10 }}>
            <div className="t-display" style={{ fontSize: 22 }}>Medikamente</div>
            <a className="t-tiny" style={{ color: 'var(--plum)' }}>Bearbeiten ›</a>
          </div>
          <Card padding={0}>
            {pet.meds.map((m, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '16px' }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 14,
                  background: '#FFF0F7', color: 'var(--plum)',
                  display: 'grid', placeItems: 'center'
                }}>
                  <Icon name="pill" size={22} color="currentColor" />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 15 }}>{m.name}</div>
                  <div className="t-small" style={{ marginTop: 2 }}>{m.dose} · {m.time}</div>
                </div>
                <Chip variant="sage">aktiv</Chip>
              </div>
            ))}
          </Card>
        </div>

        {/* Visit notes */}
        <div style={{ padding: '0 22px 16px' }}>
          <div className="section-head" style={{ marginBottom: 10 }}>
            <div className="t-display" style={{ fontSize: 22 }}>Notizen für den Besuch</div>
          </div>
          <Card>
            <div style={{
              padding: '0 0 12px', borderBottom: '1px solid var(--line-soft)',
              display: 'flex', gap: 12, alignItems: 'flex-start'
            }}>
              <div style={{ fontSize: 22 }}>✺</div>
              <div style={{ flex: 1 }}>
                <div className="t-body" style={{ color: 'var(--ink)' }}>
                  {pet.notes}
                </div>
              </div>
            </div>
            <div style={{ paddingTop: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div className="t-tiny">Zuletzt aktualisiert: 12. Mai</div>
              <button style={{
                background: 'transparent', border: '1px solid var(--line)',
                padding: '6px 12px', borderRadius: 999, fontSize: 12, fontWeight: 500,
                color: 'var(--ink-soft)', cursor: 'pointer'
              }}>
                Notiz hinzufügen
              </button>
            </div>
          </Card>
        </div>

        {/* Recent visits */}
        <div style={{ padding: '0 22px 16px' }}>
          <div className="section-head" style={{ marginBottom: 10 }}>
            <div className="t-display" style={{ fontSize: 22 }}>Letzte Besuche</div>
            <span className="t-tiny">14 in Mai</span>
          </div>
          <Card padding={0}>
            {[
              { date: '20. Mai · Di', type: 'Hausbesuch 30 Min.', note: 'Tablette gegeben, alles gut.' },
              { date: '19. Mai · Mo', type: 'Hausbesuch 30 Min.', note: 'Nassfutter aufgefüllt.' },
              { date: '18. Mai · So', type: 'Hausbesuch 45 Min.', note: 'Lange gekuschelt.' },
            ].map((v, i, arr) => (
              <div key={i} style={{
                padding: '14px 16px',
                borderBottom: i < arr.length - 1 ? '1px solid var(--line-soft)' : 'none',
                display: 'flex', gap: 14, alignItems: 'flex-start'
              }}>
                <div style={{ width: 8, height: 8, borderRadius: 4, background: pet.color2, marginTop: 8 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{v.date}</div>
                    <div className="t-tiny">{v.type}</div>
                  </div>
                  <div className="t-small" style={{ marginTop: 4, fontStyle: 'italic', color: 'var(--ink-soft)' }}>
                    "{v.note}"
                  </div>
                </div>
              </div>
            ))}
          </Card>
        </div>

        {/* Action */}
        <div style={{ padding: '8px 22px 0' }}>
          <button className="btn btn--plum btn--block">
            <Icon name="walk" size={18} color="currentColor" />
            Neuen Besuch starten
          </button>
        </div>
      </div>
      <Tabbar active="kunden" />
    </div>
  );
}

function ProfileTab({ label, active, badge }) {
  return (
    <button style={{
      background: 'none', border: 'none', cursor: 'pointer',
      padding: '4px 0 12px',
      borderBottom: active ? '2px solid var(--plum)' : '2px solid transparent',
      color: active ? 'var(--ink)' : 'var(--ink-mute)',
      fontSize: 13, fontWeight: active ? 600 : 500,
      letterSpacing: '0.01em',
      whiteSpace: 'nowrap',
      display: 'flex', alignItems: 'center', gap: 6,
      marginTop: -2,
    }}>
      {label}
      {badge && (
        <span style={{
          background: active ? 'var(--plum)' : 'var(--paper-warm)',
          color: active ? '#FFF0F7' : 'var(--ink-mute)',
          fontSize: 9, fontWeight: 700,
          padding: '2px 6px', borderRadius: 999,
          letterSpacing: '0.04em',
        }}>{badge}</span>
      )}
    </button>
  );
}

function InfoTile({ icon, label, value, sub, color = 'var(--plum)' }) {
  return (
    <Card padding={14} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{
          width: 26, height: 26, borderRadius: 8,
          background: 'var(--paper-warm)', color, display: 'grid', placeItems: 'center'
        }}>
          <Icon name={icon} size={14} color="currentColor" />
        </div>
        <div className="t-tiny" style={{ color: 'var(--ink-soft)', fontWeight: 600 }}>{label}</div>
      </div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, color: 'var(--ink)', letterSpacing: '-0.01em', lineHeight: 1.15 }}>
        {value}
      </div>
      <div className="t-tiny" style={{ color: 'var(--ink-mute)' }}>{sub}</div>
    </Card>
  );
}

Object.assign(window, { ScreenTierprofil, ProfileTab, InfoTile });
