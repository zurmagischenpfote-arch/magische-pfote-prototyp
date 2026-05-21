// ===== Shared Components =====

function PetAvatar({ pet, size = 44 }) {
  const fontSize = Math.round(size * 0.5);
  return (
    <div
      className="pet-av"
      style={{
        width: size,
        height: size,
        fontSize,
        background: `linear-gradient(135deg, ${pet.color1 || '#C97B5C'}, ${pet.color2 || '#4D2235'})`,
      }}
    >
      <span style={{ position: 'relative', zIndex: 1 }}>{pet.initial || pet.name?.[0]}</span>
    </div>
  );
}

function Chip({ children, variant = 'default', style }) {
  const cls = variant === 'default' ? 'chip' : `chip chip--${variant}`;
  return <span className={cls} style={style}>{children}</span>;
}

// Icon set (simple, custom-drawn)
function Icon({ name, size = 20, color = 'currentColor', strokeWidth = 1.6, style, className }) {
  const props = {
    width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
    stroke: color, strokeWidth, strokeLinecap: 'round', strokeLinejoin: 'round',
    style, className,
  };
  switch (name) {
    case 'home':
      return <svg {...props}><path d="M3 11l9-8 9 8M5 10v10h14V10"/></svg>;
    case 'calendar':
      return <svg {...props}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>;
    case 'paw':
      return <svg viewBox="0 0 24 24" width={size} height={size} fill={color}>
        <ellipse cx="6" cy="10" rx="2" ry="2.6"/>
        <ellipse cx="18" cy="10" rx="2" ry="2.6"/>
        <ellipse cx="9.5" cy="6.5" rx="1.7" ry="2.4"/>
        <ellipse cx="14.5" cy="6.5" rx="1.7" ry="2.4"/>
        <path d="M12 11.5c-3.2 0-5.5 2.4-5.5 4.8 0 2.3 1.8 3.7 5.5 3.7s5.5-1.4 5.5-3.7c0-2.4-2.3-4.8-5.5-4.8z"/>
      </svg>;
    case 'receipt':
      return <svg {...props}><path d="M6 2h12v20l-3-2-3 2-3-2-3 2V2zM9 7h6M9 11h6M9 15h4"/></svg>;
    case 'route':
      return <svg {...props}><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M6 8.5v4a3 3 0 0 0 3 3h6a3 3 0 0 1 3 3"/></svg>;
    case 'menu':
      return <svg {...props}><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>;
    case 'chevron':
      return <svg {...props}><path d="M9 6l6 6-6 6"/></svg>;
    case 'plus':
      return <svg {...props}><path d="M12 5v14M5 12h14"/></svg>;
    case 'search':
      return <svg {...props}><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>;
    case 'filter':
      return <svg {...props}><path d="M4 6h16M7 12h10M10 18h4"/></svg>;
    case 'pill':
      return <svg viewBox="0 0 24 24" width={size} height={size} fill={color}>
        <path d="M16.5 3.5c-1.4-1.4-3.6-1.4-5 0L3.5 11.5c-1.4 1.4-1.4 3.6 0 5s3.6 1.4 5 0l8-8c1.4-1.4 1.4-3.6 0-5zm-7.4 9.4l3.6-3.6 3.4 3.4-3.6 3.6c-.9.9-2.5.9-3.4 0s-.9-2.5 0-3.4z"/>
      </svg>;
    case 'cake':
      return <svg {...props}><path d="M4 14h16v6H4zM6 14V10a3 3 0 0 1 6 0v4M12 10V8a3 3 0 0 1 6 0v2"/><path d="M9 5v2M15 5v2M12 3v2"/></svg>;
    case 'key':
      return <svg {...props}><circle cx="8" cy="14" r="4"/><path d="M11.5 11.5l8 -8M15 8l3 3M18 5l3 3"/></svg>;
    case 'pin':
      return <svg {...props}><path d="M12 22s7-7.5 7-13a7 7 0 1 0-14 0c0 5.5 7 13 7 13z"/><circle cx="12" cy="9" r="2.5"/></svg>;
    case 'clock':
      return <svg {...props}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>;
    case 'arrow-right':
      return <svg {...props}><path d="M5 12h14M13 6l6 6-6 6"/></svg>;
    case 'arrow-up-right':
      return <svg {...props}><path d="M7 17L17 7M9 7h8v8"/></svg>;
    case 'note':
      return <svg {...props}><path d="M5 4h11l4 4v12H5zM16 4v4h4M9 13h7M9 17h5"/></svg>;
    case 'bell':
      return <svg {...props}><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4l2-2zM10 20a2 2 0 0 0 4 0"/></svg>;
    case 'check':
      return <svg {...props}><path d="M5 13l4 4L19 7"/></svg>;
    case 'car':
      return <svg {...props}><path d="M5 17h14M6 17v-4l2-5h8l2 5v4M8 17v2M16 17v2"/><circle cx="8.5" cy="13.5" r="1.2" fill={color}/><circle cx="15.5" cy="13.5" r="1.2" fill={color}/></svg>;
    case 'sparkle':
      return <svg viewBox="0 0 24 24" width={size} height={size} fill={color}>
        <path d="M12 3l1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6z"/>
      </svg>;
    case 'walk':
      return <svg {...props}><circle cx="13" cy="4" r="1.8"/><path d="M10 22l1.5-6L9 13l3-6 4 3 3 2M9 13l-2 4"/></svg>;
    case 'cat':
      return <svg viewBox="0 0 24 24" width={size} height={size} fill={color}>
        <path d="M4 4l3 5h10l3-5-1 8c0 4.5-3.4 8-8 8s-8-3.5-8-8z"/>
      </svg>;
    case 'sun':
      return <svg {...props}><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/></svg>;
    case 'euro':
      return <svg {...props}><path d="M18 7a7 7 0 1 0 0 10M3 10h9M3 14h9"/></svg>;
    case 'close':
      return <svg {...props}><path d="M6 6l12 12M18 6L6 18"/></svg>;
    case 'repeat':
      return <svg {...props}><path d="M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3"/></svg>;
    case 'chart':
      return <svg {...props}><path d="M3 21h18M6 17V10M11 17V6M16 17v-9M21 17v-4"/></svg>;
    case 'doc':
      return <svg {...props}><path d="M6 2h9l5 5v15H6zM15 2v5h5M9 12h7M9 16h5M9 8h2"/></svg>;
    case 'arrow-down-right':
      return <svg {...props}><path d="M7 7l10 10M9 17h8v-8"/></svg>;
    case 'tag':
      return <svg {...props}><path d="M20 12l-8 8-9-9V3h8z"/><circle cx="7.5" cy="7.5" r="1.2" fill={color}/></svg>;
    case 'building':
      return <svg {...props}><path d="M4 21V5l8-3 8 3v16M9 21v-6h6v6M8 8h2M14 8h2M8 12h2M14 12h2"/></svg>;
    case 'gear':
      return <svg {...props}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>;
    case 'user':
      return <svg {...props}><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>;
    case 'lock':
      return <svg {...props}><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>;
    case 'globe':
      return <svg {...props}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>;
    case 'mail':
      return <svg {...props}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 7 9-7"/></svg>;
    case 'palette':
      return <svg {...props}><path d="M12 3a9 9 0 1 0 0 18 2 2 0 0 0 1.5-3.4c-.6-.7-.4-1.6.4-1.6h2.6A4.5 4.5 0 0 0 21 11.5C21 6.8 17 3 12 3z"/><circle cx="7.5" cy="11.5" r="1.2" fill={color}/><circle cx="10.5" cy="7.5" r="1.2" fill={color}/><circle cx="15" cy="7.5" r="1.2" fill={color}/><circle cx="17" cy="12" r="1.2" fill={color}/></svg>;
    case 'logout':
      return <svg {...props}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>;
    case 'shield':
      return <svg {...props}><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/></svg>;
    case 'card':
      return <svg {...props}><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h3"/></svg>;
    case 'sparkles':
      return <svg viewBox="0 0 24 24" width={size} height={size} fill={color}>
        <path d="M12 2l1.8 4.2L18 8l-4.2 1.8L12 14l-1.8-4.2L6 8l4.2-1.8z"/>
        <path d="M19 13l.9 2.1L22 16l-2.1.9L19 19l-.9-2.1L16 16l2.1-.9z"/>
        <path d="M6 15l.7 1.6L8.3 17l-1.6.7L6 19.3l-.7-1.6L3.7 17l1.6-.7z"/>
      </svg>;
    case 'minus':
      return <svg {...props}><path d="M5 12h14"/></svg>;
    case 'settings':
      return <svg {...props}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>;
    default:
      return null;
  }
}

function Card({ children, style, padding = 18, ...rest }) {
  return <div className="card" style={{ padding, ...style }} {...rest}>{children}</div>;
}

function StatusDot({ color = 'var(--sage)' }) {
  return <span style={{ display: 'inline-block', width: 6, height: 6, borderRadius: 3, background: color }} />;
}

function PhoneHeader({ greeting, name, dateLabel, action }) {
  return (
    <div style={{ padding: '8px 22px 16px', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
      <div>
        <div className="t-tiny" style={{ color: 'var(--ink-mute)', marginBottom: 4 }}>{dateLabel}</div>
        <div className="t-display" style={{ fontSize: 30, color: 'var(--ink)' }}>
          {greeting} <em style={{ fontStyle: 'italic', color: 'var(--plum)' }}>{name}</em>.
        </div>
      </div>
      {action}
    </div>
  );
}

// Brand wordmark — handwritten script with paw mark
function BrandMark({ small = false, light = false }) {
  const size = small ? 22 : 28;
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 8,
      color: light ? '#F6E8D8' : 'var(--plum)',
    }}>
      <Icon name="paw" size={small ? 16 : 20} color="currentColor" />
      <span style={{
        fontFamily: 'var(--font-script)',
        fontSize: size,
        fontWeight: 600,
        letterSpacing: '-0.005em',
        lineHeight: 1,
        whiteSpace: 'nowrap',
        transform: 'rotate(-1.5deg)',
        transformOrigin: 'left center',
        paddingBottom: 2,
      }}>Magische Pfote<span style={{ fontSize: '0.45em', verticalAlign: 'super', fontFamily: 'var(--font-body)', fontWeight: 600 }}>™</span></span>
    </div>
  );
}

Object.assign(window, {
  PetAvatar, Chip, Icon, Card, StatusDot, PhoneHeader, BrandMark,
});
