import { Link } from 'react-router-dom'
import { useTheme } from '../theme'
import { Soon, Window } from '../ui/bits'
import { lock } from './Unlock'

export function Settings() {
  const [theme, setTheme] = useTheme()
  return (
    <div className="page">
      <Window title="SETTINGS">
        <div className="px label">APPEARANCE</div>
        <div className="row">
          <button className={`bevel px ${theme === 'light' ? 'cherry' : ''}`} style={{ flex: 1, height: 42 }} onClick={() => setTheme('light')}>☀ LIGHT</button>
          <button className={`bevel px ${theme === 'dark' ? 'cherry' : ''}`} style={{ flex: 1, height: 42 }} onClick={() => setTheme('dark')}>☾ DARK (BURGUNDY)</button>
        </div>
        <div className="px label">MY VIBE TAGS</div>
        <div className="chips">
          {['Date night', 'College', 'Going out', 'Weekend'].map((v) => <span key={v} className="chip px">{v}</span>)}
        </div>
        <Link to="/settings/photo" className="bevel px" style={{ height: 44, justifyContent: 'space-between', padding: '0 14px' }}>
          <span>MY PHOTO (FOR AUTO DRESS)</span><span>›</span>
        </Link>
        <Link to="/unlock" onClick={lock} className="bevel ink px" style={{ height: 44 }}>LOCK CLOSET</Link>
        <Soon phase={2}>vibe tags you can add, rename and remove, saved online.</Soon>
      </Window>
    </div>
  )
}

export function PhotoSetup() {
  return (
    <div className="page">
      <Window title="MY PHOTO">
        <div className="disp" style={{ fontSize: 24, fontWeight: 700 }}>One full-length photo.</div>
        <div className="sticky" style={{ padding: 12, fontSize: 19, lineHeight: 1.3 }}>
          stand straight, arms a little away from your body, plain wall, whole body in frame, fitted clothes
        </div>
        <div className="polaroid" style={{ alignSelf: 'center', width: 160 }}>
          <div className="shot script" style={{ aspectRatio: '1 / 1.6' }}>you</div>
        </div>
        <div className="row">
          <button className="bevel cherry px" style={{ flex: 1, height: 46 }}>USE THIS PHOTO</button>
          <button className="bevel px" style={{ flex: 1, height: 46 }}>TRY AGAIN</button>
        </div>
        <Soon phase={7}>upload your photo and tap your shoulders, neck, waist, wrists and feet once.</Soon>
      </Window>
    </div>
  )
}
