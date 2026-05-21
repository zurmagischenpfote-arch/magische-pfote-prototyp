// ===== Screen: Heute (Dashboard) =====

function ScreenHeute() {
  const D = window.MP_DATA;
  const next = D.todayAppointments.find(t => !t.done) || D.todayAppointments[0];

  return (
    <div className="phone-screen paper-texture" data-screen-label="01 Heute">
      <div className="phone-scroll">
        {/* Top bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 22px 0' }}>
          <BrandMark />
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="icon-btn" data-action="settings">
              <Icon name="settings" size={18} />
            </button>
            <button className="icon-btn">
              <Icon name="bell" size={18} />
            </button>
            <button className="icon-btn icon-btn--ink">
              <Icon name="plus" size={18} color="currentColor" />
            </button>
          </div>
        </div>

        {/* Greeting */}
        <PhoneHeader
          greeting="Guten Morgen,"
          name={D.user.name}
          dateLabel={D.today.date.toUpperCase()}
        />

        {/* Hero: next appointment */}
        <div style={{ padding: '0 22px 18px' }}>
          <div style={{
            background: 'linear-gradient(165deg, #5C2D43, var(--plum) 35%, var(--plum-deep))',
            borderRadius: 28,
            padding: '22px 22px 20px',
            color: '#F6E8D8',
            position: 'relative',
            overflow: 'hidden',
            boxShadow:
              'inset 0 1px 0 rgba(255,255,255,0.12),' +
              ' inset 0 0 0 1px rgba(255,255,255,0.04),' +
              ' 0 2px 4px rgba(31,20,16,0.06),' +
              ' 0 24px 48px rgba(45,19,32,0.18)',
          }}>
            {/* Soft top-edge sheen */}
            <div style={{
              position: 'absolute', left: 0, right: 0, top: 0, height: 80,
              background: 'radial-gradient(ellipse 80% 100% at 20% 0%, rgba(201,164,88,0.22), transparent 60%)',
              pointerEvents: 'none',
            }} />
            <div style={{ position: 'absolute', right: -30, bottom: -40, opacity: 0.08 }}>
              <Icon name="paw" size={180} color="#F6E8D8" />
            </div>
            {/* Subtle stars inside hero card */}
            <span className="star" style={{ left: '12%', top: 14, '--dur': '2.8s', '--delay': '0.3s' }} />
            <span className="star star--lg" style={{ left: '68%', top: 22, '--dur': '3.5s', '--delay': '1.1s' }} />
            <span className="star" style={{ right: 44, top: 44, '--dur': '2.2s', '--delay': '0.7s', background: 'rgba(246,232,216,0.6)', boxShadow: 'none' }} />
            <span className="star star--soft" style={{ left: '38%', bottom: 16, '--dur': '4s', '--delay': '1.8s' }} />

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14, gap: 12 }}>
              <span style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.65, fontWeight: 600, whiteSpace: 'nowrap' }}>
                In 38 Min. · Nächster Termin
              </span>
              <span style={{ fontSize: 11, opacity: 0.75, whiteSpace: 'nowrap' }}>{next.kind}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', marginBottom: 14, whiteSpace: 'nowrap' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 56, lineHeight: 1, letterSpacing: '-0.02em' }}>
                {next.time}
              </div>
              <span style={{
                marginLeft: 12, fontSize: 14, opacity: 0.6,
                fontFamily: 'var(--font-body)', fontWeight: 400,
              }}>
                bis {next.end}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative', zIndex: 1 }}>
              <div>
                <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 2 }}>{next.customerName}</div>
                <div style={{ fontSize: 13, opacity: 0.7, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Icon name="pin" size={13} color="currentColor" />
                  {next.area} · {next.pets.join(', ')}
                </div>
              </div>
              <button style={{
                background: '#F6E8D8', color: 'var(--plum-deep)',
                border: 'none', height: 42, padding: '0 18px',
                borderRadius: 999, fontWeight: 600, fontSize: 13,
                display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer'
              }}>
                Starten <Icon name="arrow-right" size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div style={{ padding: '0 22px 22px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
          <MiniStat
            value={D.today.appointmentsCount}
            label="Termine"
            sub="heute"
            color="var(--terracotta)"
          />
          <MiniStat
            value={D.today.kmCount}
            label="Kilometer"
            sub="geplant"
            suffix=" km"
            color="var(--sage)"
          />
          <MiniStat
            value={D.today.monthIncome}
            label="Einnahmen"
            sub="Mai"
            prefix="€"
            color="var(--gold)"
          />
        </div>

        {/* Medikamente heute */}
        <Section title="Medikamente heute" right={<a className="t-tiny" style={{ color: 'var(--plum)', textDecoration: 'none' }}>Alle ›</a>}>
          <Card padding={0} style={{ overflow: 'hidden' }}>
            {D.todayMeds.map((m, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px',
                borderBottom: i < D.todayMeds.length - 1 ? '1px solid var(--line-soft)' : 'none',
                opacity: m.done ? 0.5 : 1
              }}>
                <PetAvatar pet={{ initial: m.petName[0], color1: m.color1, color2: m.color2 }} size={40} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 14, textDecoration: m.done ? 'line-through' : 'none' }}>
                    {m.petName} <span style={{ fontWeight: 400, color: 'var(--ink-soft)' }}>· {m.owner}</span>
                  </div>
                  <div className="t-tiny" style={{ marginTop: 2 }}>{m.med} · {m.dose}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  {m.done
                    ? <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: 'var(--sage)', fontSize: 12, fontWeight: 600 }}>
                        <Icon name="check" size={14} color="currentColor" /> Gegeben
                      </div>
                    : <div style={{
                        background: 'var(--paper-warm)', borderRadius: 999, padding: '6px 12px',
                        fontSize: 12, fontWeight: 600, color: 'var(--plum)'
                      }}>{m.time}</div>
                  }
                </div>
              </div>
            ))}
          </Card>
        </Section>

        {/* Woche */}
        <Section title="Diese Woche">
          <Card style={{ padding: '16px 14px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6 }}>
              {D.week.map(d => (
                <div key={d.day} style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
                  padding: '10px 0',
                  borderRadius: 14,
                  background: d.today ? 'var(--plum)' : 'transparent',
                  color: d.today ? '#F6E8D8' : 'inherit',
                }}>
                  <div style={{ fontSize: 10, opacity: d.today ? 0.7 : 0.5, letterSpacing: '0.06em', textTransform: 'uppercase', fontWeight: 600 }}>
                    {d.day}
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, lineHeight: 1 }}>{d.date}</div>
                  <div style={{
                    fontSize: 10, fontWeight: 600,
                    background: d.today ? '#F6E8D8' : 'var(--paper-warm)',
                    color: d.today ? 'var(--plum)' : 'var(--ink-soft)',
                    padding: '2px 7px', borderRadius: 999,
                  }}>{d.count}</div>
                </div>
              ))}
            </div>
          </Card>
        </Section>

        {/* Birthdays */}
        <Section title="Bald Geburtstag" right={<span className="t-tiny">Nächste 14 Tage</span>}>
          <Card padding={0}>
            {D.birthdays.map((b, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px',
                borderBottom: i < D.birthdays.length - 1 ? '1px solid var(--line-soft)' : 'none',
              }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 20,
                  background: 'var(--rose-bg)', color: '#8C3F3E',
                  display: 'grid', placeItems: 'center'
                }}>
                  <Icon name="cake" size={18} color="currentColor" />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>
                    {b.petName} <span style={{ fontWeight: 400, color: 'var(--ink-soft)' }}>· {b.owner}</span>
                  </div>
                  <div className="t-tiny" style={{ marginTop: 2 }}>{b.date} · in {b.days} Tagen</div>
                </div>
                <Icon name="chevron" size={16} color="var(--ink-mute)" />
              </div>
            ))}
          </Card>
        </Section>

        {/* Footer note */}
        <div style={{ textAlign: 'center', padding: '12px 22px 20px', color: 'var(--ink-mute)', fontSize: 11, letterSpacing: '0.08em' }}>
          ✺ {D.today.keysHeld} Schlüssel in Verwahrung
        </div>
      </div>
      <Tabbar active="heute" />
    </div>
  );
}

function MiniStat({ value, label, sub, prefix = '', suffix = '', color }) {
  return (
    <div style={{
      background: 'var(--paper-card)', borderRadius: 20, padding: '14px 12px',
      boxShadow: 'var(--shadow-soft)', border: '1px solid var(--line-soft)',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ position: 'absolute', top: 10, right: 10, width: 6, height: 6, borderRadius: 3, background: color }} />
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, lineHeight: 1, letterSpacing: '-0.02em' }}>
        {prefix}{value}{suffix}
      </div>
      <div style={{ marginTop: 8, fontSize: 11, color: 'var(--ink-soft)', fontWeight: 600, letterSpacing: '0.04em' }}>
        {label} <span style={{ fontWeight: 400, opacity: 0.7 }}>· {sub}</span>
      </div>
    </div>
  );
}

function Section({ title, right, children }) {
  return (
    <div style={{ padding: '0 22px 22px' }}>
      <div className="section-head" style={{ marginBottom: 10 }}>
        <div className="t-display" style={{ fontSize: 22 }}>{title}</div>
        {right}
      </div>
      {children}
    </div>
  );
}

Object.assign(window, { ScreenHeute, MiniStat, Section });
