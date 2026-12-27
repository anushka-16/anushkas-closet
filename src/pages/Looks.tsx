import { useCallback, useEffect, useState, type CSSProperties } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { ApiError, api, errorText } from '../api'
import { useItems } from '../data'
import { reducedMotion } from '../motion'
import { outfitIds, setOutfit, useOutfit, wear } from '../outfit'
import type { CoverStyle, Item, Look } from '../types'
import { Loading, PageHeader, Toast, Window } from '../ui/bits'
import './looks.css'

const STYLE_NAMES: Record<CoverStyle, string> = { mag: 'MAGAZINE', album: 'ALBUM', news: 'NEWSPAPER' }

/* The outfit as a little collage: top over bottom, shoes underneath, accessories floating beside. */
export function Collage({ pieces }: { pieces: Item[] }) {
  const main = ['tops', 'bottoms', 'shoes'].map((c) => pieces.find((p) => p.category === c)).filter((x): x is Item => !!x)
  const acc = pieces.filter((p) => p.category === 'accessories')
  return (
    <div className="collage">
      <div className="collage-main">
        {main.map((p) => <img key={p.id} src={api.imageUrl(p.image)} alt="" className={`c-${p.category}`} />)}
      </div>
      {acc.length > 0 && (
        <div className="collage-acc">
          {acc.map((p) => <img key={p.id} src={api.imageUrl(p.image)} alt="" />)}
        </div>
      )}
    </div>
  )
}

/* A saved look wears one of three covers. */
export function CoverCard({ style, title, pieces, date }: { style: CoverStyle; title: string; pieces: Item[]; date?: string }) {
  const when = date ? new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).toUpperCase() : ''
  if (style === 'mag')
    return (
      <div className="cover cover-mag">
        <div className="disp masthead">CLOSET</div>
        <Collage pieces={pieces} />
        <div className="disp cover-title">“{title}”</div>
      </div>
    )
  if (style === 'album')
    return (
      <div className="cover cover-album grain">
        <div className="poster masthead">{title.toUpperCase()}</div>
        <Collage pieces={pieces} />
        <div className="px cover-title">{pieces.length} TRACKS</div>
      </div>
    )
  return (
    <div className="cover cover-news">
      <div className="black masthead">The Anushka Press</div>
      <div className="px edition">{when || 'CLOSET EDITION'}</div>
      <div className="disp cover-title"><em>{title}</em></div>
      <Collage pieces={pieces} />
    </div>
  )
}

function piecesOf(ids: string[], items: Item[]) {
  return ids.map((id) => items.find((it) => it.id === id)).filter((x): x is Item => !!x)
}

export function Looks() {
  const navigate = useNavigate()
  const justSaved = (useLocation().state as { saved?: boolean } | null)?.saved
  const { items, error: itemsError, reload } = useItems()
  const [looks, setLooks] = useState<Look[] | null>(null)
  const [error, setError] = useState('')
  const load = useCallback(() => {
    setError('')
    api.looks().then(setLooks).catch((e) => setError(errorText(e, 'load')))
  }, [])
  useEffect(load, [load])

  return (
    <>
      <PageHeader title="Looks" right={looks ? `${looks.length} SAVED` : ''} />
      <div className="page">
        {looks === null || items === null ? (
          <Loading error={error || (items ? '' : itemsError)} retry={() => { load(); reload() }} />
        ) : looks.length === 0 ? (
          <div className="empty">
            <div className="disp">No looks saved yet.</div>
            <div className="script" style={{ fontSize: 22, color: 'var(--ink-dim)' }}>dress up, then hit ♥ save look</div>
            <Link to="/" className="bevel cherry px" style={{ padding: '12px 22px', fontSize: 16 }}>GO TO CLOSET</Link>
          </div>
        ) : (
          <div className="cover-wall">
            {looks.map((l, i) => (
              <Link key={l.id} to={`/looks/${l.id}`} className="cover-link" style={{ transform: `rotate(${[-2, 1.5, -1, 2][i % 4]}deg)` }}>
                <CoverCard style={l.cover} title={l.title} pieces={piecesOf(l.itemIds, items)} date={l.createdAt} />
              </Link>
            ))}
          </div>
        )}
      </div>
      {justSaved && <Toast text="♥ SAVED TO LOOKS" onDone={() => navigate('/looks', { replace: true, state: null })} />}
    </>
  )
}

/* The outfit drops onto its cover, gets a strip of red tape, then flies to the Looks tab. */
function SavedMoment({ look, pieces, onDone }: { look: Look; pieces: Item[]; onDone: () => void }) {
  const [to] = useState(() => {
    const tab = document.querySelector('nav a[href="/looks"]')?.getBoundingClientRect()
    if (!tab) return { x: 0, y: 0 }
    return { x: tab.left + tab.width / 2 - innerWidth / 2, y: tab.top + tab.height / 2 - innerHeight / 2 }
  })
  useEffect(() => {
    const t = window.setTimeout(onDone, 2000)
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <div className="saved-moment" aria-hidden="true">
      <div className="saved-fly" style={{ '--tx': `${to.x}px`, '--ty': `${to.y}px` } as CSSProperties}>
        <CoverCard style={look.cover} title={look.title} pieces={pieces} date={look.createdAt} />
        <i className="tape" />
      </div>
    </div>
  )
}

export function SaveLook() {
  const navigate = useNavigate()
  const { items, error: itemsError, reload } = useItems()
  const [outfit] = useOutfit()
  const [saved, setSaved] = useState<Look | null>(null)
  const [style, setStyle] = useState<CoverStyle>('mag')
  const [title, setTitle] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const pieces = piecesOf(outfitIds(outfit), items ?? [])

  const toLooks = () => navigate('/looks', { replace: true, state: { saved: true } })

  async function save() {
    setSaving(true)
    try {
      const look = await api.addLook({ title: title.trim() || 'Untitled look', cover: style, itemIds: pieces.map((p) => p.id) })
      if (reducedMotion()) toLooks()
      else setSaved(look)
    } catch (e) {
      setError(errorText(e))
      setSaving(false)
    }
  }

  return (
    <div className="page">
      <Window title="SAVE LOOK">
        {items === null ? (
          <Loading error={itemsError} retry={reload} />
        ) : pieces.length === 0 ? (
          <div className="empty">
            <div className="disp">Nothing on yet.</div>
            <Link to="/" className="bevel cherry px" style={{ padding: '12px 22px', fontSize: 16 }}>GO DRESS UP</Link>
          </div>
        ) : (
          <>
            <div className="px label">PICK A COVER STYLE</div>
            <div className="cover-pick">
              {(['mag', 'album', 'news'] as CoverStyle[]).map((s) => (
                <button key={s} className={`cover-opt ${style === s ? 'on' : ''}`} onClick={() => setStyle(s)} aria-label={STYLE_NAMES[s]}>
                  <CoverCard style={s} title={title || 'Solo date'} pieces={pieces} />
                  <div className="px opt-name">{STYLE_NAMES[s]}</div>
                </button>
              ))}
            </div>
            <div className="px label">TITLE THIS LOOK</div>
            <input className="disp name-input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Solo date" maxLength={40} />
            <button className="bevel cherry px btn" style={{ flex: 'none' }} disabled={saving} onClick={save}>{saving ? 'SAVING…' : '♥ SAVE TO LOOKS'}</button>
          </>
        )}
      </Window>
      {saved && <SavedMoment look={saved} pieces={pieces} onDone={toLooks} />}
      {error && <Toast text={error} onDone={() => setError('')} />}
    </div>
  )
}

export function LookDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { items, error: itemsError, reload } = useItems()
  const [look, setLook] = useState<Look | null | undefined>(undefined)
  const [style, setStyle] = useState<CoverStyle>('mag')
  const [flipped, setFlipped] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const [error, setError] = useState('')

  const [loadError, setLoadError] = useState('')
  const load = useCallback(() => {
    if (!id) return
    setLoadError('')
    api.look(id).then((l) => { setLook(l); setStyle(l.cover) }).catch((e) => {
      if (e instanceof ApiError && e.status === 404) setLook(null)
      else setLoadError(errorText(e, 'load'))
    })
  }, [id])
  useEffect(load, [load])

  if (look === undefined || items === null) {
    return <div className="page"><Loading error={loadError || (items ? '' : itemsError)} retry={() => { load(); reload() }} /></div>
  }
  if (look === null) {
    return (
      <div className="page">
        <div className="empty">
          <div className="disp">That look isn't here any more.</div>
          <Link to="/looks" className="bevel px" style={{ padding: '12px 22px', fontSize: 16 }}>BACK TO LOOKS</Link>
        </div>
      </div>
    )
  }

  const pieces = piecesOf(look.itemIds, items)
  const missing = look.itemIds.length - pieces.length

  function wearAgain() {
    setOutfit((o) => {
      const cleared = { ...o, acc: { bangles: null, earrings: null, necklaces: null, 'hair-clips': null } }
      return pieces.reduce(wear, cleared)
    })
    navigate('/')
  }

  async function remove() {
    try {
      await api.deleteLook(look!.id)
      navigate('/looks', { replace: true })
    } catch (e) {
      setConfirming(false)
      setError(errorText(e))
    }
  }

  return (
    <div className="page">
      <Window title="LOOK DETAIL">
        <div className="chips" style={{ justifyContent: 'center' }}>
          {(['mag', 'album', 'news'] as CoverStyle[]).map((s) => (
            <button key={s} className={`chip px ${style === s ? 'on' : ''}`} onClick={() => { setStyle(s); setFlipped(false) }}>{STYLE_NAMES[s]}</button>
          ))}
        </div>

        <div className="detail-cover">
          {style === 'album' && flipped ? (
            <button className="cover cover-album cover-back" onClick={() => setFlipped(false)}>
              <div className="poster masthead">TRACKLIST</div>
              <ol className="px tracklist">
                {pieces.map((p) => <li key={p.id}>{p.name}</li>)}
              </ol>
              <div className="px cover-title">TAP TO FLIP BACK</div>
            </button>
          ) : (
            <button className="plain cover-btn" onClick={() => style === 'album' && setFlipped(true)} aria-label={style === 'album' ? 'Flip for tracklist' : look.title}>
              <CoverCard style={style} title={look.title} pieces={pieces} date={look.createdAt} />
            </button>
          )}
          {style === 'album' && !flipped && <div className="px label" style={{ textAlign: 'center' }}>TAP THE COVER FOR THE TRACKLIST</div>}
        </div>

        {missing > 0 && <div className="px label" style={{ textAlign: 'center' }}>{missing} PIECE{missing > 1 ? 'S' : ''} FROM THIS LOOK {missing > 1 ? 'WERE' : 'WAS'} DELETED</div>}
        {style !== look.cover && (
          <button className="bevel px btn" style={{ flex: 'none' }} onClick={() => api.updateLook(look.id, { cover: style }).then(setLook).catch((e) => setError(errorText(e)))}>
            MAKE {STYLE_NAMES[style]} THE COVER
          </button>
        )}
        <div className="row">
          <button className="bevel cherry px btn" onClick={wearAgain} disabled={!pieces.length}>WEAR THIS AGAIN</button>
          <button className="bevel px btn" onClick={() => setConfirming(true)}>DELETE</button>
        </div>
      </Window>

      {confirming && (
        <div className="confirm-veil" role="dialog" aria-modal="true">
          <div className="confirm">
            <div className="disp confirm-title">Delete this look?</div>
            <div className="px label">“{look.title}” goes, your pieces stay.</div>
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
