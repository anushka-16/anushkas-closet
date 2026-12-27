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
export function Record({ size = 120, spinning = true, spinUp }: { size?: number; spinning?: boolean; spinUp?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id="rec" cx="38%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#E8364F" />
          <stop offset="60%" stopColor="#C8102E" />
          <stop offset="100%" stopColor="#8C0A20" />
        </radialGradient>
      </defs>
      <g style={{ transformOrigin: '50px 50px', animation: !spinning ? 'none' : spinUp ? 'spin 1s cubic-bezier(.6,0,1,.6), spin .6s linear 1s infinite' : 'spin 1.6s linear infinite' }}>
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

/* The record that spins while DRESS ME shuffles: pink with hearts in light mode, black with red in dark. */
export function DressRecord({ size = 64 }: { size?: number }) {
  const heart = 'M0 3.4 C-5 -.4 -3.4 -4.4 0 -1.8 C3.4 -4.4 5 -.4 0 3.4 Z'
  return (
    <svg className="dress-record" width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <g className="spin-disc">
        <circle className="disc" cx="50" cy="50" r="46" />
        {[41, 24, 19].map((r) => <circle key={r} className="groove" cx="50" cy="50" r={r} />)}
        {Array.from({ length: 8 }, (_, i) => (
          <path key={i} className="heart" d={heart} transform={`rotate(${i * 45} 50 50) translate(50 17) scale(1.25)`} />
        ))}
        <circle className="label-disc" cx="50" cy="50" r="13" />
        <circle cx="50" cy="50" r="2.2" fill="#1B1116" />
      </g>
    </svg>
  )
}

/* The empty closet's corkboard: a bare butterfly in dark burgundy felt, after the butterfly-collage pin. */
export function Butterfly() {
  const wing = 'M3 88 C18 48 48 14 84 8 C100 5 108 16 105 32 C109 42 105 52 98 57 C99 68 93 76 85 79 C83 89 76 95 66 97 C60 100 56 101 52 102 C64 106 72 113 72 122 C78 129 77 138 70 143 C71 152 65 159 57 160 C55 169 47 174 39 172 C31 180 22 176 19 166 C11 150 5 130 3 108 Z'
  const pins: [number, number][] = [[-72, 34], [-34, 74], [-42, 138], [66, 30], [40, 80], [48, 132]]
  return (
    <svg className="butterfly" viewBox="-114 0 228 186" aria-hidden="true">
      <defs>
        <filter id="felt" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" />
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 .8  0 0 0 0 .8  0 0 0 .5 -.12" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
      </defs>
      {[1, -1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          <path d={wing} fill="#43161F" stroke="#260A10" strokeWidth="2.5" strokeLinejoin="round" />
          <path d={wing} fill="#fff" filter="url(#felt)" opacity=".35" />
        </g>
      ))}
      <rect x="-3.5" y="80" width="7" height="42" rx="3.5" fill="#1B070B" />
      {pins.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x + 0.8} cy={y + 1.6} r="4" fill="rgba(0,0,0,.45)" />
          <circle cx={x} cy={y} r="4" fill="#C8102E" />
          <circle cx={x - 1.2} cy={y - 1.3} r="1.2" fill="#fff" opacity=".6" />
        </g>
      ))}
    </svg>
  )
}
