import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api, errorText } from '../api'
import { COLOURS } from '../cutout'
import { useDevice } from '../device'
import type { Item } from '../types'
import { PageHeader, Soon, Toast } from '../ui/bits'

const FILTERS = ['all', 'tops', 'bottoms', 'shoes', 'accessories']

export default function Wardrobe() {
  const device = useDevice()
  const [items, setItems] = useState<Item[] | null>(null)
  const [filter, setFilter] = useState('all')
  const [colour, setColour] = useState<string | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api.items().then(setItems).catch((e) => { setItems([]); setError(errorText(e)) })
  }, [])

  const shown = (items ?? []).filter((it) => (filter === 'all' || it.category === filter) && (!colour || it.colour === colour))
  const usedColours = COLOURS.filter((c) => items?.some((it) => it.colour === c.name))

  const grid = (
    <div className="grid">
      {shown.map((it) => (
        <Link key={it.id} to={`/item/${it.id}`} className="polaroid" style={{ textDecoration: 'none' }}>
          <div className="shot filled"><img src={api.imageUrl(it.image)} alt="" loading="lazy" /></div>
          <div className="px name">{it.name}</div>
        </Link>
      ))}
    </div>
  )

  return (
    <>
      <PageHeader title="Wardrobe" right={items ? `${items.length} PIECE${items.length === 1 ? '' : 'S'}` : ''} />
      <div className="page">
        <div className="chips">
          {FILTERS.map((f) => (
            <button key={f} className={`chip px ${filter === f ? 'on' : ''}`} onClick={() => setFilter(f)}>
              {f === 'accessories' ? 'ACC.' : f.toUpperCase()}
            </button>
          ))}
        </div>
        {usedColours.length > 0 && (
          <div className="row" style={{ flexWrap: 'wrap' }}>
            <span className="px label">COLOUR</span>
            {usedColours.map((c) => (
              <button
                key={c.name}
                className={`swatch ${colour === c.name ? 'on' : ''}`}
                style={{ background: c.hex, width: 22, height: 22, borderRadius: '50%', border: 'none', cursor: 'pointer', boxShadow: colour === c.name ? '0 0 0 2px var(--bg), 0 0 0 4px var(--cherry)' : '0 0 0 1px rgba(0,0,0,.25)' }}
                onClick={() => setColour(colour === c.name ? null : c.name)}
                aria-label={c.name}
                title={c.name}
              />
            ))}
          </div>
        )}

        {items === null ? (
          <div className="px label">LOADING…</div>
        ) : items.length === 0 ? (
          <div className="empty">
            <div className="disp">Your wardrobe is empty.</div>
            <div className="script" style={{ fontSize: 22, color: 'var(--ink-dim)' }}>shoot your first piece on the floor</div>
            <Link to="/add" className="bevel cherry px" style={{ padding: '12px 22px', fontSize: 16 }}>+ ADD A PIECE</Link>
          </div>
        ) : shown.length === 0 ? (
          <div className="empty"><div className="disp">Nothing here yet.</div></div>
        ) : device === 'desktop' ? (
          <div className="wire">{grid}</div>
        ) : (
          grid
        )}
        <Soon phase={4}>item details, edit and delete, category pages, and flowers on the desktop wire grid.</Soon>
      </div>
      {error && <Toast text={error} onDone={() => setError('')} />}
    </>
  )
}
