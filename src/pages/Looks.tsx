import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHeader, Soon, Window } from '../ui/bits'
import './looks.css'

type Cover = 'mag' | 'album' | 'news'

/* The three cover styles a saved look can wear. */
export function CoverCard({ style, title }: { style: Cover; title: string }) {
  if (style === 'mag')
    return (
      <div className="cover cover-mag">
        <div className="disp masthead">VOGUE</div>
        <div className="disp cover-title">“{title}”</div>
      </div>
    )
  if (style === 'album')
    return (
      <div className="cover cover-album grain">
        <div className="poster masthead">{title.toUpperCase()}</div>
        <div className="px cover-title">TRACKLIST ON BACK</div>
      </div>
    )
  return (
    <div className="cover cover-news">
      <div className="black masthead">The Anushka Press</div>
      <div className="px edition">CLOSET EDITION</div>
      <div className="disp cover-title"><em>{title}</em></div>
    </div>
  )
}

export function Looks() {
  return (
    <>
      <PageHeader title="Looks" right="0 SAVED" />
      <div className="page">
        <div className="empty">
          <div className="disp">No looks saved yet.</div>
          <div className="script" style={{ fontSize: 22, color: 'var(--ink-dim)' }}>dress up, then hit ♥ save look</div>
          <Link to="/" className="bevel cherry px" style={{ padding: '12px 22px', fontSize: 16 }}>GO TO CLOSET</Link>
        </div>
        <div className="cover-wall">
          <CoverCard style="mag" title="Solo date" />
          <CoverCard style="album" title="Sunday brunch" />
          <CoverCard style="news" title="Life is better in red" />
        </div>
        <Soon phase={5}>your saved looks as a wall of magazine, album and newspaper covers.</Soon>
      </div>
    </>
  )
}

export function SaveLook() {
  const [style, setStyle] = useState<Cover>('mag')
  const [title, setTitle] = useState('')
  return (
    <div className="page">
      <Window title="SAVE LOOK">
        <div className="px label">PICK A COVER STYLE</div>
        <div className="cover-pick">
          {(['mag', 'album', 'news'] as Cover[]).map((s) => (
            <button key={s} className={`cover-opt ${style === s ? 'on' : ''}`} onClick={() => setStyle(s)}>
              <CoverCard style={s} title={title || 'Solo date'} />
            </button>
          ))}
        </div>
        <div className="px label">TITLE THIS LOOK</div>
        <input className="disp" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Solo date" style={{ fontSize: 20, fontWeight: 700, padding: '10px 12px', borderRadius: 8, border: '1px solid #D8C9BE' }} />
        <Link to="/looks" className="bevel cherry px" style={{ height: 48, fontSize: 16 }}>♥ SAVE TO LOOKS</Link>
      </Window>
    </div>
  )
}

export function LookDetail() {
  const [style, setStyle] = useState<Cover>('album')
  return (
    <div className="page">
      <Window title="LOOK DETAIL">
        <div className="chips" style={{ justifyContent: 'center' }}>
          {(['mag', 'album', 'news'] as Cover[]).map((s) => (
            <button key={s} className={`chip px ${style === s ? 'on' : ''}`} onClick={() => setStyle(s)}>
              {{ mag: 'MAGAZINE', album: 'ALBUM', news: 'NEWSPAPER' }[s]}
            </button>
          ))}
        </div>
        <div style={{ maxWidth: 320, width: '100%', alignSelf: 'center' }}>
          <CoverCard style={style} title="Solo date" />
        </div>
        <Link to="/" className="bevel cherry px" style={{ height: 46, fontSize: 15 }}>WEAR THIS AGAIN</Link>
        <Soon phase={5}>the real look, the album tracklist on the back, and loading it back into the Closet.</Soon>
      </Window>
    </div>
  )
}
