// Fresh and dried flowers for the desktop wire-grid wall, after the clipped-photo-wall pin:
// pink gerberas, white daisies and green sprigs tucked into the grid, dried flowers hanging below.

function Gerbera({ size = 46 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="-25 -25 50 50" aria-hidden="true">
      {Array.from({ length: 16 }, (_, i) => (
        <ellipse key={i} cx="0" cy="-14" rx="3.6" ry="10" fill="#E8A0B0" transform={`rotate(${i * 22.5})`} />
      ))}
      {Array.from({ length: 16 }, (_, i) => (
        <ellipse key={`b${i}`} cx="0" cy="-9" rx="2.4" ry="6" fill="#F3B7C4" transform={`rotate(${i * 22.5 + 11})`} />
      ))}
      <circle r="6.5" fill="#3A2A1E" />
      <circle r="3.2" fill="#5A4030" />
    </svg>
  )
}

function Daisy({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="-20 -20 40 40" aria-hidden="true">
      {Array.from({ length: 14 }, (_, i) => (
        <ellipse key={i} cx="0" cy="-10" rx="2.8" ry="8" fill="#FFFFFF" stroke="#E8DED4" strokeWidth=".5" transform={`rotate(${i * (360 / 14)})`} />
      ))}
      <circle r="5" className="daisy-eye" />
    </svg>
  )
}

function Sprig({ size = 54, flip = false }: { size?: number; flip?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" aria-hidden="true" style={{ transform: flip ? 'scaleX(-1)' : undefined }}>
      <path d="M8 56 Q26 34 52 6" stroke="#6E8550" strokeWidth="1.8" fill="none" />
      {[0.2, 0.38, 0.56, 0.74].map((t, i) => {
        const x = 8 + 44 * t, y = 56 - 50 * t
        return (
          <g key={i}>
            <ellipse cx={x - 5} cy={y - 2} rx="6" ry="2.6" fill="#7E9A5E" transform={`rotate(-40 ${x - 5} ${y - 2})`} />
            <ellipse cx={x + 4} cy={y + 3} rx="6" ry="2.6" fill="#6E8550" transform={`rotate(20 ${x + 4} ${y + 3})`} />
          </g>
        )
      })}
    </svg>
  )
}

function DriedHanging({ x, drop, tint, delay }: { x: string; drop: number; tint: string; delay: number }) {
  return (
    <div className="dried" style={{ left: x, animationDelay: `${delay}s` }}>
      <div className="thread" style={{ height: drop }} />
      <svg width="30" height="44" viewBox="-15 0 30 44" aria-hidden="true">
        <path d="M0 0 L0 18" stroke="#8A9A72" strokeWidth="1.4" />
        {[0, 72, 144, 216, 288].map((r) => (
          <ellipse key={r} cx="0" cy="-6" rx="4" ry="6.4" fill={tint} transform={`translate(0 28) rotate(${r})`} />
        ))}
        <circle cx="0" cy="28" r="2.6" fill="#7A6450" />
      </svg>
    </div>
  )
}

/* Positions are percentages so the flowers sit in the grid at any window size. */
export function WireFlowers() {
  return (
    <div className="flowers" aria-hidden="true">
      <span style={{ left: '-1%', top: '2%', transform: 'rotate(-12deg)' }}><Gerbera size={73} /></span>
      <span style={{ left: '3%', top: '9%' }}><Sprig size={70} /></span>
      <span style={{ right: '1%', top: '4%' }}><Daisy size={48} /></span>
      <span style={{ right: '4%', top: '0%', transform: 'rotate(20deg)' }}><Sprig size={64} flip /></span>
      <span style={{ left: '46%', top: '-3%' }}><Daisy size={39} /></span>
      <span style={{ right: '-1%', top: '48%', transform: 'rotate(8deg)' }}><Gerbera size={62} /></span>
      <span style={{ left: '-1%', top: '55%' }}><Daisy size={42} /></span>
      <span style={{ left: '1%', top: '60%', transform: 'rotate(-30deg)' }}><Sprig size={62} /></span>
    </div>
  )
}

export function HangingDried() {
  return (
    <div className="dried-row" aria-hidden="true">
      <DriedHanging x="10%" drop={40} tint="#C9A6A6" delay={0} />
      <DriedHanging x="31%" drop={62} tint="#D8BFAE" delay={0.4} />
      <DriedHanging x="56%" drop={30} tint="#B8A6C9" delay={0.8} />
      <DriedHanging x="78%" drop={54} tint="#D8BFAE" delay={0.2} />
    </div>
  )
}
