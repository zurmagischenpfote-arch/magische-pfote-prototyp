// ===== Screen: Kalender (Week View) =====

function ScreenKalender() {
  const D = window.MP_DATA;
  const months = ['JANUAR','FEBRUAR','MÄRZ','APRIL','MAI','JUNI','JULI','AUGUST','SEPTEMBER','OKTOBER','NOVEMBER','DEZEMBER'];
  const [selMonth, setSelMonth] = React.useState(4);
  const [selYear, setSelYear] = React.useState(2026);
  const [showPicker, setShowPicker] = React.useState(false);
  const [selectedPerson, setSelectedPerson] = React.useState('diana');
  const [showBlockModal, setShowBlockModal] = React.useState(false);
  const [blockLabel, setBlockLabel] = React.useState('');
  const [blockedSlots, setBlockedSlots] = React.useState(D.blockedSlots);

  // hour grid 6 - 21
  const hours = [];
  for (let h = 6; h <= 21; h++) hours.push(h);
  const HOUR_PX = 56;

  // Team-Liste: Diana + Mitarbeiterinnen
  const team = [
    { id: D.user.id, name: 'Ich', initial: D.user.initial, color1: D.user.color1, color2: D.user.color2 },
    ...D.employees,
  ];

  // Aktuelle Person
  const currentPerson = team.find(p => p.id === selectedPerson);

  // Termine der gewählten Person
  const rawAppointments = selectedPerson === 'diana'
    ? D.todayAppointments
    : (D.employeeAppointments[selectedPerson] || []);

  // Blockierung für heute
  const todayStr = '2026-05-21';
  const todayBlocked = (blockedSlots[selectedPerson] || []).find(b => b.date === todayStr);

  // Appointments → Pixel-Blöcke
  const blocks = rawAppointments.map((t, idx) => {
    const [sh, sm] = t.time.split(':').map(Number);
    const [eh, em] = t.end.split(':').map(Number);
    const startMin = sh * 60 + sm;
    const endMin   = eh * 60 + em;
    const baseMin  = 6 * 60;
    const top    = ((startMin - baseMin) / 60) * HOUR_PX;
    const height = Math.max(40, ((endMin - startMin) / 60) * HOUR_PX);
    // Diana: Kundenfarbe; Mitarbeiterinnen: Teamfarbe
    let color1, color2;
    if (selectedPerson === 'diana') {
      const customer = D.customers.find(c => c.id === t.customerId);
      color1 = customer?.color1;
      color2 = customer?.color2;
    } else {
      // sanfte Variation per Index
      const hues = [
        ['#8FA68E','#3D5A41'],['#C9A458','#7A5E1F'],['#B8869B','#5C3344'],
        ['#7B8FA6','#2E4258'],['#C97B5C','#4D2235'],['#9F7B9C','#4E2F4A'],
      ];
      [color1, color2] = hues[idx % hues.length];
    }
    return { ...t, top, height, color1, color2 };
  });

  // Tag blocken: Eintrag speichern
  function handleBlock() {
    const label = blockLabel.trim() || 'Blockiert';
    const newEntry = { id: 'b_' + Date.now(), date: todayStr, label };
    setBlockedSlots(prev => ({
      ...prev,
      [selectedPerson]: [...(prev[selectedPerson] || []), newEntry],
    }));
    setBlockLabel('');
    setShowBlockModal(false);
  }

  // Blockierung aufheben
  function handleUnblock() {
    setBlockedSlots(prev => ({
      ...prev,
      [selectedPerson]: (prev[selectedPerson] || []).filter(b => b.date !== todayStr),
    }));
  }

  // Darf ich diesen Kalender blocken?
  // Jeder kann nur den eigenen Kalender blocken — aber Diana sieht alle
  const canBlock = selectedPerson === 'diana' || selectedPerson !== 'diana'; // alle dürfen demo-halber

  return (
    <div className="phone-screen paper-texture" data-screen-label="02 Kalender" style={{ position: 'relative' }}>
      {/* Ambient stars */}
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
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            {/* Tag blocken */}
            {canBlock && (
              todayBlocked ? (
                <button onClick={handleUnblock} title="Blockierung aufheben" style={{
                  display: 'flex', alignItems: 'center', gap: 5,
                  padding: '7px 12px', borderRadius: 50,
                  background: 'rgba(212,82,122,0.12)',
                  border: '1.5px solid var(--plum)',
                  color: 'var(--plum)', fontSize: 11, fontWeight: 700,
                  cursor: 'pointer', letterSpacing: '0.03em',
                }}>
                  <span>🔒</span> {todayBlocked.label}
                </button>
              ) : (
                <button onClick={() => setShowBlockModal(true)} title="Tag blocken" style={{
                  display: 'flex', alignItems: 'center', gap: 5,
                  padding: '7px 12px', borderRadius: 50,
                  background: 'var(--paper-warm)',
                  border: '1px solid var(--line-soft)',
                  color: 'var(--ink-soft)', fontSize: 11, fontWeight: 600,
                  cursor: 'pointer',
                }}>
                  <span>🔒</span> Blocken
                </button>
              )
            )}
            <button className="icon-btn icon-btn--ink" style={{ width: 42, height: 42, borderRadius: 21 }}>
              <Icon name="plus" size={20} color="currentColor" />
            </button>
          </div>
        </div>

        {/* Monat-Picker */}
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
                  color: i === selMonth ? '#FFF0F7' : 'var(--ink-soft)',
                  transition: 'all 0.15s ease',
                }}>{m.slice(0, 3)}</button>
              ))}
            </div>
          </div>
        )}

        {/* ─── Team-Picker ─── */}
        <div style={{ padding: '4px 22px 10px', overflowX: 'auto' }}>
          <div style={{ display: 'flex', gap: 8, minWidth: 'max-content' }}>
            {team.map(p => {
              const active = p.id === selectedPerson;
              return (
                <button key={p.id} onClick={() => setSelectedPerson(p.id)} style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  padding: '6px 14px 6px 8px', borderRadius: 50,
                  background: active
                    ? `linear-gradient(135deg, ${p.color1}, ${p.color2})`
                    : 'var(--paper-warm)',
                  border: active ? 'none' : '1px solid var(--line-soft)',
                  cursor: 'pointer',
                  boxShadow: active ? '0 4px 12px rgba(0,0,0,0.15)' : 'none',
                  transition: 'all 0.2s ease',
                }}>
                  {/* Avatar-Kreis */}
                  <div style={{
                    width: 26, height: 26, borderRadius: 13,
                    background: active ? 'rgba(255,255,255,0.25)' : `linear-gradient(135deg, ${p.color1}, ${p.color2})`,
                    display: 'grid', placeItems: 'center',
                    fontSize: 11, fontWeight: 700,
                    color: active ? '#fff' : '#fff',
                    flexShrink: 0,
                  }}>
                    {p.initial}
                  </div>
                  <span style={{
                    fontSize: 12, fontWeight: 600,
                    color: active ? '#FFF0F7' : 'var(--ink-soft)',
                  }}>{p.name}</span>
                  {/* Blockiert-Badge */}
                  {(blockedSlots[p.id] || []).find(b => b.date === todayStr) && (
                    <span style={{ fontSize: 10 }}>🔒</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Wochenstreifen */}
        <div style={{ padding: '0 22px 14px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6 }}>
            {D.week.map((d, i) => (
              <div key={d.day} data-day-idx={i} style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                padding: '12px 0 10px',
                borderRadius: 18,
                background: d.today ? 'var(--plum)' : 'transparent',
                color: d.today ? '#FFF0F7' : 'inherit',
                border: d.today ? 'none' : '1px solid var(--line-soft)',
                cursor: 'pointer',
              }}>
                <div style={{ fontSize: 10, opacity: d.today ? 0.75 : 0.5, letterSpacing: '0.06em', textTransform: 'uppercase', fontWeight: 600 }}>
                  {d.day}
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, lineHeight: 1 }}>{d.date}</div>
                <div style={{ display: 'flex', gap: 2, marginTop: 2 }}>
                  {Array.from({ length: Math.min(d.count, 5) }).map((_, j) => (
                    <span key={j} style={{
                      width: 3, height: 3, borderRadius: 2,
                      background: d.today ? '#FFF0F7' : 'var(--plum-soft)',
                      opacity: d.today ? 0.8 : 0.4
                    }} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* View toggle + Filter */}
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

        {/* Tages-Timeline */}
        <div style={{ padding: '0 22px' }}>

          {/* Blockiert-Banner */}
          {todayBlocked && (
            <div style={{
              marginBottom: 12, padding: '12px 16px',
              borderRadius: 16,
              background: 'repeating-linear-gradient(135deg, rgba(212,82,122,0.06) 0px, rgba(212,82,122,0.06) 8px, transparent 8px, transparent 16px)',
              border: '1.5px dashed rgba(212,82,122,0.35)',
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <span style={{ fontSize: 18 }}>🔒</span>
              <div>
                <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--plum)' }}>
                  {todayBlocked.label}
                </div>
                <div style={{ fontSize: 11, color: 'var(--ink-mute)', marginTop: 1 }}>
                  {currentPerson?.name === 'Ich' ? 'Du hast' : currentPerson?.name + ' hat'} diesen Tag blockiert
                </div>
              </div>
            </div>
          )}

          <div style={{ position: 'relative', minHeight: hours.length * HOUR_PX + 20 }}>
            {/* Stunden-Raster */}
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

            <NowLine HOUR_PX={HOUR_PX} />

            {/* Termine-Blöcke */}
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
                    {b.height > 80 && b.note && (
                      <div className="t-tiny" style={{ marginTop: 4, color: 'var(--ink-mute)', fontStyle: 'italic' }}>
                        {b.note}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Leerer Zustand */}
            {blocks.length === 0 && !todayBlocked && (
              <div style={{
                position: 'absolute', top: 4 * HOUR_PX, left: 48, right: 0,
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                padding: '24px 0',
              }}>
                <span style={{ fontSize: 32 }}>🐾</span>
                <div style={{ fontSize: 13, color: 'var(--ink-mute)', textAlign: 'center' }}>
                  Heute keine Termine
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Zusammenfassung (nur eigener Kalender) */}
        {selectedPerson === 'diana' && (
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
        )}
      </div>

      {/* Modal: Tag blocken */}
      {showBlockModal && (
        <div style={{
          position: 'absolute', inset: 0, zIndex: 100,
          background: 'rgba(30,10,46,0.55)',
          backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)',
          display: 'flex', alignItems: 'flex-end',
        }}
          onClick={e => { if (e.target === e.currentTarget) setShowBlockModal(false); }}
        >
          <div style={{
            width: '100%', padding: '24px 24px 40px',
            background: 'var(--paper)',
            borderRadius: '28px 28px 0 0',
            boxShadow: '0 -8px 40px rgba(0,0,0,0.18)',
          }}>
            <div style={{ width: 36, height: 4, borderRadius: 2, background: 'var(--line)', margin: '0 auto 20px' }} />
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--ink)', marginBottom: 4 }}>
              Tag blocken
            </div>
            <div style={{ fontSize: 13, color: 'var(--ink-mute)', marginBottom: 20 }}>
              Mittwoch, 21. Mai — {currentPerson?.name === 'Ich' ? 'dein Kalender' : currentPerson?.name}
            </div>
            <input
              type="text"
              placeholder="Grund (optional) · z. B. Urlaub, Krank, Termin …"
              value={blockLabel}
              onChange={e => setBlockLabel(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleBlock()}
              autoFocus
              style={{
                width: '100%', padding: '14px 16px',
                borderRadius: 16, border: '1.5px solid var(--line)',
                fontSize: 14, color: 'var(--ink)',
                background: 'var(--paper-warm)',
                outline: 'none', boxSizing: 'border-box',
                marginBottom: 14,
              }}
            />
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setShowBlockModal(false)} style={{
                flex: 1, padding: '14px 0', borderRadius: 50,
                border: '1.5px solid var(--line)', background: 'transparent',
                fontSize: 14, fontWeight: 600, color: 'var(--ink-soft)', cursor: 'pointer',
              }}>Abbrechen</button>
              <button onClick={handleBlock} style={{
                flex: 2, padding: '14px 0', borderRadius: 50,
                border: 'none',
                background: 'linear-gradient(135deg, var(--plum), #8B2252)',
                fontSize: 14, fontWeight: 700, color: '#FFF0F7', cursor: 'pointer',
                boxShadow: '0 4px 16px rgba(212,82,122,0.35)',
              }}>Tag blocken 🔒</button>
            </div>
          </div>
        </div>
      )}

      <Tabbar active="kalender" />
    </div>
  );
}

function NowLine({ HOUR_PX }) {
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
