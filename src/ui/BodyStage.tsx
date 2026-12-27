import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { api } from '../api'
import type { Placement } from '../body'
import type { Reel } from '../dressme'

/* My photo fitted inside its column at the right proportions. Anything inside is laid out
   in percentages of the photo, so body points and pieces line up at every screen size. */
export function BodyStage({ image, aspect, children, onLoad, className = '' }: {
  image: string
  aspect: number
  children?: ReactNode
  onLoad?: () => void
  className?: string
}) {
  const wrap = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState<{ w: number; h: number } | null>(null)

  useLayoutEffect(() => {
    const el = wrap.current
    if (!el) return
    const fit = () => {
      const W = el.clientWidth, H = el.clientHeight
      if (!W || !H) return
      setSize(W / H > aspect ? { w: H * aspect, h: H } : { w: W, h: W / aspect })
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [aspect])

  return (
    <div ref={wrap} className={`body-stage ${className}`}>
      {size && (
        <div className="body" style={{ width: size.w, height: size.h }}>
          <img className="body-photo" src={image.startsWith('blob:') ? image : api.imageUrl(image)} alt="" draggable={false} onLoad={onLoad} onError={onLoad} />
          {children}
        </div>
      )}
    </div>
  )
}

const pct = (v: number) => `${v * 100}%`

/* One cut-out on the body, fitted inside its box. Earrings show one of the pair on each ear. */
function Worn({ p, rolling, onLoad }: { p: Placement; rolling: boolean; onLoad?: () => void }) {
  const [wide, setWide] = useState(false)
  const halfOfPair = p.half && wide
  return (
    <div
      className={`worn worn-${p.anchor} ${halfOfPair ? `half half-${p.half}` : ''} ${rolling ? 'rolling' : ''}`}
      style={{ left: pct(p.x), top: pct(p.y), width: pct(p.w), height: pct(p.h), zIndex: p.z }}
    >
      <img
        src={api.imageUrl(p.item.image)}
        alt=""
        draggable={false}
        onLoad={(e) => {
          const img = e.currentTarget
          setWide(img.naturalWidth / img.naturalHeight > 1.3)
          onLoad?.()
        }}
        onError={onLoad}
      />
    </div>
  )
}

export function Dressed({ placements, rolling, onPieceLoad }: { placements: Placement[]; rolling: Reel[]; onPieceLoad?: () => void }) {
  const reelOf = (p: Placement): Reel => (p.item.category === 'accessories' ? 'accessories' : p.item.category)
  return (
    <>
      {placements.map((p) => <Worn key={`${p.key}-${p.item.id}`} p={p} rolling={rolling.includes(reelOf(p))} onLoad={onPieceLoad} />)}
    </>
  )
}
