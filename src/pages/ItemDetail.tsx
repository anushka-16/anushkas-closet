import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { api, errorText } from '../api'
import { CATEGORIES, findCategory } from '../catalog'
import { COLOURS, PATTERNS } from '../cutout'
import { deleteItem, updateItem, useItems } from '../data'
import type { Item, Look } from '../types'
import { Loading, Toast, Window } from '../ui/bits'
import './additem.css'
import './item.css'

/* Edit form for a piece: name, category, subcategory, colour, pattern, vibe. */
function EditPiece({ item, vibes, onDone }: { item: Item; vibes: string[]; onDone: (patch?: Partial<Item>) => void }) {
  const [draft, setDraft] = useState<Partial<Item>>({ ...item })
  const cat = findCategory(draft.category)
  const set = (patch: Partial<Item>) => setDraft((d) => ({ ...d, ...patch }))
  return (
    <div className="edit">
      <div className="px label">NAME</div>
      <input className="disp name-input" value={draft.name ?? ''} onChange={(e) => set({ name: e.target.value })} />
      <div className="px label">CATEGORY</div>
      <div className="chips">
        {CATEGORIES.map((c) => (
          <button key={c.key} className={`chip px ${draft.category === c.key ? 'on' : ''}`} onClick={() => set({ category: c.key, subcategory: c.subs[0]?.key })}>
            {c.label.toUpperCase()}
          </button>
        ))}
      </div>
      {cat && cat.subs.length > 0 && (
        <div className="chips">
          {cat.subs.map((s) => (
            <button key={s.key} className={`chip px ${draft.subcategory === s.key ? 'on' : ''}`} onClick={() => set({ subcategory: s.key })}>{s.label.toUpperCase()}</button>
          ))}
        </div>
      )}
      <div className="px label">COLOUR</div>
      <div className="swatches">
        {COLOURS.map((c) => (
          <button key={c.name} className={`swatch ${draft.colour === c.name ? 'on' : ''}`} style={{ background: c.hex }} onClick={() => set({ colour: c.name })} aria-label={c.name} title={c.name} />
        ))}
      </div>
      <div className="px label">PATTERN</div>
      <div className="chips">
        {PATTERNS.map((p) => <button key={p} className={`chip px ${draft.pattern === p ? 'on' : ''}`} onClick={() => set({ pattern: p })}>{p.toUpperCase()}</button>)}
      </div>
      {vibes.length > 0 && (
        <>
          <div className="px label">VIBE</div>
          <div className="chips">
            {vibes.map((v) => <button key={v} className={`chip px ${draft.vibe === v ? 'on' : ''}`} onClick={() => set({ vibe: draft.vibe === v ? undefined : v })}>{v}</button>)}
          </div>
        </>
      )}
      <div className="row">
        <button className="bevel cherry px btn" onClick={() => onDone({ name: draft.name?.trim() || item.name, category: draft.category, subcategory: cat?.subs.length ? draft.subcategory : undefined, colour: draft.colour, pattern: draft.pattern, vibe: draft.vibe })}>SAVE</button>
        <button className="bevel px btn" onClick={() => onDone()}>CANCEL</button>
      </div>
    </div>
  )
}

export default function ItemDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { items, error: loadError, reload } = useItems()
  const [tab, setTab] = useState<'detail' | 'recipe'>('detail')
  const [editing, setEditing] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const [note, setNote] = useState('')
  const [vibes, setVibes] = useState<string[]>([])
  const [looks, setLooks] = useState<Look[] | null>(null)
  const [error, setError] = useState('')

  const item = items?.find((it) => it.id === id)
  // Prev / next flips through pieces in the same category, like tracks on a record.
  const siblings = (items ?? []).filter((it) => it.category === item?.category)
  const index = siblings.findIndex((it) => it.id === id)

  useEffect(() => { setNote(item?.note ?? ''); setEditing(false); setConfirming(false); setTab('detail') }, [item?.id]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    api.settings().then((s) => setVibes(s.vibes)).catch(() => {})
    api.looks().then(setLooks).catch(() => setLooks([]))
  }, [])

  if (items === null) return <div className="page"><Loading error={loadError} retry={reload} /></div>
  if (!item) {
    return (
      <div className="page">
        <div className="empty">
          <div className="disp">That piece isn't here any more.</div>
          <Link to="/wardrobe" className="bevel px" style={{ padding: '12px 22px', fontSize: 16 }}>BACK TO WARDROBE</Link>
        </div>
      </div>
    )
  }

  const cat = findCategory(item.category)
  const subLabel = cat?.subs.find((s) => s.key === item.subcategory)?.label
  const step = (dir: number) => {
    if (siblings.length < 2) return
    navigate(`/item/${siblings[(index + dir + siblings.length) % siblings.length].id}`, { replace: true })
  }

  async function save(patch: Partial<Item>) {
    try { await updateItem(item!.id, patch) } catch (e) { setError(errorText(e)) }
  }

  async function remove() {
    try {
      await deleteItem(item!)
      navigate('/wardrobe', { replace: true })
    } catch (e) {
      setConfirming(false)
      setError(errorText(e))
    }
  }

  const recipeLook = looks?.find((l) => l.itemIds.includes(item.id))
  const recipeItems = recipeLook ? recipeLook.itemIds.map((i) => items.find((it) => it.id === i)).filter((x): x is Item => !!x) : []

  return (
    <div className="page">
      <Window title="NOW PLAYING" wide>
        <div className="chips">
          <button className={`chip px ${tab === 'detail' ? 'on' : ''}`} onClick={() => setTab('detail')}>DETAIL</button>
          <button className={`chip px ${tab === 'recipe' ? 'on' : ''}`} onClick={() => setTab('recipe')}>RECIPE</button>
        </div>

        {tab === 'detail' && (
          <div className="np">
            <div className="np-art">
              <img src={api.imageUrl(item.image)} alt={item.name} />
            </div>
            <div className="np-info">
              {editing ? (
                <EditPiece item={item} vibes={vibes} onDone={(patch) => { setEditing(false); if (patch) save(patch) }} />
              ) : (
                <>
                  <div className="np-title">
                    <div className="disp np-name">{item.name}</div>
                    <button
                      className={`fav ${item.favourite ? 'on' : ''}`}
                      onClick={() => save({ favourite: !item.favourite })}
                      aria-pressed={!!item.favourite}
                      aria-label={item.favourite ? 'Remove from favourites' : 'Add to favourites'}
                    >
                      {item.favourite ? '♥' : '♡'}
                    </button>
                  </div>
                  <div className="px label">{[cat?.label, subLabel, item.vibe].filter(Boolean).join(' · ').toUpperCase()}</div>
                  <div className="chips">
                    {item.colour && <span className="chip px">COLOUR: {item.colour.toUpperCase()}</span>}
                    {item.pattern && <span className="chip px">{item.pattern.toUpperCase()}</span>}
                  </div>

                  <div className="np-track"><span style={{ width: `${((index + 1) / Math.max(1, siblings.length)) * 100}%` }} /></div>
                  <div className="np-controls">
                    <button className="bevel ctl-lg" onClick={() => step(-1)} aria-label="Previous piece">◀◀</button>
                    <Link to={`/?wear=${item.id}`} className="bevel cherry ctl-lg play" aria-label="Dress me with this">▶</Link>
                    <button className="bevel ctl-lg" onClick={() => step(1)} aria-label="Next piece">▶▶</button>
                    <span className="px counter">{String(index + 1).padStart(2, '0')}/{String(siblings.length).padStart(2, '0')}</span>
                  </div>

                  <label className="px label" htmlFor="note">NOTES</label>
                  <textarea
                    id="note"
                    className="sticky note"
                    placeholder="scribble something…"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    onBlur={() => note !== (item.note ?? '') && save({ note })}
                  />

                  <div className="row">
                    <button className="bevel px btn" onClick={() => setEditing(true)}>EDIT</button>
                    <button className="bevel cherry px btn" onClick={() => setConfirming(true)}>DELETE</button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {tab === 'recipe' && (
          <div className="recipe-wrap">
            <div className="recipe">
              <div className="recipe-head poster"><span>OUTFIT RECIPE</span><span className="px">№ {String(index + 1).padStart(3, '0')}</span></div>
              <div className="script recipe-today">today's</div>
              <div className="poster recipe-title">OUTFIT</div>
              {recipeItems.length ? (
                <ol className="poster recipe-list">
                  {recipeItems.map((it) => <li key={it.id}>1 {it.name.toUpperCase()}</li>)}
                </ol>
              ) : (
                <div className="px recipe-empty">NOT IN A SAVED LOOK YET.<br />DRESS UP WITH IT AND HIT ♥ SAVE LOOK.</div>
              )}
              <Link to={`/?wear=${item.id}`} className="bevel px recipe-btn">{recipeItems.length ? 'WEAR THIS AGAIN' : 'DRESS ME WITH THIS'}</Link>
            </div>
          </div>
        )}
      </Window>

      {confirming && (
        <div className="confirm-veil" role="dialog" aria-modal="true">
          <div className="confirm">
            <div className="disp confirm-title">Delete this piece?</div>
            <div className="px label">“{item.name}” will be gone for good.</div>
            <div className="row">
              <button className="bevel px btn" onClick={() => setConfirming(false)}>CANCEL</button>
              <button className="bevel cherry px btn" onClick={remove}>DELETE</button>
            </div>
          </div>
        </div>
      )}
      {error && <Toast text={error} onDone={() => setError('')} />}
    </div>
  )
}
