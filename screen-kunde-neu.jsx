// ===== Overlay: Neuer Kunde (Bottom Sheet) =====

function ScreenKundeNeu() {
  const palette = [
    ['#C97B5C', '#4D2235'],
    ['#8FA68E', '#3D5A41'],
    ['#C9A458', '#7A5E1F'],
    ['#B8869B', '#5C3344'],
    ['#7B8FA6', '#2E4258'],
    ['#9F7B9C', '#4E2F4A'],
  ];
  const selectedPalette = palette[0];

  return (
    <div className="phone-screen" data-screen-label="09 Neuer Kunde" style={{ background: 'var(--paper)' }}>
      <UnderlyingBackdrop>
        <ScreenKundenListe />
      </UnderlyingBackdrop>

      <Sheet title="Neuer Kunde">
        {/* Anrede + Name */}
        <SheetField label="Name & Anrede">
          <div style={{ display: 'grid', gridTemplateColumns: '110px 1fr', gap: 8 }}>
            <div style={{
              background: 'var(--paper-card)', border: '1px solid var(--line-soft)',
              borderRadius: 16, padding: '12px 14px',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              cursor: 'pointer',
            }}>
              <span style={{ fontSize: 14, fontWeight: 500 }}>Familie</span>
              <Icon name="chevron" size={14} color="var(--ink-mute)" />
            </div>
            <div style={{
              background: 'var(--paper-card)', border: '1px solid var(--line-soft)',
              borderRadius: 16, padding: '12px 14px',
              fontSize: 14, fontWeight: 600,
            }}>
              Lindemann
            </div>
          </div>
        </SheetField>

        {/* Adresse */}
        <SheetField label="Adresse">
          <div style={{
            background: 'var(--paper-card)', border: '1px solid var(--line-soft)',
            borderRadius: 16, overflow: 'hidden',
          }}>
            <div style={{ padding: '12px 14px', fontSize: 14, borderBottom: '1px solid var(--line-soft)' }}>
              Venloer Str. 247
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '90px 1fr', borderBottom: '1px solid var(--line-soft)' }}>
              <div style={{ padding: '12px 14px', fontSize: 14, borderRight: '1px solid var(--line-soft)' }}>
                50823
              </div>
              <div style={{ padding: '12px 14px', fontSize: 14 }}>
                Köln
              </div>
            </div>
            <div style={{ padding: '12px 14px', fontSize: 14, color: 'var(--ink-soft)', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Icon name="pin" size={13} color="var(--terracotta)" />
              Stadtteil — <span style={{ color: 'var(--ink)' }}>Ehrenfeld</span>
            </div>
          </div>
        </SheetField>

        {/* Kontakt */}
        <SheetField label="Kontakt">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <div style={{
              background: 'var(--paper-card)', border: '1px solid var(--line-soft)',
              borderRadius: 16, padding: '12px 14px',
            }}>
              <div className="t-tiny" style={{ marginBottom: 2 }}>Telefon</div>
              <div style={{ fontSize: 14, fontWeight: 500 }}>0221 / 998 23</div>
            </div>
            <div style={{
              background: 'var(--paper-card)', border: '1px solid var(--line-soft)',
              borderRadius: 16, padding: '12px 14px',
            }}>
              <div className="t-tiny" style={{ marginBottom: 2 }}>E-Mail</div>
              <div style={{ fontSize: 13, fontWeight: 500 }} className="clip">l.lindemann@…</div>
            </div>
          </div>
        </SheetField>

        {/* Schlüssel */}
        <SheetField label="Schlüssel-Verwahrung">
          <div style={{
            background: 'var(--paper-card)', border: '1px solid var(--line-soft)',
            borderRadius: 16, overflow: 'hidden',
          }}>
            <div style={{
              padding: '12px 14px',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              borderBottom: '1px solid var(--line-soft)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Icon name="key" size={16} color="var(--gold)" />
                <span style={{ fontSize: 14, fontWeight: 500 }}>Schlüssel hinterlegt</span>
              </div>
              {/* iOS-style toggle (on) */}
              <div style={{
                width: 44, height: 26, borderRadius: 13,
                background: 'var(--sage)', position: 'relative',
                boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.1)',
              }}>
                <div style={{
                  position: 'absolute', top: 2, left: 20,
                  width: 22, height: 22, borderRadius: 11,
                  background: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                }} />
              </div>
            </div>
            <div style={{
              padding: '12px 14px',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <div className="t-tiny">Schrank · Fach</div>
              <div style={{ display: 'flex', gap: 6 }}>
                <Chip variant="gold" style={{ height: 24, fontSize: 11 }}>Schrank B</Chip>
                <Chip variant="gold" style={{ height: 24, fontSize: 11 }}>#12</Chip>
              </div>
            </div>
          </div>
        </SheetField>

        {/* Tiere */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 10 }}>
            <div className="t-label" style={{ fontSize: 11 }}>Tiere · 1</div>
            <button style={{
              background: 'transparent', border: 'none', color: 'var(--plum)',
              fontSize: 12, fontWeight: 600, cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 4,
            }}>
              <Icon name="plus" size={13} /> Tier hinzufügen
            </button>
          </div>

          {/* Pet card */}
          <div style={{
            background: 'var(--paper-card)', border: '1px solid var(--line-soft)',
            borderRadius: 18, padding: '14px 14px 16px',
            boxShadow: 'var(--shadow-soft)',
          }}>
            {/* Avatar + name */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <div style={{
                width: 56, height: 56, borderRadius: 28,
                background: `linear-gradient(135deg, ${selectedPalette[0]}, ${selectedPalette[1]})`,
                display: 'grid', placeItems: 'center', color: '#fff',
                fontFamily: 'var(--font-display)', fontSize: 28, fontStyle: 'italic',
                flexShrink: 0, position: 'relative',
              }}>
                R
                <div style={{
                  position: 'absolute', right: -2, bottom: -2,
                  width: 22, height: 22, borderRadius: 11,
                  background: 'var(--ink)', color: 'var(--paper)',
                  display: 'grid', placeItems: 'center',
                  border: '2px solid var(--paper-card)',
                }}>
                  <Icon name="plus" size={10} color="currentColor" strokeWidth={2.4} />
                </div>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 18, fontFamily: 'var(--font-display)', letterSpacing: '-0.01em' }}>
                  Rufus
                </div>
                <div className="t-tiny" style={{ marginTop: 2 }}>Hund · Golden Retriever · 4 J.</div>
              </div>
            </div>

            {/* Color picker */}
            <div style={{ marginBottom: 14 }}>
              <div className="t-tiny" style={{ marginBottom: 6 }}>Farbe</div>
              <div style={{ display: 'flex', gap: 8 }}>
                {palette.map((p, i) => (
                  <button key={i} style={{
                    width: 28, height: 28, borderRadius: 14,
                    background: `linear-gradient(135deg, ${p[0]}, ${p[1]})`,
                    border: i === 0 ? '2px solid var(--ink)' : '2px solid transparent',
                    cursor: 'pointer', padding: 0,
                    boxShadow: 'var(--shadow-soft)',
                    transform: i === 0 ? 'scale(1.1)' : 'none',
                  }} />
                ))}
              </div>
            </div>

            {/* Species chips */}
            <div style={{ marginBottom: 14 }}>
              <div className="t-tiny" style={{ marginBottom: 6 }}>Art</div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {[
                  { label: 'Hund',     icon: 'paw',  active: true },
                  { label: 'Katze',    icon: 'cat',  active: false },
                  { label: 'Kaninchen',icon: null,   active: false },
                  { label: 'Vogel',    icon: null,   active: false },
                  { label: 'Andere',   icon: null,   active: false },
                ].map((s, i) => (
                  <button key={i} style={{
                    background: s.active ? 'var(--plum)' : 'var(--paper-warm)',
                    color: s.active ? '#F6E8D8' : 'var(--ink-soft)',
                    border: s.active ? 'none' : '1px solid var(--line-soft)',
                    padding: '6px 12px', borderRadius: 999,
                    fontSize: 12, fontWeight: 500, cursor: 'pointer',
                    display: 'flex', alignItems: 'center', gap: 4,
                  }}>
                    {s.icon && <Icon name={s.icon} size={11} color="currentColor" />}
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Birthday + Breed */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 14 }}>
              <FieldBlock label="Rasse" value="Golden Retriever" icon="paw" />
              <FieldBlock label="Geburtstag" value="14.03.2022" icon="cake" />
            </div>

            {/* Notes */}
            <div>
              <div className="t-tiny" style={{ marginBottom: 6 }}>Notiz für den Besuch</div>
              <div style={{
                background: 'var(--paper-warm)',
                borderRadius: 12, padding: '10px 12px',
                fontSize: 13, color: 'var(--ink-soft)', fontStyle: 'italic',
                minHeight: 44,
              }}>
                Liebt Bällchen-Werfen im Stadtgarten.
                Nicht ohne Leine — jagt manchmal Tauben.
              </div>
              <button style={{
                marginTop: 8, background: 'transparent', border: 'none',
                color: 'var(--plum)', fontSize: 12, fontWeight: 600,
                cursor: 'pointer', padding: 0,
                display: 'flex', alignItems: 'center', gap: 4,
              }}>
                <Icon name="plus" size={12} /> Medikament hinzufügen
              </button>
            </div>
          </div>
        </div>

        {/* Customer note */}
        <SheetField label="Hinweise zum Kunden">
          <div style={{
            background: 'var(--paper-card)', border: '1px solid var(--line-soft)',
            borderRadius: 16, padding: '12px 14px',
            fontSize: 14, color: 'var(--ink-soft)', fontStyle: 'italic',
            minHeight: 56,
          }}>
            Klingel funktioniert nicht — bitte anrufen vorm Kommen.
          </div>
        </SheetField>
      </Sheet>

      <SheetFooter
        primaryLabel="Kunde anlegen"
        primaryIcon="check"
        secondaryLabel="Foto"
      />
    </div>
  );
}

function FieldBlock({ label, value, icon }) {
  return (
    <div style={{
      background: 'var(--paper-warm)',
      border: '1px solid var(--line-soft)',
      borderRadius: 12, padding: '10px 12px',
    }}>
      <div className="t-tiny" style={{ marginBottom: 3, display: 'flex', alignItems: 'center', gap: 4 }}>
        {icon && <Icon name={icon} size={10} color="var(--ink-mute)" />}
        {label}
      </div>
      <div style={{ fontSize: 13, fontWeight: 500 }}>{value}</div>
    </div>
  );
}

Object.assign(window, { ScreenKundeNeu, FieldBlock });
