// Small icons drawn in the design's own style.

export function Cherry({ size = 20, color = 'var(--cherry)' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2 C12 2 13 6 16 7" stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M12 2 C12 2 10 7 7 9" stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <circle cx="7.5" cy="13.5" r="4.1" fill={color} />
      <circle cx="16" cy="11.5" r="4.1" fill={color} />
    </svg>
  )
}

export function ClosetIcon({ color }: { color: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="4" width="18" height="12" rx="2" fill="none" stroke={color} strokeWidth="1.8" />
      <path d="M9 20h6M12 16v4" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function HangerIcon({ color }: { color: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 8 L4 14 H20 Z" stroke={color} strokeWidth="1.6" fill="none" strokeLinejoin="round" />
      <line x1="4" y1="17" x2="20" y2="17" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export function LooksIcon({ color }: { color: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="5" y="4" width="13" height="16" rx="1.5" fill="none" stroke={color} strokeWidth="1.6" />
      <path d="M8 15 L11 11 L13.5 14 L16 10 L18 15" stroke={color} strokeWidth="1.4" fill="none" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}

export function PlusIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 5v14M5 12h14" stroke="#FBF3EC" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}

export function GearIcon({ color = 'var(--on-dark)' }: { color?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="3.2" fill="none" stroke={color} strokeWidth="1.8" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

/* The spinning record from the boot screen: translucent cherry red, pale label. */
export function Record({ size = 120, spinning = true }: { size?: number; spinning?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id="rec" cx="38%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#E8364F" />
          <stop offset="60%" stopColor="#C8102E" />
          <stop offset="100%" stopColor="#8C0A20" />
        </radialGradient>
      </defs>
      <g style={{ transformOrigin: '50px 50px', animation: spinning ? 'spin 1.6s linear infinite' : 'none' }}>
        <circle cx="50" cy="50" r="46" fill="url(#rec)" opacity=".94" />
        {[40, 34, 28, 22].map((r) => (
          <circle key={r} cx="50" cy="50" r={r} fill="none" stroke="#5A0614" strokeWidth=".6" opacity=".35" />
        ))}
        <path d="M18 30 Q50 6 82 30" stroke="#fff" strokeWidth="3" opacity=".18" fill="none" strokeLinecap="round" />
        <circle cx="50" cy="50" r="14" fill="#FBF3EC" />
        <circle cx="50" cy="50" r="2" fill="#1B1116" />
      </g>
    </svg>
  )
}
