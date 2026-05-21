// ===== Screen: Kundenliste =====

function ScreenKundenListe() {
  const D = window.MP_DATA;

  // Group customers by first letter
  const grouped = {};
  D.customers.forEach(c => {
    const letter = c.name.replace(/^(Familie|Frau|Herr)\s+/, '').charAt(0).toUpperCase();
    if (!grouped[letter]) grouped[letter] = [];
    grouped[letter].push(c);
  });
  const letters = Object.keys(grouped).sort();

  return (
    <div className="phone-screen paper-texture" data-screen-label="03 Kundenliste">
      <div className="phone-scroll">
        {/* Top bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 22px 4px' }}>
          <div className="t-tiny" style={{ color: 'var(--ink-mute)', letterSpacing: '0.12em' }}>
            {D.customers.length} KUNDEN · 9 TIERE
          </div>
          <button className="icon-btn icon-btn--ink">
            <Icon name="plus" size={18} color="currentColor" />
          </button>
        </div>

        <div style={{ padding: '0 22px 18px' }}>
          <div className="t-display" style={{ fontSize: 36, lineHeight: 1.05, color: 'var(--ink)' }}>
            Kunden &<br />
            <em style={{ color: 'var(--plum)', fontStyle: 'italic' }}>ihre Lieblinge</em>
          </div>
        </div>

        {/* Search */}
        <div style={{ padding: '0 22px 14px' }}>
          <div style={{
            background: 'var(--paper-card)', border: '1px solid var(--line-soft)',
            borderRadius: 999, padding: '12px 16px',
            display: 'flex', alignItems: 'center', gap: 10,
            boxShadow: 'var(--shadow-soft)'
          }}>
            <Icon name="search" size={16} color="var(--ink-mute)" />
            <input type="text" placeholder="Suche nach Kunde, Tier oder Stadtteil"
              style={{
                border: 'none', outline: 'none', background: 'transparent',
                flex: 1, fontSize: 14, color: 'var(--ink)'
              }}
              defaultValue=""
            />
          </div>
        </div>

        {/* Filter chips */}
        <div style={{ padding: '0 22px 16px', display: 'flex', gap: 8, overflowX: 'auto' }}>
          <Chip variant="solid">Alle · {D.customers.length}</Chip>
          <Chip>Hunde · 3</Chip>
          <Chip>Katzen · 4</Chip>
          <Chip>Kleintiere · 2</Chip>
          <Chip variant="gold">Mit Schlüssel · 5</Chip>
        </div>

        {/* Customer list */}
        {letters.map(letter => (
          <div key={letter}>
            <div style={{ padding: '0 22px' }}>
              <div className="alpha">{letter}</div>
            </div>
            {grouped[letter].map((c) => (
              <div key={c.id} style={{
                padding: '14px 22px',
                display: 'flex', alignItems: 'center', gap: 14,
                borderBottom: '1px solid var(--line-soft)',
                cursor: 'pointer',
              }}>
                {/* Pet stack */}
                <PetStack pets={c.pets} />

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ fontWeight: 600, fontSize: 15, whiteSpace: 'nowrap' }}>{c.name}</div>
                    {c.keys && (
                      <Icon name="key" size={13} color="var(--gold)" />
                    )}
                  </div>
                  <div className="t-small clip" style={{ marginTop: 2 }}>
                    {c.pets.map(p => p.name).join(' · ')}
                  </div>
                  <div className="t-tiny clip" style={{ marginTop: 4, color: 'var(--ink-mute)' }}>
                    {c.area} · {c.lastVisit}
                  </div>
                </div>
                <Icon name="chevron" size={16} color="var(--ink-mute)" />
              </div>
            ))}
          </div>
        ))}

        <div style={{ height: 20 }} />
      </div>
      <Tabbar active="kunden" />
    </div>
  );
}

function PetStack({ pets }) {
  const visible = pets.slice(0, 3);
  return (
    <div style={{ display: 'flex', position: 'relative', height: 48, width: 48 + (visible.length - 1) * 18 }}>
      {visible.map((p, i) => (
        <div key={p.id} style={{
          position: 'absolute', left: i * 18, top: 0,
          border: '2.5px solid var(--paper)',
          borderRadius: 50,
          zIndex: visible.length - i,
        }}>
          <PetAvatar pet={p} size={44} />
        </div>
      ))}
    </div>
  );
}

Object.assign(window, { ScreenKundenListe, PetStack });
