// ===== Tab Bar (shared, sits over screen content) =====

function Tabbar({ active = 'heute', onChange }) {
  const tabs = [
    { id: 'heute',    label: 'Heute',    icon: 'sun' },
    { id: 'kalender', label: 'Kalender', icon: 'calendar' },
    { id: 'kunden',   label: 'Kunden',   icon: 'paw' },
    { id: 'route',    label: 'Route',    icon: 'route' },
    { id: 'rechnung', label: 'Rechnung', icon: 'receipt' },
    { id: 'steuer',   label: 'Steuer',   icon: 'euro' },
  ];
  return (
    <div className="tabbar">
      {tabs.map(t => (
        <button
          key={t.id}
          className="tabbar__btn"
          data-active={active === t.id}
          onClick={() => onChange?.(t.id)}
        >
          <Icon name={t.icon} size={22} color="currentColor" strokeWidth={1.7} />
          <span style={{ marginTop: 1, fontSize: 9 }}>{t.label}</span>
        </button>
      ))}
    </div>
  );
}

Object.assign(window, { Tabbar });
