import type { Verdict as V } from '../rules'

/* The neon sign from the "love sick" pin: MATCH! glows violet, MIS-MATCH! flickers orange-red
   with a comic burst. The reason sits underneath in small pixel type. */
export function Verdict({ verdict }: { verdict: V | null }) {
  if (!verdict) return <div className="verdict px idle">— — —</div>
  if (verdict.match) {
    return (
      <div className="verdict-wrap" key="match">
        <div className="verdict px match">MATCH!</div>
      </div>
    )
  }
  return (
    <div className="verdict-wrap" key={verdict.reasons[0]}>
      <svg className="burst" viewBox="-50 -50 100 100" aria-hidden="true">
        <path d="M2.2 -31.9 L6.1 -13.7 L22.2 -23 L13.5 -6.6 L31.8 -3.3 L14.6 3.6 L26.5 17.9 L8.8 12.1 L8.8 30.8 L-1 15 L-13 29.2 L-10.4 10.8 L-28.8 14 L-14.9 1.6 L-31 -7.7 L-12.4 -8.4 L-18.8 -25.9 L-4.1 -14.4 Z" className="burst-star" stroke="#1B1116" strokeWidth="2.4" strokeLinejoin="round" />
        {[[-38, 8], [-30, -28], [36, -16], [30, 24], [-6, 38], [40, 2], [4, -40]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={1.2 + (i % 3) * 0.5} fill="#1B1116" opacity=".4" />
        ))}
        <text x="0" y="6" textAnchor="middle" fontFamily="'Bebas Neue', sans-serif" fontSize="16" fill="#C8102E" stroke="#1B1116" strokeWidth=".6" transform="rotate(-8)">UGH!</text>
      </svg>
      <div className="verdict px mismatch">MIS-MATCH!</div>
      <div className="px verdict-why">{verdict.reasons[0]}</div>
    </div>
  )
}
