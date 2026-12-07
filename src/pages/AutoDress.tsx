import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { api, errorText } from '../api'
import { place, withDefaults } from '../body'
import { useItems } from '../data'
import { useDevice } from '../device'
import { ACC_KEYS, SLOTS, outfitIds, reconcile, reelPieces, shuffle, stepSlot, useOutfit, type Slot } from '../outfit'
import { judge } from '../rules'
import type { Item, Settings } from '../types'
import { BodyStage, Dressed } from '../ui/BodyStage'
import { Verdict } from '../ui/Verdict'
import { GearIcon, Record as Vinyl } from '../ui/icons'
import './closet.css'
import './autodress.css'

const LABEL: Record<Slot, string> = { tops: 'TOP', bottoms: 'BOTTOM', shoes: 'SHOES' }

/* The last frame of the Cher stills: today's outfit on my own photo, between the kiss-print panels. */
export default function AutoDress() {
  const device = useDevice()
  const navigate = useNavigate()
  const { items } = useItems()
  const [outfit, setOutfit] = useOutfit()
  const [photo, setPhoto] = useState<Settings['photo'] | null>(null)
  const [error, setError] = useState('')
  const [spinning, setSpinning] = useState(false)
  const [ready, setReady] = useState(false)
  const [active, setActive] = useState<Slot>('tops')
  const loads = useRef(0)
  const spinTimer = useRef<number>()
  const swipe = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    api.settings().then((s) => setPhoto(s.photo ?? undefined)).catch((e) => setError(errorText(e)))
  }, [])

  useEffect(() => {
    if (!items) return
    const next = reconcile(outfit, items)
    if (JSON.stringify(next) !== JSON.stringify(outfit)) setOutfit(next)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items])

  const all = useMemo(() => items ?? [], [items])
  const byId = useCallback((id: string | null) => (id ? all.find((it) => it.id === id) ?? null : null), [all])

  const placements = useMemo(() => {
    if (!photo?.points) return []
    const pick = Object.fromEntries(SLOTS.map((s) => [s, byId(outfit.pick[s])]))
    const acc = Object.fromEntries(ACC_KEYS.map((k) => [k, byId(outfit.acc[k])]))
    return place(photo.points, photo.aspect, pick, acc)
  }, [photo, outfit, byId])

  // "Getting you dressed…" until the photo and the first outfit have loaded (or 8 seconds pass).
  const firstCount = useRef<number | null>(null)
  if (firstCount.current === null && items && photo) firstCount.current = placements.length + 1
  const loaded = () => {
    loads.current++
    if (firstCount.current !== null && loads.current >= firstCount.current) setReady(true)
  }
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 8000)
    return () => window.clearTimeout(t)
  }, [])

  const flip = useCallback((slot: Slot, dir: number) => setOutfit((o) => stepSlot(o, all, slot, dir)), [all, setOutfit])

  const dressMe = useCallback(() => {
    if (spinning || !all.length) return
    setSpinning(true)
    const flick = window.setInterval(() => setOutfit((o) => shuffle(o, all)), 140)
    window.clearTimeout(spinTimer.current)
    spinTimer.current = window.setTimeout(() => {
      window.clearInterval(flick)
      setOutfit((o) => shuffle(o, all))
      setSpinning(false)
    }, 1000)
  }, [spinning, all, setOutfit])

  useEffect(() => () => window.clearTimeout(spinTimer.current), [])

  // Mac keyboard, as on the Closet: ↑ ↓ choose top, bottom or shoes, ← → flip, Space dresses, S saves.
  useEffect(() => {
    if (device !== 'desktop') return
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null
      if (t?.closest?.('input, textarea, select')) return
      if (e.key === ' ' && t?.closest?.('button, a')) return
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); flip(active, e.key === 'ArrowLeft' ? -1 : 1) }
      else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        e.preventDefault()
        const i = SLOTS.indexOf(active)
        setActive(SLOTS[(i + (e.key === 'ArrowUp' ? -1 : 1) + SLOTS.length) % SLOTS.length])
      } else if (e.key === ' ') { e.preventDefault(); dressMe() }
      else if (e.key.toLowerCase() === 's') navigate('/looks/save')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [device, active, flip, dressMe, navigate])

  if (photo === undefined || (photo && !photo.points)) return <Navigate to="/settings/photo" replace />

  // Swipe on the top half of my body to change the top, the lower half for bottoms, the feet for shoes.
  const slotAt = (yFrac: number): Slot => {
    const p = withDefaults(photo!.points!)
    if (yFrac < p.waist[1]) return 'tops'
    return yFrac < p.feet[1] - (p.feet[1] - p.waist[1]) * 0.18 ? 'bottoms' : 'shoes'
  }

  const verdict = judge(outfitIds(outfit).map(byId).filter((x): x is Item => !!x))
  const wide = device === 'desktop' || device === 'tablet-landscape'
  const back = <Link to="/" className="bevel poster ad-btn">BACK TO<br />CLOSET</Link>
  const dress = <button className="bevel cherry poster ad-btn ad-dress" onClick={dressMe} disabled={spinning}>DRESS<br />ME</button>
  const save = <Link to="/looks/save" className="bevel poster ad-btn ad-save">♥ SAVE LOOK</Link>

  return (
    <div className={`closet closet-${device} autodress`}>
      <div className="closet-window">
        {device !== 'desktop' && (
          <div className="closet-title">
            <span className="px">ANUSHKA'S WARDROBE · AUTO DRESS</span>
            <Link to="/settings" aria-label="Settings"><GearIcon /></Link>
          </div>
        )}

        <div className="ad-panel">
          <div className="ad-side kiss-paper">{wide && <div className="ad-side-btns">{back}</div>}</div>

          <div className="ad-centre">
            <div className="verdict-box" aria-live="polite">
              {spinning ? <Vinyl size={44} /> : <Verdict verdict={verdict} />}
            </div>

            <div className="ad-photo grain">
              {error && <div className="px label" style={{ margin: 'auto' }}>{error}</div>}
              {photo?.points && (
                <BodyStage image={photo.image} aspect={photo.aspect} onLoad={loaded} className={spinning ? 'spin' : ''}>
                  <Dressed placements={placements} onPieceLoad={loaded} />
                  <div
                    className="swipe-layer"
                    onPointerDown={(e) => { swipe.current = { x: e.clientX, y: e.clientY } }}
                    onPointerUp={(e) => {
                      const s = swipe.current
                      swipe.current = null
                      if (!s) return
                      const dx = e.clientX - s.x, dy = e.clientY - s.y
                      if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return
                      const r = e.currentTarget.getBoundingClientRect()
                      const slot = slotAt((s.y - r.top) / r.height)
                      setActive(slot)
                      flip(slot, dx < 0 ? 1 : -1)
                    }}
                    onPointerCancel={() => { swipe.current = null }}
                  />
                </BodyStage>
              )}
              {!ready && photo && (
                <div className="ad-loading">
                  <Vinyl size={70} />
                  <span className="script">Getting you dressed…</span>
                </div>
              )}
            </div>

            <div className="ad-reels">
              {SLOTS.map((s) => {
                const total = reelPieces(all, s, outfit.bottomsFilter).length
                return (
                  <div key={s} className={`ad-reel ${active === s && device === 'desktop' ? 'active' : ''}`}>
                    <button className="bevel ctl" disabled={total < 2} onClick={() => { setActive(s); flip(s, -1) }} aria-label={`Previous ${LABEL[s].toLowerCase()}`}>◀◀</button>
                    <span className="px">{LABEL[s]}</span>
                    <button className="bevel ctl" disabled={total < 2} onClick={() => { setActive(s); flip(s, 1) }} aria-label={`Next ${LABEL[s].toLowerCase()}`}>▶▶</button>
                  </div>
                )
              })}
            </div>
            <div className="px ad-tip">
              {device === 'desktop' ? '← → FLIP · ↑ ↓ PIECE · SPACE DRESS ME · S SAVE' : 'SWIPE ON YOUR TOP HALF OR LEGS TO FLIP'}
              {' · '}<Link to="/settings/photo">FIX MY DOTS</Link>
            </div>
          </div>

          <div className="ad-side kiss-paper">{wide && <div className="ad-side-btns">{dress}{save}</div>}</div>
        </div>

        {!wide && <div className="ad-btns">{back}{dress}{save}</div>}

        <div className="cat-strip">
          <Link to="/category/tops" className="px">TOPS</Link><i>·</i>
          <Link to="/category/bottoms" className="px">BOTTOMS</Link><i>·</i>
          <Link to="/category/shoes" className="px">SHOES</Link><i>·</i>
          <Link to="/category/accessories" className="px">ACC.</Link>
        </div>
      </div>
    </div>
  )
}
