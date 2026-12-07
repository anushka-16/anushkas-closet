import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { api } from '../api'
import { ACCESSORY_TABS } from '../catalog'
import { useItems } from '../data'
import { useDevice } from '../device'
import { ACC_KEYS, outfitIds, reconcile, reelPieces, shuffle, useOutfit, wear, type AccKey, type Outfit, type Slot } from '../outfit'
import { judge } from '../rules'
import type { Item } from '../types'
import { Verdict } from '../ui/Verdict'
import { Cherry, GearIcon, Record as Vinyl } from '../ui/icons'
import './closet.css'

type ReelKey = Slot | 'accessories'
const ORDER: ReelKey[] = ['tops', 'bottoms', 'shoes', 'accessories']
const pad = (n: number) => String(n).padStart(2, '0')

/* One reel: label, music-player controls, cherry lock, and the cut-out in a fixed frame. */
function Reel(props: {
  label: string
  piece: Item | null
  index: number          // 0-based, -1 for "none"
  total: number
  locked: boolean
  active: boolean
  spinning: boolean
  emptyText: string
  noneAllowed?: boolean
  onStep: (dir: number) => void
  onLock: () => void
  onFocus: () => void
  children?: ReactNode
}) {
  const { label, piece, index, total, locked, active, spinning, emptyText, noneAllowed } = props
  const lower = label.toLowerCase()
  return (
    <div className={`reel ${active ? 'active' : ''}`} onPointerDown={props.onFocus}>
      <div className="reel-head">
        <span className="px reel-label">{label}</span>
        <div className="reel-controls">
          <button className="bevel ctl" onClick={() => props.onStep(-1)} disabled={total === 0} aria-label={`Previous ${lower}`}>◀◀</button>
          <span className="px counter">{total === 0 ? '—/00' : index < 0 ? `—/${pad(total)}` : `${pad(index + 1)}/${pad(total)}`}</span>
          <button className="bevel ctl" onClick={() => props.onStep(1)} disabled={total === 0} aria-label={`Next ${lower}`}>▶▶</button>
          <button className={`lock ${locked ? 'on' : ''}`} onClick={props.onLock} aria-pressed={locked} aria-label={locked ? `Unlock ${lower}` : `Lock ${lower}`}>
            <Cherry size={18} color={locked ? 'var(--cherry)' : 'var(--ink-dim)'} />
          </button>
        </div>
      </div>
      {props.children}
      <div className={`reel-frame ${spinning && !locked ? 'spin' : ''}`}>
        {piece ? (
          <Link to={`/item/${piece.id}`} className="reel-piece" aria-label={piece.name}>
            <img src={api.imageUrl(piece.image)} alt="" />
          </Link>
        ) : total === 0 ? (
          <Link to="/add" className="script reel-empty">{emptyText}</Link>
        ) : noneAllowed ? (
          <span className="script reel-empty">none</span>
        ) : null}
      </div>
      {piece && <div className="px reel-name">{piece.name}</div>}
    </div>
  )
}

/* First run: a bare corkboard and one button. */
function EmptyCloset() {
  return (
    <div className="empty-closet kiss-paper">
      <div className="empty-card">
        <div className="disp">Your closet is giving… nothing.</div>
        <div className="corkboard" aria-hidden="true">
          <span className="pin" style={{ left: '22%', top: '24%' }} />
          <span className="pin" style={{ left: '70%', top: '30%' }} />
          <span className="pin" style={{ left: '46%', top: '72%' }} />
        </div>
        <div className="sticky" style={{ padding: '10px 16px', fontSize: 22, textAlign: 'center' }}>add your first piece<br />and watch it pin itself up</div>
        <Link to="/add" className="bevel cherry px" style={{ padding: '14px 26px', fontSize: 17 }}>+ ADD YOUR FIRST PIECE</Link>
      </div>
    </div>
  )
}

export default function Closet() {
  const device = useDevice()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const { items } = useItems()
  const [outfit, setOutfit] = useOutfit()
  const [accTab, setAccTab] = useState<AccKey>('bangles')
  const [active, setActive] = useState<ReelKey>('tops')
  const [spinning, setSpinning] = useState(false)
  const spinTimer = useRef<number>()

  // Keep the outfit in step with what's stored, and honour "dress me with this".
  useEffect(() => {
    if (!items) return
    let next = reconcile(outfit, items)
    const wearId = params.get('wear')
    const piece = wearId ? items.find((it) => it.id === wearId) : undefined
    if (piece) {
      next = wear(next, piece)
      if (piece.category === 'accessories') setAccTab(piece.subcategory as AccKey)
      setParams({}, { replace: true })
    }
    if (JSON.stringify(next) !== JSON.stringify(outfit)) setOutfit(next)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, params])

  const all = items ?? []
  const byId = (id: string | null) => (id ? all.find((it) => it.id === id) ?? null : null)

  const step = useCallback((key: ReelKey, dir: number) => {
    setOutfit((o) => {
      if (key === 'accessories') {
        const pool = reelPieces(all, accTab)
        if (!pool.length) return o
        const i = pool.findIndex((it) => it.id === o.acc[accTab])
        // Cycles through the pieces and "none".
        const n = ((i + 1 + dir) % (pool.length + 1) + pool.length + 1) % (pool.length + 1) - 1
        return { ...o, acc: { ...o.acc, [accTab]: n < 0 ? null : pool[n].id } }
      }
      const pool = reelPieces(all, key, o.bottomsFilter)
      if (!pool.length) return o
      const i = Math.max(0, pool.findIndex((it) => it.id === o.pick[key]))
      return { ...o, pick: { ...o.pick, [key]: pool[(i + dir + pool.length) % pool.length].id } }
    })
  }, [all, accTab, setOutfit])

  const toggleLock = (key: Slot | AccKey) => setOutfit((o) => ({ ...o, locked: { ...o.locked, [key]: !o.locked[key] } }))

  const dressMe = useCallback(() => {
    if (spinning || !all.length) return
    setSpinning(true)
    // Flick through pieces like a slot of records, then land.
    const flick = window.setInterval(() => setOutfit((o) => shuffle(o, all)), 110)
    window.clearTimeout(spinTimer.current)
    spinTimer.current = window.setTimeout(() => {
      window.clearInterval(flick)
      setOutfit((o) => shuffle(o, all))
      setSpinning(false)
    }, 1000)
  }, [spinning, all, setOutfit])

  useEffect(() => () => window.clearTimeout(spinTimer.current), [])

  // Mac keyboard: arrows flip the active reel, up/down change reel, Space runs Dress me, S saves the look.
  useEffect(() => {
    if (device !== 'desktop') return
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null
      if (t?.closest?.('input, textarea, select')) return
      if (e.key === ' ' && t?.closest?.('button, a')) return // Space already presses the focused button
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); step(active, e.key === 'ArrowLeft' ? -1 : 1) }
      else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        e.preventDefault()
        const i = ORDER.indexOf(active)
        setActive(ORDER[(i + (e.key === 'ArrowUp' ? -1 : 1) + ORDER.length) % ORDER.length])
      } else if (e.key === ' ') { e.preventDefault(); dressMe() }
      else if (e.key.toLowerCase() === 's') navigate('/looks/save')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [device, active, step, dressMe, navigate])

  if (items && items.length === 0) return <EmptyCloset />

  const slotReel = (slot: Slot, label: string, emptyText: string, children?: ReactNode) => {
    const pool = reelPieces(all, slot, outfit.bottomsFilter)
    const piece = byId(outfit.pick[slot])
    return (
      <Reel
        label={label}
        piece={piece}
        index={pool.findIndex((it) => it.id === piece?.id)}
        total={pool.length}
        locked={!!outfit.locked[slot]}
        active={active === slot && device === 'desktop'}
        spinning={spinning}
        emptyText={emptyText}
        onStep={(d) => step(slot, d)}
        onLock={() => toggleLock(slot)}
        onFocus={() => setActive(slot)}
      >
        {children}
      </Reel>
    )
  }

  const accPool = reelPieces(all, accTab)
  const accPiece = byId(outfit.acc[accTab])
  const worn = ACC_KEYS.map((k) => byId(outfit.acc[k])).filter((x): x is Item => !!x)
  const verdict = judge(outfitIds(outfit).map(byId).filter((x): x is Item => !!x))

  return (
    <div className={`closet closet-${device}`}>
      <div className="closet-window">
        {device !== 'desktop' && (
          <div className="closet-title">
            <span className="px">ANUSHKA'S WARDROBE</span>
            <Link to="/settings" aria-label="Settings"><GearIcon /></Link>
          </div>
        )}

        <div className="closet-panel">
          <div className="kiss-strip kiss-paper" aria-hidden="true" />
          <div className="reels">
            {slotReel('tops', 'TOPS', '+ add a top')}
            {slotReel('bottoms', 'BOTTOMS', '+ add a skirt or jeans',
              <div className="mini-tabs">
                {(['all', 'skirts', 'jeans'] as Outfit['bottomsFilter'][]).map((k) => (
                  <button key={k} className={`px ${outfit.bottomsFilter === k ? 'on' : ''}`} onClick={() => setOutfit((o) => reconcile({ ...o, bottomsFilter: k }, all))}>
                    {k.toUpperCase()}
                  </button>
                ))}
              </div>,
            )}
            {slotReel('shoes', 'SHOES', '+ add shoes')}
            <Reel
              label="ACCESSORIES"
              piece={accPiece}
              index={accPool.findIndex((it) => it.id === accPiece?.id)}
              total={accPool.length}
              locked={!!outfit.locked[accTab]}
              active={active === 'accessories' && device === 'desktop'}
              spinning={spinning}
              emptyText={`+ add ${ACCESSORY_TABS.find((t) => t.key === accTab)?.label.toLowerCase()}`}
              noneAllowed
              onStep={(d) => step('accessories', d)}
              onLock={() => toggleLock(accTab)}
              onFocus={() => setActive('accessories')}
            >
              <div className="mini-tabs">
                {ACCESSORY_TABS.map((t) => (
                  <button key={t.key} className={`px ${accTab === t.key ? 'on' : ''} ${outfit.acc[t.key as AccKey] ? 'worn' : ''}`} onClick={() => setAccTab(t.key as AccKey)}>
                    {t.label}
                  </button>
                ))}
              </div>
            </Reel>
            {worn.length > 0 && (
              <div className="wearing">
                <span className="px label">WEARING</span>
                {worn.map((it) => <img key={it.id} src={api.imageUrl(it.image)} alt={it.name} title={it.name} />)}
              </div>
            )}
          </div>
          <div className="kiss-strip kiss-paper" aria-hidden="true" />

          <aside className="closet-side">
            <div className="verdict-box" aria-live="polite">
              {spinning ? <Vinyl size={64} /> : <Verdict verdict={verdict} />}
            </div>
            <button className="bevel cherry poster dress-me" onClick={dressMe} disabled={spinning}>DRESS ME</button>
            <div className="row">
              <Link to="/auto-dress" className="bevel poster side-btn">AUTO DRESS</Link>
              <Link to="/looks/save" className="bevel poster side-btn">♥ SAVE LOOK</Link>
            </div>
            {device === 'desktop' && <div className="px keys">← → FLIP · ↑ ↓ REEL · SPACE DRESS ME · S SAVE</div>}
          </aside>
        </div>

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
