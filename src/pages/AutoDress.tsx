import { Link } from 'react-router-dom'
import { Soon, Window } from '../ui/bits'

export default function AutoDress() {
  return (
    <div className="page">
      <Window title="AUTO DRESS" wide>
        <div className="kiss-paper" style={{ height: 380, borderRadius: 9, border: '2px solid var(--chrome-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="polaroid" style={{ width: 170 }}>
            <div className="shot script" style={{ aspectRatio: '1 / 1.6' }}>your photo, dressed</div>
          </div>
        </div>
        <div className="row">
          <button className="bevel cherry poster" style={{ flex: 1, height: 50, fontSize: 20 }}>DRESS ME</button>
          <Link to="/looks/save" className="bevel poster" style={{ flex: 1, height: 50, fontSize: 16 }}>♥ SAVE LOOK</Link>
        </div>
        <Link to="/settings/photo" className="px" style={{ color: 'var(--cherry)' }}>no photo yet? → set up my photo</Link>
        <Soon phase={7}>today's outfit and accessories snapped onto your own photo, collage style.</Soon>
      </Window>
    </div>
  )
}
