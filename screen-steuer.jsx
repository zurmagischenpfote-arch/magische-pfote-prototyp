// ===== Screen: Steuer (Kleinunternehmer §19 UStG) =====

function ScreenSteuer() {
  const D = window.MP_DATA;
  const t = D.tax;

  const fmt = (n) => new Intl.NumberFormat('de-DE', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(n);
  const fmt2 = (n) => new Intl.NumberFormat('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);

  const pctOfLimit = Math.min(100, (t.ytdRevenue / t.limitKUNext) * 100);
  const net = t.ytdRevenue - t.ytdExpenses;
  const maxMonth = Math.max(...t.months.map(m => m.revenue), 1);

  return (
    <div className="phone-screen paper-texture" data-screen-label="07 Steuer">
      <div className="phone-scroll">
        {/* Top bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 22px 4px', gap: 12 }}>
          <div className="t-tiny" style={{ color: 'var(--ink-mute)', letterSpacing: '0.12em', whiteSpace: 'nowrap' }}>
            STEUERJAHR · {t.year}
          </div>
          <button style={{
            background: 'var(--paper-card)', border: '1px solid var(--line-soft)',
            color: 'var(--ink)', fontSize: 12, fontWeight: 600,
            padding: '6px 12px', borderRadius: 999, cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: 6, whiteSpace: 'nowrap',
            boxShadow: 'var(--shadow-soft)',
          }}>
            <Icon name="doc" size={13} /> Export
          </button>
        </div>

        <div style={{ padding: '0 22px 18px' }}>
          <div className="t-display" style={{ fontSize: 36, lineHeight: 1.05, color: 'var(--ink)' }}>
            <em style={{ color: 'var(--plum)', fontStyle: 'italic' }}>Steuer</em> &<br />
            Buchhaltung
          </div>
        </div>

        {/* Hero — Kleinunternehmer Status */}
        <div style={{ padding: '0 22px 18px' }}>
          <div style={{
            background: 'linear-gradient(165deg, #b84d94, var(--plum) 35%, var(--plum-deep))',
            color: '#FFF0F7',
            borderRadius: 28, padding: '22px 22px 20px',
            position: 'relative', overflow: 'hidden',
            boxShadow:
              'inset 0 1px 0 rgba(255,255,255,0.12),' +
              ' inset 0 0 0 1px rgba(255,255,255,0.04),' +
              ' 0 24px 48px rgba(26,16,37,0.18)',
          }}>
            {/* Glass shine */}
            <div style={{
              position: 'absolute', left: 0, right: 0, top: 0, height: 80,
              background: 'radial-gradient(ellipse 80% 100% at 20% 0%, rgba(201,164,88,0.22), transparent 60%)',
              pointerEvents: 'none',
            }} />
            <div style={{ position: 'absolute', right: -40, top: -40, opacity: 0.06 }}>
              <Icon name="euro" size={220} color="#FFF0F7" />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 18 }}>
              <span style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.7, fontWeight: 600, whiteSpace: 'nowrap' }}>
                §19 UStG · Kleinunternehmer
              </span>
              <Chip variant="gold" style={{ height: 22, fontSize: 10 }}>Befreit</Chip>
            </div>

            <div style={{ marginBottom: 4, whiteSpace: 'nowrap' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 52, lineHeight: 1, letterSpacing: '-0.02em' }}>
                € {fmt(t.ytdRevenue)}
              </span>
              <span style={{ marginLeft: 4, fontSize: 20, opacity: 0.6, fontFamily: 'var(--font-display)' }}>
                ,{Math.round((t.ytdRevenue % 1) * 100).toString().padStart(2, '0')}
              </span>
            </div>
            <div style={{ fontSize: 12, opacity: 0.75, marginBottom: 18 }}>
              Einnahmen seit 01.01.{t.year} · {Math.round(pctOfLimit)}% der Grenze
            </div>

            {/* Progress bar */}
            <div style={{ position: 'relative', height: 8, background: 'rgba(255,240,247,0.18)', borderRadius: 999, overflow: 'hidden' }}>
              <div style={{
                position: 'absolute', left: 0, top: 0, bottom: 0,
                width: `${pctOfLimit}%`,
                background: 'linear-gradient(90deg, var(--gold), #FFF0F7)',
                borderRadius: 999,
              }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 11, opacity: 0.65 }}>
              <span>€ 0</span>
              <span>Grenze · € {fmt(t.limitKUNext)}</span>
            </div>
          </div>
        </div>

        {/* YTD Stats */}
        <div style={{ padding: '0 22px 22px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
          <MiniStat
            value={fmt(t.ytdExpenses)}
            label="Ausgaben"
            sub="YTD"
            prefix="€"
            color="var(--terracotta)"
          />
          <MiniStat
            value={fmt(net)}
            label="Gewinn"
            sub="vor Est."
            prefix="€"
            color="var(--sage)"
          />
          <MiniStat
            value={t.recentBookings.length + 3}
            label="Belege"
            sub="Mai"
            color="var(--gold)"
          />
        </div>

        {/* Monatsverlauf */}
        <Section
          title="Monatsverlauf"
          right={<span className="t-tiny">Einnahmen pro Monat</span>}
        >
          <Card style={{ padding: '20px 16px 14px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 5, alignItems: 'flex-end', height: 120 }}>
              {t.months.map((m, i) => {
                const h = Math.max(3, (m.revenue / maxMonth) * 100);
                const isCurrent = m.current;
                const isPartial = m.partial;
                const isEmpty = m.revenue === 0;
                return (
                  <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, height: '100%', justifyContent: 'flex-end' }}>
                    <div style={{
                      width: '100%',
                      height: `${h}%`,
                      borderRadius: '4px 4px 2px 2px',
                      background: isCurrent
                        ? 'linear-gradient(180deg, var(--gold), var(--terracotta))'
                        : isEmpty
                          ? 'var(--line-soft)'
                          : isPartial
                            ? 'repeating-linear-gradient(45deg, var(--plum-soft), var(--plum-soft) 3px, transparent 3px, transparent 6px)'
                            : 'var(--plum)',
                      minHeight: 3,
                      position: 'relative',
                    }}>
                      {isCurrent && (
                        <div style={{
                          position: 'absolute', top: -22, left: '50%', transform: 'translateX(-50%)',
                          fontFamily: 'var(--font-display)', fontSize: 11, color: 'var(--plum)',
                          background: '#FFF0F7', padding: '1px 5px', borderRadius: 4,
                          whiteSpace: 'nowrap',
                        }}>
                          € {fmt(m.revenue)}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 5, marginTop: 8 }}>
              {t.months.map((m, i) => (
                <div key={i} style={{
                  textAlign: 'center', fontSize: 9, letterSpacing: '0.04em', fontWeight: 600,
                  color: m.current ? 'var(--plum)' : 'var(--ink-mute)',
                  textTransform: 'uppercase',
                }}>
                  {m.m[0]}
                </div>
              ))}
            </div>
          </Card>
        </Section>

        {/* Quartale */}
        <Section title="Quartale" right={<span className="t-tiny">2026</span>}>
          <Card padding={0} style={{ overflow: 'hidden' }}>
            {t.quarters.map((q, i) => (
              <div key={q.q} style={{
                display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px',
                borderBottom: i < t.quarters.length - 1 ? '1px solid var(--line-soft)' : 'none',
                opacity: q.upcoming ? 0.55 : 1,
              }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 14,
                  background: q.upcoming ? 'var(--paper-warm)'
                    : q.paid ? 'rgba(143,166,142,0.16)'
                    : 'rgba(201,164,88,0.16)',
                  color: q.upcoming ? 'var(--ink-mute)'
                    : q.paid ? '#4D5F4C'
                    : '#7A5E1F',
                  display: 'grid', placeItems: 'center',
                  fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 600,
                }}>
                  {q.q}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{q.q} {t.year}</div>
                    {!q.upcoming && (
                      q.paid
                        ? <Chip variant="sage" style={{ height: 20, fontSize: 10 }}>Abgeschlossen</Chip>
                        : <Chip variant="gold" style={{ height: 20, fontSize: 10 }}>Laufend</Chip>
                    )}
                  </div>
                  <div className="t-tiny" style={{ marginTop: 2 }}>
                    {q.label}{!q.upcoming && ` · ${q.invoices} Rechnungen`}
                  </div>
                </div>
                <div style={{
                  fontFamily: 'var(--font-display)', fontSize: 20, letterSpacing: '-0.01em',
                  color: q.upcoming ? 'var(--ink-mute)' : 'var(--ink)',
                  whiteSpace: 'nowrap',
                }}>
                  € {fmt(q.revenue)}
                </div>
              </div>
            ))}
          </Card>
        </Section>

        {/* Ausgaben */}
        <Section title="Ausgaben nach Kategorie">
          <Card padding={0}>
            {t.expenses.map((e, i) => {
              const pct = (e.sum / t.ytdExpenses) * 100;
              return (
                <div key={i} style={{
                  padding: '14px 16px',
                  borderBottom: i < t.expenses.length - 1 ? '1px solid var(--line-soft)' : 'none',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 8 }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 12,
                      background: 'var(--paper-warm)', color: 'var(--plum)',
                      display: 'grid', placeItems: 'center',
                    }}>
                      <Icon name={e.icon} size={16} color="currentColor" />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{e.cat}</div>
                      <div className="t-tiny" style={{ marginTop: 2 }}>{e.count} Belege</div>
                    </div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, letterSpacing: '-0.01em' }}>
                      € {fmt2(e.sum)}
                    </div>
                  </div>
                  <div style={{ height: 4, background: 'var(--line-soft)', borderRadius: 999, overflow: 'hidden', marginLeft: 50 }}>
                    <div style={{ height: '100%', width: `${pct}%`, background: 'var(--terracotta)', borderRadius: 999 }} />
                  </div>
                </div>
              );
            })}
          </Card>
        </Section>

        {/* Letzte Buchungen */}
        <Section
          title="Letzte Buchungen"
          right={<a className="t-tiny" style={{ color: 'var(--plum)', textDecoration: 'none' }}>Alle ›</a>}
        >
          <Card padding={0}>
            {t.recentBookings.map((b, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 14, padding: '12px 16px',
                borderBottom: i < t.recentBookings.length - 1 ? '1px solid var(--line-soft)' : 'none',
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 10,
                  background: b.kind === 'in' ? 'rgba(143,166,142,0.16)' : 'rgba(201,123,92,0.14)',
                  color: b.kind === 'in' ? '#4D5F4C' : '#8B4A30',
                  display: 'grid', placeItems: 'center',
                  fontWeight: 700, fontSize: 14,
                }}>
                  {b.kind === 'in' ? '+' : '−'}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 500, fontSize: 13 }} className="clip">{b.desc}</div>
                  <div className="t-tiny" style={{ marginTop: 1 }}>{b.date}.{t.year}</div>
                </div>
                <div style={{
                  fontFamily: 'var(--font-display)', fontSize: 16,
                  color: b.kind === 'in' ? 'var(--ink)' : 'var(--ink-soft)',
                  whiteSpace: 'nowrap',
                }}>
                  {b.kind === 'in' ? '+' : '−'} € {fmt2(b.sum)}
                </div>
              </div>
            ))}
          </Card>
        </Section>

        {/* EÜR Note */}
        <div style={{ padding: '0 22px 16px' }}>
          <Card padding={16} style={{ background: 'var(--paper-warm)', boxShadow: 'none', border: '1px solid var(--line-soft)' }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div style={{ fontSize: 22, lineHeight: 1, color: 'var(--plum)' }}>✺</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 4 }}>
                  EÜR · Einnahmenüberschuss
                </div>
                <div className="t-small" style={{ fontStyle: 'italic' }}>
                  Als Kleinunternehmerin nach §19 UStG bist Du von der Umsatzsteuer
                  befreit. Auf den Rechnungen wird keine USt. ausgewiesen.
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Actions */}
        <div style={{ padding: '0 22px 20px', display: 'flex', gap: 10 }}>
          <button className="btn btn--ghost" style={{ flex: 1 }}>
            <Icon name="plus" size={16} color="currentColor" />
            Beleg
          </button>
          <button className="btn btn--plum" style={{ flex: 2 }}>
            <Icon name="doc" size={16} color="currentColor" />
            Export für Steuerberater
          </button>
        </div>
      </div>
      <Tabbar active="steuer" />
    </div>
  );
}

Object.assign(window, { ScreenSteuer });
