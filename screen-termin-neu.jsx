// ===== Overlay: Neuer Termin (Bottom Sheet) =====

function ScreenTerminNeu() {
  const D = window.MP_DATA;
  // Pre-selected: Frau Berger / Mimi as example
  const customer = D.customers.find(c => c.id === 'c2');

  return (
    <div className="phone-screen" data-screen-label="08 Neuer Termin" style={{ background: 'var(--paper)' }}>
      {/* Underlying calendar screen, scaled + blurred + darkened */}
      <UnderlyingBackdrop>
        <ScreenKalender />
      </UnderlyingBackdrop>

      {/* Sheet */}
      <Sheet title="Neuer Termin">
        {/* Customer + Pet picker */}
        <SheetField label="Kunde">
          <div style={{
            display: 'flex', alignItems: 'center', gap: 12,
            background: 'var(--paper-card)', border: '1px solid var(--line-soft)',
            borderRadius: 16, padding: '10px 14px 10px 10px',
            cursor: 'pointer',
          }}>
            <PetAvatar pet={customer.pets[0]} size={36} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{customer.name}</div>
              <div className="t-tiny" style={{ marginTop: 1 }}>{customer.area} · {customer.pets.length} Tiere</div>
            </div>
            <Icon name="chevron" size={16} color="var(--ink-mute)" />
          </div>
        </SheetField>

        <SheetField label="Tiere">
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {customer.pets.map((p, i) => (
              <button key={p.id} style={{
                display: 'flex', alignItems: 'center', gap: 8,
                background: i === 0 ? 'var(--plum)' : 'var(--paper-card)',
                color: i === 0 ? '#FFF0F7' : 'var(--ink)',
                border: i === 0 ? 'none' : '1px solid var(--line-soft)',
                padding: '6px 12px 6px 6px', borderRadius: 999,
                fontSize: 13, fontWeight: 500, cursor: 'pointer',
              }}>
                <PetAvatar pet={p} size={26} />
                {p.name}
                {i === 0 && <Icon name="check" size={14} color="currentColor" strokeWidth={2.4} />}
              </button>
            ))}
            <button style={{
              background: 'transparent', border: '1px dashed var(--line)',
              padding: '6px 12px', borderRadius: 999, fontSize: 13,
              color: 'var(--ink-soft)', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 6,
            }}>
              <Icon name="plus" size={14} /> weitere
            </button>
          </div>
        </SheetField>

        {/* Date row */}
        <SheetField label="Datum & Uhrzeit">
          <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr', gap: 8 }}>
            <TimeBox big="Do, 22.05." sub="Morgen" />
            <TimeBox big="14:00" sub="Start" highlight />
            <TimeBox big="14:30" sub="Ende" />
          </div>
          {/* Time chip suggestions */}
          <div style={{ display: 'flex', gap: 6, marginTop: 10, overflowX: 'auto' }}>
            {['09:00', '11:30', '14:00', '16:00', '18:00'].map((t, i) => (
              <button key={t} style={{
                border: i === 2 ? 'none' : '1px solid var(--line-soft)',
                background: i === 2 ? 'var(--ink)' : 'transparent',
                color: i === 2 ? 'var(--paper)' : 'var(--ink-soft)',
                padding: '6px 12px', borderRadius: 999,
                fontSize: 12, fontWeight: 500, cursor: 'pointer',
                whiteSpace: 'nowrap',
              }}>{t}</button>
            ))}
          </div>
        </SheetField>

        {/* Termin-Art */}
        <SheetField label="Art">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {D.termArten.slice(0, 4).map((art, i) => (
              <button key={art.id} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                background: i === 1 ? 'var(--plum)' : 'var(--paper-card)',
                color: i === 1 ? '#FFF0F7' : 'var(--ink)',
                border: i === 1 ? 'none' : '1px solid var(--line-soft)',
                padding: '12px 12px', borderRadius: 16,
                cursor: 'pointer', textAlign: 'left',
                boxShadow: i === 1 ? 'none' : 'var(--shadow-soft)',
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 10,
                  background: i === 1 ? 'rgba(255,240,247,0.18)' : 'var(--paper-warm)',
                  color: i === 1 ? '#FFF0F7' : 'var(--plum)',
                  display: 'grid', placeItems: 'center', flexShrink: 0,
                }}>
                  <Icon name={art.icon} size={16} color="currentColor" />
                </div>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{art.label}</div>
                  <div style={{ fontSize: 11, opacity: 0.7, marginTop: 1 }}>
                    {art.duration} Min · € {art.price}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </SheetField>

        {/* Notiz */}
        <SheetField label="Notiz">
          <div style={{
            background: 'var(--paper-card)', border: '1px solid var(--line-soft)',
            borderRadius: 16, padding: '12px 14px',
            fontSize: 14, color: 'var(--ink-soft)', fontStyle: 'italic',
            minHeight: 56,
          }}>
            Mimi: Felimazole vorm Spielen — sonst Magen.
          </div>
        </SheetField>

        {/* Wiederholung */}
        <SheetField label="Wiederholung">
          <button style={{
            display: 'flex', alignItems: 'center', gap: 10,
            background: 'var(--paper-card)', border: '1px solid var(--line-soft)',
            borderRadius: 16, padding: '12px 14px', width: '100%',
            cursor: 'pointer',
          }}>
            <Icon name="repeat" size={16} color="var(--plum)" />
            <div style={{ flex: 1, textAlign: 'left' }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>Wöchentlich · Mi & Fr</div>
              <div className="t-tiny" style={{ marginTop: 1 }}>Bis 31. Juli 2026</div>
            </div>
            <Icon name="chevron" size={16} color="var(--ink-mute)" />
          </button>
        </SheetField>

        {/* Summary bar */}
        <div style={{
          margin: '6px 0 8px',
          background: 'var(--paper-warm)', borderRadius: 16,
          padding: '12px 14px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          border: '1px solid var(--line-soft)',
        }}>
          <div>
            <div className="t-tiny">Voraussichtlich</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, letterSpacing: '-0.01em', marginTop: 2 }}>
              € 18 · 30 Min.
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div className="t-tiny">Recurring × 8</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--plum)', marginTop: 2 }}>
              ≈ € 144 / Monat
            </div>
          </div>
        </div>
      </Sheet>

      {/* Sticky bottom action */}
      <SheetFooter
        primaryLabel="Termin speichern"
        primaryIcon="check"
      />
    </div>
  );
}

// ===== Shared overlay primitives =====

// Render an underlying screen as a blurred, darkened backdrop behind a sheet.
// data-as-backdrop="true" tells the inner screen to hide its tabbar and
// freeze interactions — it's purely decorative content.
function UnderlyingBackdrop({ children }) {
  return (
    <>
      <div
        data-backdrop-host
        style={{
          position: 'absolute', inset: 0,
          pointerEvents: 'none',
          overflow: 'hidden',
          filter: 'blur(8px) saturate(0.7) brightness(0.85)',
          transform: 'scale(1.04)',
          transformOrigin: 'center top',
        }}
      >
        {children}
      </div>
      {/* Dark vignette tint above the underlying screen */}
      <div style={{
        position: 'absolute', inset: 0,
        background:
          'linear-gradient(180deg,' +
          ' rgba(26,16,37,0.18) 0%,' +
          ' rgba(26,16,37,0.34) 30%,' +
          ' rgba(26,16,37,0.62) 60%,' +
          ' rgba(26,16,37,0.78) 100%)',
        pointerEvents: 'none',
      }} />
    </>
  );
}

function Sheet({ title, children }) {
  return (
    <div style={{
      position: 'absolute', top: 78, left: 0, right: 0, bottom: 0,
      background: 'rgba(250,245,238,0.82)',
      backdropFilter: 'blur(40px) saturate(1.6)',
      WebkitBackdropFilter: 'blur(40px) saturate(1.6)',
      borderRadius: '32px 32px 0 0',
      boxShadow:
        'inset 0 1px 0 rgba(255,255,255,0.6),' +
        ' inset 0 -1px 0 rgba(255,255,255,0.1),' +
        ' 0 -1px 0 rgba(255,255,255,0.18),' +
        ' 0 -20px 48px rgba(26,16,37,0.32)',
      overflow: 'hidden',
      display: 'flex', flexDirection: 'column',
    }}>
      {/* Subtle top highlight for glass edge */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 1,
        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.8) 30%, rgba(255,255,255,0.8) 70%, transparent)',
        borderRadius: '32px 32px 0 0',
        pointerEvents: 'none',
      }} />

      {/* Drag handle */}
      <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 10 }}>
        <div style={{ width: 38, height: 5, background: 'rgba(0,0,0,0.12)', borderRadius: 3 }} />
      </div>

      {/* Header — frosted separator */}
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center',
        padding: '14px 18px 14px',
        borderBottom: '0.5px solid rgba(0,0,0,0.06)',
      }}>
        <div style={{ justifySelf: 'start' }}>
          <button className="icon-btn" style={{
            width: 32, height: 32, borderRadius: 16,
            background: 'rgba(0,0,0,0.05)',
            backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
          }}>
            <Icon name="close" size={15} />
          </button>
        </div>
        <div className="t-display" style={{ fontSize: 22, whiteSpace: 'nowrap' }}>{title}</div>
        <button style={{
          justifySelf: 'end',
          background: 'transparent', border: 'none', color: 'var(--plum)',
          fontSize: 13, fontWeight: 600, cursor: 'pointer',
          padding: '6px 4px',
        }}>
          Entwurf
        </button>
      </div>

      {/* Body (scrollable) */}
      <div style={{
        flex: 1, overflowY: 'auto', overflowX: 'hidden',
        padding: '0 22px 110px',
        scrollbarWidth: 'none',
        WebkitMaskImage:
          'linear-gradient(to bottom, #000 0%, #000 calc(100% - 50px), rgba(0,0,0,0.2) calc(100% - 18px), rgba(0,0,0,0) 100%)',
      }}>
        {children}
      </div>
    </div>
  );
}

function SheetField({ label, subLabel, children }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12, marginBottom: 8 }}>
        <div className="t-label" style={{ fontSize: 11, whiteSpace: 'nowrap' }}>{label}</div>
        {subLabel && (
          <div className="t-tiny" style={{
            color: 'var(--ink-mute)', whiteSpace: 'nowrap',
            overflow: 'hidden', textOverflow: 'ellipsis', minWidth: 0,
          }}>{subLabel}</div>
        )}
      </div>
      {children}
    </div>
  );
}

function TimeBox({ big, sub, highlight }) {
  return (
    <div style={{
      background: highlight ? 'var(--plum)' : 'var(--paper-card)',
      color: highlight ? '#FFF0F7' : 'var(--ink)',
      border: highlight ? 'none' : '1px solid var(--line-soft)',
      borderRadius: 16, padding: '12px 14px',
      cursor: 'pointer',
      boxShadow: highlight ? 'none' : 'var(--shadow-soft)',
    }}>
      <div className="t-tiny" style={{ color: highlight ? 'rgba(255,240,247,0.7)' : 'var(--ink-mute)', marginBottom: 4 }}>
        {sub}
      </div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, letterSpacing: '-0.01em', lineHeight: 1 }}>
        {big}
      </div>
    </div>
  );
}

function SheetFooter({ primaryLabel, primaryIcon, secondaryLabel }) {
  return (
    <div style={{
      position: 'absolute', left: 0, right: 0, bottom: 0,
      padding: '16px 22px 28px',
      background: 'linear-gradient(180deg, rgba(250,245,238,0) 0%, rgba(250,245,238,0.65) 30%, rgba(250,245,238,0.88) 55%)',
      backdropFilter: 'blur(30px) saturate(1.5)',
      WebkitBackdropFilter: 'blur(30px) saturate(1.5)',
      borderTop: '0.5px solid rgba(255,255,255,0.5)',
      display: 'flex', gap: 10,
    }}>
      {secondaryLabel && (
        <button className="btn btn--ghost" style={{ flex: 1 }}>
          {secondaryLabel}
        </button>
      )}
      <button className="btn btn--plum" style={{ flex: secondaryLabel ? 2 : 1 }}>
        {primaryIcon && <Icon name={primaryIcon} size={16} color="currentColor" strokeWidth={2.2} />}
        {primaryLabel}
      </button>
    </div>
  );
}

Object.assign(window, {
  ScreenTerminNeu, UnderlyingBackdrop, Sheet, SheetField, TimeBox, SheetFooter,
});
