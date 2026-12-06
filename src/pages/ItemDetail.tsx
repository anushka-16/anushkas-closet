import { Link } from 'react-router-dom'
import { Soon, Window } from '../ui/bits'

export default function ItemDetail() {
  return (
    <div className="page">
      <Window title="NOW PLAYING">
        <div className="polaroid" style={{ alignSelf: 'center', width: 200 }}><div className="shot script">piece</div></div>
        <div className="disp" style={{ fontSize: 28, fontWeight: 700 }}>Piece name</div>
        <div className="px label">CATEGORY · VIBE</div>
        <div style={{ height: 6, borderRadius: 3, background: '#EADFE0' }} />
        <textarea className="sticky" placeholder="scribble something…" style={{ fontSize: 19, padding: 10, height: 64, resize: 'none' }} />
        <div className="row">
          <button className="bevel px" style={{ flex: 1, height: 44 }}>EDIT</button>
          <button className="bevel cherry px" style={{ flex: 1, height: 44 }}>DELETE</button>
        </div>
        <Link to="/" className="px" style={{ color: 'var(--cherry)' }}>▸ dress me with this</Link>
        <Soon phase={4}>the real piece, edit, delete and the outfit recipe card.</Soon>
      </Window>
    </div>
  )
}
