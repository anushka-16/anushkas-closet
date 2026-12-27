import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CATEGORIES, findCategory } from '../catalog'
import { COLOURS } from '../cutout'
import { useItems } from '../data'
import { useDevice } from '../device'
import { Loading, PageHeader, Toast } from '../ui/bits'
import { HangingDried, WireFlowers } from '../ui/flowers'
import { PieceCard } from '../ui/PieceCard'

export default function Wardrobe() {
  const device = useDevice()
  const { items, error, reload, clearError } = useItems()
  const [filter, setFilter] = useState('all')
  const [sub, setSub] = useState('all')
  const [colour, setColour] = useState<string | null>(null)

  const category = findCategory(filter)
  const shown = (items ?? []).filter(
    (it) =>
      (filter === 'all' || it.category === filter) &&
      (sub === 'all' || it.subcategory === sub) &&
      (!colour || it.colour === colour),
  )
  const usedColours = COLOURS.filter((c) => items?.some((it) => it.colour === c.name))

  const grid = (
    <div className="grid">
      {shown.map((it) => <PieceCard key={it.id} item={it} />)}
    </div>
  )

  return (
    <>
      <PageHeader title="Wardrobe" right={items ? `${items.length} PIECE${items.length === 1 ? '' : 'S'}` : ''} />
      <div className="page">
        <div className="chips">
          {[{ key: 'all', label: 'ALL' }, ...CATEGORIES.map((c) => ({ key: c.key, label: c.key === 'accessories' ? 'ACC.' : c.label.toUpperCase() }))].map((f) => (
            <button key={f.key} className={`chip px ${filter === f.key ? 'on' : ''}`} onClick={() => { setFilter(f.key); setSub('all') }}>
              {f.label}
            </button>
          ))}
        </div>
        {category && category.subs.length > 0 && (
          <div className="chips sub-chips">
            {[{ key: 'all', label: 'All' }, ...category.subs].map((s) => (
              <button key={s.key} className={`chip px ${sub === s.key ? 'on' : ''}`} onClick={() => setSub(s.key)}>{s.label.toUpperCase()}</button>
            ))}
          </div>
        )}
        {usedColours.length > 0 && (
          <div className="row" style={{ flexWrap: 'wrap' }}>
            <span className="px label">COLOUR</span>
            {usedColours.map((c) => (
              <button
                key={c.name}
                className={`swatch ${colour === c.name ? 'on' : ''}`}
                style={{ background: c.hex }}
                onClick={() => setColour(colour === c.name ? null : c.name)}
                aria-label={c.name}
                title={c.name}
              />
            ))}
          </div>
        )}

        {items === null ? (
          <Loading error={error} retry={reload} />
        ) : items.length === 0 ? (
          <div className="empty">
            <div className="disp">Your wardrobe is empty.</div>
            <div className="script" style={{ fontSize: 22, color: 'var(--ink-dim)' }}>shoot your first piece on the floor</div>
            <Link to="/add" className="bevel cherry px" style={{ padding: '12px 22px', fontSize: 16 }}>+ ADD A PIECE</Link>
          </div>
        ) : shown.length === 0 ? (
          <div className="empty"><div className="disp">Nothing here yet.</div></div>
        ) : device === 'desktop' ? (
          <div className="wire-wall">
            <div className="wire">
              <WireFlowers />
              {grid}
            </div>
            <HangingDried />
          </div>
        ) : (
          grid
        )}
      </div>
      {error && items && <Toast text={error} onDone={clearError} />}
    </>
  )
}
