// ===== Screen: Rechnung erstellen =====

function ScreenRechnung() {
  const D = window.MP_DATA;
  const inv = D.invoiceDraft;

  const subtotal = inv.items.reduce((s, i) => s + i.qty * i.unit, 0);
  const tax = subtotal * (inv.taxRate / 100);
  const total = subtotal + tax;

  const fmt = (n) => new Intl.NumberFormat('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);

  return (
    <div className="phone-screen paper-texture" data-screen-label="05 Rechnung">
      <div className="phone-scroll">
        {/* Top */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 22px 8px' }}>
          <button className="icon-btn">
            <Icon name="chevron" size={16} color="currentColor" style={{ transform: 'rotate(180deg)' }} strokeWidth={2}/>
          </button>
          <div className="t-tiny" style={{ letterSpacing: '0.12em', color: 'var(--ink-mute)' }}>
            NEUE RECHNUNG
          </div>
          <button style={{
            background: 'transparent', border: 'none', color: 'var(--plum)',
            fontSize: 13, fontWeight: 600, cursor: 'pointer'
          }}>
            Entwurf
          </button>
        </div>

        {/* Title block */}
        <div style={{ padding: '14px 22px 18px' }}>
          <div className="t-tiny" style={{ color: 'var(--ink-mute)', letterSpacing: '0.12em' }}>
            RECHNUNG {inv.invoiceNo}
          </div>
          <div className="t-display" style={{ fontSize: 30, marginTop: 4 }}>
            Für <em style={{ color: 'var(--plum)', fontStyle: 'italic' }}>{inv.customerName}</em>
          </div>
        </div>

        {/* Receipt-style card */}
        <div style={{ padding: '0 22px 18px' }}>
          <div style={{
            background: 'var(--paper-card)',
            borderRadius: 24,
            padding: '20px 20px 24px',
            position: 'relative',
            boxShadow: 'var(--shadow-card)',
          }}>
            {/* perforated top edge */}
            <div style={{
              position: 'absolute', top: -1, left: 16, right: 16, height: 8,
              backgroundImage: 'radial-gradient(circle at 4px 4px, #E9DECC 3px, transparent 3.5px)',
              backgroundSize: '8px 8px', backgroundRepeat: 'repeat-x',
            }} />

            {/* Header rows */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <div>
                <div className="t-tiny" style={{ marginBottom: 2 }}>Empfänger</div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{inv.customerName}</div>
                <div className="t-small" style={{ marginTop: 2 }}>{inv.customerAddr}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="t-tiny" style={{ marginBottom: 2 }}>Leistungsmonat</div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{inv.serviceDate}</div>
                <div className="t-small" style={{ marginTop: 2 }}>Fällig: {inv.dueDate}</div>
              </div>
            </div>

            <div className="divider" style={{ margin: '16px 0' }} />

            {/* Line items */}
            <div className="t-tiny" style={{ marginBottom: 10, display: 'flex', justifyContent: 'space-between' }}>
              <span>POSITION</span>
              <span>MENGE · EINZELPREIS</span>
            </div>

            {inv.items.map((item, i) => (
              <div key={i} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 14,
                padding: '10px 0', borderBottom: '1px dashed var(--line-soft)'
              }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{item.desc}</div>
                  <div className="t-tiny" style={{ marginTop: 2 }}>
                    {item.qty} × € {fmt(item.unit)}
                  </div>
                </div>
                <div style={{
                  fontFamily: 'var(--font-display)', fontSize: 18, letterSpacing: '-0.01em',
                  whiteSpace: 'nowrap',
                }}>
                  € {fmt(item.qty * item.unit)}
                </div>
              </div>
            ))}

            {/* Add item button */}
            <button style={{
              marginTop: 12, width: '100%', border: '1px dashed var(--line)',
              background: 'transparent', color: 'var(--ink-soft)',
              padding: '12px 14px', borderRadius: 14,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              fontSize: 13, fontWeight: 500, cursor: 'pointer',
            }}>
              <Icon name="plus" size={14} /> Position hinzufügen
            </button>

            {/* Totals */}
            <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--line-soft)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
                <span className="t-small">Zwischensumme</span>
                <span style={{ fontWeight: 500, fontSize: 14 }}>€ {fmt(subtotal)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
                <span className="t-small">USt. ({inv.taxRate}%)</span>
                <span style={{ fontWeight: 500, fontSize: 14, color: 'var(--ink-mute)' }}>
                  Kleinunternehmer §19 UStG
                </span>
              </div>
              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
                marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--line-soft)',
              }}>
                <div>
                  <div className="t-tiny" style={{ letterSpacing: '0.12em' }}>GESAMT</div>
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 36, letterSpacing: '-0.02em', color: 'var(--plum)' }}>
                  € {fmt(total)}
                </div>
              </div>
            </div>

            {/* perforated bottom edge */}
            <div style={{
              position: 'absolute', bottom: -1, left: 16, right: 16, height: 8,
              backgroundImage: 'radial-gradient(circle at 4px 4px, #E9DECC 3px, transparent 3.5px)',
              backgroundSize: '8px 8px', backgroundRepeat: 'repeat-x',
            }} />
          </div>
        </div>

        {/* Notes block */}
        <div style={{ padding: '0 22px 18px' }}>
          <div className="t-tiny" style={{ marginBottom: 8 }}>HINWEIS</div>
          <Card padding={14} style={{ background: 'var(--paper-warm)', boxShadow: 'none' }}>
            <div className="t-small" style={{ color: 'var(--ink)', fontStyle: 'italic' }}>
              Vielen Dank für Ihr Vertrauen.
              Zahlbar innerhalb von 14 Tagen auf das Konto<br />
              DE89 3704 0044 0532 0130 00 · COBADEFFXXX.
            </div>
          </Card>
        </div>

        {/* Actions */}
        <div style={{ padding: '0 22px 20px', display: 'flex', gap: 10 }}>
          <button className="btn btn--ghost" style={{ flex: 1 }}>
            <Icon name="note" size={16} color="currentColor" />
            PDF
          </button>
          <button className="btn btn--plum" style={{ flex: 2 }}>
            Per E-Mail senden
            <Icon name="arrow-right" size={16} color="currentColor" />
          </button>
        </div>
      </div>
      <Tabbar active="rechnung" />
    </div>
  );
}

Object.assign(window, { ScreenRechnung });
