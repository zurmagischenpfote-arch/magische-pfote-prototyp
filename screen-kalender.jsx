// ===== Screen: Kalender (Week View) =====

function ScreenKalender() {
  const D = window.MP_DATA;
  const months = ['JANUAR','FEBRUAR','MÄRZ','APRIL','MAI','JUNI','JULI','AUGUST','SEPTEMBER','OKTOBER','NOVEMBER','DEZEMBER'];
  const [selMonth, setSelMonth] = React.useState(4);
  const [selYear, setSelYear] = React.useState(2026);
  const [showPicker, setShowPicker] = React.useState(false);

  // hour grid 6 - 21
  const hours = [];
  for (let h = 6; h <= 21; h++) hours.push(h);

  // Convert appointments to {top, height}
  const HOUR_PX = 56;
  const blocks = D.todayAppointments.map(t => {
    const [sh, sm] = t.time.split(':').map(Number);
    const [eh, em] = t.end.split(':').map(Number);
    const startMin = sh * 60 + sm;
    const endMin   = eh * 60 + em;
    const baseMin  = 6 * 60;
    const top    = ((startMin - baseMin) / 60) * HOUR_PX;
    const height = Math.max(40, ((endMin - startMin) / 60) * HOUR_PX);
    const customer = D.customers.find(c => c.id === t.customerId);
    return { ...t, top, height, color1: customer?.color1, color2: customer?.color2 };
  });

  return (
    <div className="phone-screen paper-texture" data-screen-label="02 Kalender" style={{ position: 'relative' }}>
      {/* Ambient stars — subtle, low opacity */}
      <span className="star" style={{ position: 'absolute', left: '8%',  top: 28,  '--dur': '3.2s', '--delay': '0.5s',  opacity: 0.25, zIndex: 0, pointerEvents: 'none' }} />
      <span className="star star--lg" style={{ position: 'absolute', left: '55%', top: 18,  '--dur': '4.1s', '--delay': '1.4s',  opacity: 0.2,  zIndex: 0, pointerEvents: 'none' }} />
      <span className="star star--soft" style={{ position: 'absolute', right: 28,  top: 36,  '--dur': '2.9s', '--delay': '0.9s',  opacity: 0.22, zIndex: 0, pointerEvents: 'none' }} />
      <span className="star" style={{ position: 'absolute', left: '82%', top: 52,  '--dur': '3.7s', '--delay': '2.1s',  opacity: 0.18, zIndex: 0, pointerEvents: 'none' }} />
      <div className="phone-scroll" style={{ paddingBottom: 110 }}>
        {/* Top bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 22px 6px' }}>
          <div>
            <button onClick={() => setShowPicker(!showPicker)} style={{
              background: 'none', border: 'none', cursor: 'pointer', padding: 0,
              display: 'flex', alignItems: 'center', gap: 6,
            }}>
              <span className="t-tiny" style={{ color: 'var(--ink-mute)', letterSpacing: '0.12em' }}>
                {months[selMonth]} {selYear}
              </span>
              <Icon name="chevron" size={10} color="var(--ink-mute)"
                style={{ transform: showPicker ? 'rotate(90deg)' : 'rotate(-90deg)', transition: 'transform 0.2s' }} />
            </button>
            <div className="t-display" style={{ fontSize: 30, color: 'var(--ink)' }}>
              <em style={{ color: 'var(--plum)', fontStyle: 'italic' }}>Mittwoch</em>, 21.
            </div>
          </div>
          <button className="icon-btn icon-btn--ink" style={{ width: 42, height: 42, borderRadius: 21 }}>
            <Icon name="plus" size={20} color="currentColor" />
          </button>
        </div>

        {showPicker && (
          <div style={{
            margin: '0 22px 12px', padding: 16, borderRadius: 20,
            background: 'rgba(255,255,255,0.75)',
            backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid var(--line-soft)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <button onClick={() => setSelYear(selYear - 1)} style={{
                background: 'var(--paper-warm)', border: '1px solid var(--line-soft)',
                borderRadius: 10, width: 36, height: 36, cursor: 'pointer',
                display: 'grid', placeItems: 'center',
              }}>
                <Icon name="chevron" size={12} style={{ transform: 'scaleX(-1)' }} />
              </button>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 24, color: 'var(--ink)' }}>{selYear}</span>
              <button onClick={() => setSelYear(selYear + 1)} style={{
                background: 'var(--paper-warm)', border: '1px solid var(--line-soft)',
                borderRadius: 10, width: 36, height: 36, cursor: 'pointer',
                display: 'grid', placeItems: 'center',
              }}>
                <Icon name="chevron" size={12} />
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
              {months.map((m, i) => (
                <button key={m} onClick={() => { setSelMonth(i); setShowPicker(false); }} style={{
                  padding: '10px 4px', borderRadius: 12, border: 'none', cursor: 'pointer',
                  fontSize: 11, fontWeight: 600, letterSpacing: '0.04em',
                  background: i === selMonth ? 'var(--plum)' : 'transparent',
                  color: i === selMonth ? '#F6E8D8' : 'var(--ink-soft)',
                  transition: 'all 0.15s ease',
                }}>{m.slice(0, 3)}</button>
              ))}
            </div>
          </div>
        )}

        {/* Week strip */}
        <div style={{ padding: '14px 22px 14px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6 }}>
            {D.week.map((d, i) => (
              <div key={d.day} data-day-idx={i} style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                padding: '12px 0 10px',
                borderRadius: 18,
                background: d.today ? 'var(--plum)' : 'transparent',
                color: d.today ? '#F6E8D8' : 'inherit',
                border: d.today ? 'none' : '1px solid var(--line-soft)',
                cursor: 'pointer',
              }}>
                <div style={{ fontSize: 10, opacity: d.today ? 0.75 : 0.5, letterSpacing: '0.06em', textTransform: 'uppercase', fontWeight: 600 }}>
                  {d.day}
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, lineHeight: 1 }}>{d.date}</div>
                <div style={{
                  display: 'flex', gap: 2, marginTop: 2,
                }}>
                  {Array.from({ length: Math.min(d.count, 5) }).map((_, j) => (
                    <span key={j} style={{
                      width: 3, height: 3, borderRadius: 2,
                      background: d.today ? '#F6E8D8' : 'var(--plum-soft)',
                      opacity: d.today ? 0.8 : 0.4
                    }} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* View toggle */}
        <div style={{ padding: '0 22px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{
            display: 'inline-flex', gap: 4, background: 'var(--paper-warm)',
            padding: 4, borderRadius: 999, border: '1px solid var(--line-soft)'
          }}>
            <button style={{
              border: 'none', background: 'var(--ink)', color: 'var(--paper)',
              borderRadius: 999, padding: '6px 14px', fontSize: 12, fontWeight: 600, cursor: 'pointer'
            }}>Tag</button>
            <button style={{
              border: 'none', background: 'transparent', color: 'var(--ink-soft)',
              borderRadius: 999, padding: '6px 14px', fontSize: 12, fontWeight: 500, cursor: 'pointer'
            }}>Woche</button>
            <button style={{
              border: 'none', background: 'transparent', color: 'var(--ink-soft)',
              borderRadius: 999, padding: '6px 14px', fontSize: 12, fontWeight: 500, cursor: 'pointer'
            }}>Monat</button>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--ink-soft)', fontSize: 12 }}>
            <Icon name="filter" size={14} />
            <span>Alle</span>
          </div>
        </div>

        {/* Day timeline */}
        <div style={{ padding: '0 22px' }}>
          <div style={{ position: 'relative', minHeight: hours.length * HOUR_PX + 20 }}>
            {/* Hour gridlines + labels */}
            {hours.map((h, i) => (
              <div key={h} style={{
                position: 'absolute', top: i * HOUR_PX, left: 0, right: 0,
                display: 'flex', alignItems: 'flex-start',
              }}>
                <div style={{
                  width: 44, fontSize: 10, color: 'var(--ink-mute)', fontWeight: 600,
                  letterSpacing: '0.04em', paddingTop: 0
                }}>
                  {String(h).padStart(2, '0')}:00
                </div>
                <div style={{ flex: 1, height: 1, background: 'var(--line-soft)', marginTop: 6 }} />
              </div>
            ))}

            {/* Now line */}
            <NowLine HOUR_PX={HOUR_PX} />

            {/* Blocks */}
            {blocks.map(b => (
              <div key={b.id} style={{
                position: 'absolute', top: b.top, left: 48, right: 0,
                height: b.height,
                background: 'var(--paper-card)',
                borderRadius: 16, padding: '10px 12px 10px 16px',
                boxShadow: 'var(--shadow-soft)',
                border: '1px solid var(--line-soft)',
                overflow: 'hidden',
              }}>
                <div style={{
                  position: 'absolute', left: 0, top: 6, bottom: 6, width: 4,
                  borderRadius: 4,
                  background: `linear-gradient(180deg, ${b.color1 || '#C97B5C'}, ${b.color2 || '#4D2235'})`,
                }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{ fontSize: 11, color: 'var(--ink-mute)', fontWeight: 600, letterSpacing: '0.04em' }}>
                      {b.time} – {b.end} · {b.kind}
                    </div>
                    <div style={{ fontWeight: 600, fontSize: 14, marginTop: 2 }} className="clip">
                      {b.customerName}
                    </div>
                    {b.height > 60 && (
                      <div className="t-tiny" style={{ marginTop: 4 }}>
                        🐾 {b.pets.join(' · ')}
                      </div>
                    )}
                    {b.height > 80 && (
                      <div className="t-tiny" style={{ marginTop: 4, color: 'var(--ink-mute)', fontStyle: 'italic' }}>
                        {b.note}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom summary card */}
        <div style={{ padding: '24px 22px 0' }}>
          <Card style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            background: 'var(--paper-warm)', boxShadow: 'none',
            border: '1px solid var(--line-soft)'
          }}>
            <div>
              <div className="t-tiny">Tag fertig um</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 24 }}>19:00 Uhr</div>
            </div>
            <div style={{ height: 32, width: 1, background: 'var(--line)' }} />
            <div>
              <div className="t-tiny">Distanz</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 24 }}>38 km</div>
            </div>
            <div style={{ height: 32, width: 1, background: 'var(--line)' }} />
            <div>
              <div className="t-tiny">Umsatz</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 24 }}>€ 168</div>
            </div>
            <div style={{ height: 32, width: 1, background: 'var(--line)' }} />
            <button data-action="view-route" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, cursor: 'pointer', background: 'none', border: 'none' }}>
              <Icon name="route" size={18} color="var(--plum)" />
              <div className="t-tiny">Route</div>
            </button>
          </Card>
        </div>
      </div>
      <Tabbar active="kalender" />
    </div>
  );
}

function NowLine({ HOUR_PX }) {
  // Position "now" at 10:48 for demo
  const nowMin = 10 * 60 + 48;
  const baseMin = 6 * 60;
  const top = ((nowMin - baseMin) / 60) * HOUR_PX;
  return (
    <div style={{ position: 'absolute', top, left: 0, right: 0, display: 'flex', alignItems: 'center', zIndex: 2 }}>
      <div style={{
        width: 44, fontSize: 10, color: 'var(--terracotta)', fontWeight: 700,
        letterSpacing: '0.04em',
      }}>
        10:48
      </div>
      <div style={{ flex: 1, height: 1.5, background: 'var(--terracotta)', position: 'relative' }}>
        <div style={{
          position: 'absolute', left: -4, top: -3, width: 8, height: 8, borderRadius: 4,
          background: 'var(--terracotta)'
        }} />
      </div>
    </div>
  );
}

Object.assign(window, { ScreenKalender });
