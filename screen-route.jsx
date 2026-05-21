// ===== Screen: Tagesroute =====

function ScreenRoute({ initialDay = 2, onSettings }) {
  const D = window.MP_DATA;
  const [selDay, setSelDay] = React.useState(initialDay);
  const stops = D.route;
  const totalKm = stops.reduce((s, st) => s + st.km, 0);

  const selectedWeekDay = D.week[selDay];
  const monthNames = ['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'];
  const dayNames = { MO: 'Montag', DI: 'Dienstag', MI: 'Mittwoch', DO: 'Donnerstag', FR: 'Freitag', SA: 'Samstag', SO: 'Sonntag' };

  return (
    <div className="phone-screen paper-texture" data-screen-label="06 Route">
      <div className="phone-scroll">
        {/* Top */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 22px 8px' }}>
          <div>
            <div className="t-tiny" style={{ color: 'var(--terracotta)', letterSpacing: '0.12em' }}>TAGESROUTE</div>
            <div className="t-display" style={{ fontSize: 28, marginTop: 4 }}>
              <em style={{ color: 'var(--plum)', fontStyle: 'italic' }}>
                {dayNames[selectedWeekDay?.day] || selectedWeekDay?.day}, {selectedWeekDay?.date}.
              </em>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              background: 'var(--paper-card)', border: '1px solid var(--line-soft)',
              padding: '6px 12px', borderRadius: 999, display: 'flex', alignItems: 'center', gap: 6,
              boxShadow: 'var(--shadow-soft)'
            }}>
              <Icon name="car" size={14} color="var(--terracotta)" />
              <span style={{ fontWeight: 600, fontSize: 12 }}>{totalKm.toFixed(1)} km</span>
            </div>
            <button className="icon-btn" data-action="settings" onClick={onSettings}>
              <Icon name="settings" size={16} />
            </button>
          </div>
        </div>

        {/* Week strip */}
        <div style={{ padding: '6px 22px 14px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6 }}>
            {D.week.map((d, i) => (
              <button key={d.day} onClick={() => setSelDay(i)} style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                padding: '12px 0 10px',
                borderRadius: 16,
                background: i === selDay ? 'var(--plum)' : 'transparent',
                color: i === selDay ? '#F6E8D8' : 'inherit',
                border: i === selDay ? 'none' : '1px solid var(--line-soft)',
                cursor: 'pointer',
              }}>
                <div style={{ fontSize: 10, opacity: i === selDay ? 0.75 : 0.5, letterSpacing: '0.06em', textTransform: 'uppercase', fontWeight: 600 }}>
                  {d.day}
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: 1 }}>{d.date}</div>
                <div style={{ display: 'flex', gap: 2, marginTop: 2 }}>
                  {Array.from({ length: Math.min(d.count, 4) }).map((_, j) => (
                    <span key={j} style={{
                      width: 3, height: 3, borderRadius: 2,
                      background: i === selDay ? '#F6E8D8' : 'var(--plum-soft)',
                      opacity: i === selDay ? 0.8 : 0.4
                    }} />
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Map placeholder */}
        <div style={{ padding: '14px 22px 18px' }}>
          <div style={{
            position: 'relative',
            height: 220,
            borderRadius: 24,
            overflow: 'hidden',
            background: '#E8E2D4',
            boxShadow: 'var(--shadow-card)',
            border: '1px solid var(--line-soft)',
          }}>
            <MapPlaceholder />

            {/* Floating chip */}
            <div style={{
              position: 'absolute', left: 14, top: 14,
              background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(8px)',
              padding: '8px 12px', borderRadius: 999, fontSize: 11, fontWeight: 600,
              display: 'flex', alignItems: 'center', gap: 6, color: 'var(--ink)',
            }}>
              <StatusDot color="var(--terracotta)" />
              6 Stopps · 3 h 20 min Fahrt
            </div>

            {/* Optimize button */}
            <button style={{
              position: 'absolute', right: 14, bottom: 14,
              background: 'var(--ink)', color: 'var(--paper)',
              border: 'none', padding: '10px 16px', borderRadius: 999,
              fontSize: 12, fontWeight: 600, cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 6,
              boxShadow: '0 6px 16px rgba(31,20,16,0.25)',
            }}>
              <Icon name="sparkle" size={14} color="var(--gold)" />
              Optimieren
            </button>
          </div>
        </div>

        {/* Summary card */}
        <div style={{ padding: '0 22px 18px' }}>
          <div style={{
            background: 'linear-gradient(165deg, #5C2D43, var(--plum) 35%, var(--plum-deep))',
            borderRadius: 22, padding: '16px 20px', color: '#F6E8D8',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            boxShadow:
              'inset 0 1px 0 rgba(255,255,255,0.12),' +
              ' inset 0 0 0 1px rgba(255,255,255,0.04),' +
              ' 0 12px 28px rgba(45,19,32,0.18)',
            position: 'relative', overflow: 'hidden',
          }}>
            <div style={{
              position: 'absolute', left: 0, right: 0, top: 0, height: 60,
              background: 'radial-gradient(ellipse 80% 100% at 20% 0%, rgba(201,164,88,0.18), transparent 60%)',
              pointerEvents: 'none',
            }} />
            <div>
              <div style={{ fontSize: 10, opacity: 0.6, letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 600 }}>
                Starten · 07:30
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, marginTop: 4 }}>
                Hoffmann · Lindenthal
              </div>
            </div>
            <button style={{
              background: '#F6E8D8', color: 'var(--plum-deep)',
              border: 'none', height: 44, width: 44, borderRadius: 22,
              display: 'grid', placeItems: 'center', cursor: 'pointer'
            }}>
              <Icon name="arrow-right" size={20} color="currentColor" strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Stop list */}
        <div style={{ padding: '0 22px 0' }}>
          <div className="t-display" style={{ fontSize: 22, marginBottom: 12 }}>Alle Stopps</div>

          <div style={{ position: 'relative' }}>
            {/* Vertical timeline */}
            <div style={{
              position: 'absolute', left: 17, top: 18, bottom: 18, width: 2,
              background: 'var(--line)', borderRadius: 2,
            }} />

            {stops.map((stop, i) => (
              <div key={stop.id} style={{
                display: 'flex', alignItems: 'flex-start', gap: 16,
                paddingBottom: i < stops.length - 1 ? 18 : 0,
                position: 'relative',
              }}>
                {/* Dot */}
                <div style={{
                  width: 36, height: 36, borderRadius: 18, flexShrink: 0,
                  background: i === 0 ? 'var(--terracotta)' : 'var(--paper-card)',
                  border: i === 0 ? 'none' : '2px solid var(--line)',
                  color: i === 0 ? '#fff' : 'var(--ink-soft)',
                  display: 'grid', placeItems: 'center',
                  fontWeight: 700, fontSize: 13, fontFamily: 'var(--font-display)',
                  zIndex: 1, position: 'relative',
                }}>
                  {i + 1}
                </div>

                {/* Card */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    background: 'var(--paper-card)',
                    border: '1px solid var(--line-soft)',
                    borderRadius: 18, padding: '14px 16px',
                    boxShadow: 'var(--shadow-soft)',
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, letterSpacing: '-0.01em' }}>
                        {stop.time}
                      </div>
                      <div style={{
                        fontSize: 10, color: 'var(--terracotta)', fontWeight: 700,
                        letterSpacing: '0.04em', textTransform: 'uppercase',
                      }}>
                        + {stop.km} km
                      </div>
                    </div>
                    <div style={{ fontWeight: 600, fontSize: 14, marginTop: 4 }}>
                      {stop.customerName}
                    </div>
                    <div className="t-tiny" style={{ marginTop: 3 }}>
                      {stop.area} · {stop.pets}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* End card */}
        <div style={{ padding: '20px 22px 12px' }}>
          <div style={{
            background: 'var(--paper-warm)', borderRadius: 18, padding: '14px 16px',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          }}>
            <div className="t-small">Heimfahrt nach Ehrenfeld</div>
            <div style={{ fontWeight: 600, fontSize: 13 }}>+ 5.2 km · 19:00</div>
          </div>
        </div>
      </div>
      <Tabbar active="route" />
    </div>
  );
}

function MapPlaceholder() {
  // SVG abstract map: blocks, river, dotted route, pin markers
  return (
    <svg viewBox="0 0 360 220" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style={{ display: 'block' }}>
      {/* base */}
      <rect width="360" height="220" fill="#EDE6D6" />

      {/* large blocks of land */}
      <g fill="#E0D7C2">
        <rect x="-10" y="-10" width="120" height="80" />
        <rect x="240" y="0" width="140" height="60" />
        <rect x="0" y="150" width="160" height="80" />
        <rect x="200" y="160" width="180" height="80" />
      </g>

      {/* parks / green */}
      <g fill="#CAD3BE">
        <rect x="110" y="40" width="80" height="50" rx="8" />
        <rect x="270" y="90" width="60" height="40" rx="6" />
      </g>

      {/* river */}
      <path d="M-20 100 C 60 80, 140 130, 220 110 S 380 90, 400 110" stroke="#B6CBD9" strokeWidth="14" fill="none" strokeLinecap="round" />

      {/* roads — grid lines */}
      <g stroke="#FAF5EE" strokeWidth="6" strokeLinecap="round">
        <line x1="0" y1="70" x2="360" y2="70" />
        <line x1="0" y1="140" x2="360" y2="140" />
        <line x1="80" y1="0" x2="80" y2="220" />
        <line x1="180" y1="0" x2="180" y2="220" />
        <line x1="280" y1="0" x2="280" y2="220" />
      </g>

      {/* dotted route */}
      <path d="M40 180 L 100 140 L 100 70 L 180 70 L 200 50 L 290 50 L 290 120 L 260 140 L 220 140 L 200 170 L 130 170"
        stroke="#4D2235" strokeWidth="2.5" fill="none" strokeDasharray="4 5" strokeLinecap="round"/>

      {/* pin markers */}
      {[
        { x: 40, y: 180, n: 1, current: true },
        { x: 100, y: 70, n: 2 },
        { x: 200, y: 50, n: 3 },
        { x: 290, y: 50, n: 4 },
        { x: 260, y: 140, n: 5 },
        { x: 130, y: 170, n: 6 },
      ].map(m => (
        <g key={m.n} transform={`translate(${m.x},${m.y})`}>
          <circle r="11" fill={m.current ? "#C97B5C" : "#FAF5EE"} stroke="#4D2235" strokeWidth="1.5" />
          <text textAnchor="middle" y="4" fontSize="11" fontWeight="700"
                fill={m.current ? "#fff" : "#4D2235"}
                fontFamily="'Instrument Serif', serif">
            {m.n}
          </text>
        </g>
      ))}
    </svg>
  );
}

Object.assign(window, { ScreenRoute, MapPlaceholder });
