import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ACCESSORY_TABS } from '../catalog'
import { useDevice } from '../device'
import { Cherry, GearIcon } from '../ui/icons'
import { Soon } from '../ui/bits'
import './closet.css'

/* One reel: label, music-player controls, cherry lock and an empty frame for the cut-out. */
function Reel({ label, children }: { label: string; children?: ReactNode }) {
  return (
    <div className="reel">
      <div className="reel-head">
        <span className="px reel-label">{label}</span>
        <div className="reel-controls">
          <button className="bevel ctl" aria-label={`Previous ${label.toLowerCase()}`}>◀◀</button>
          <span className="px counter">—/00</span>
          <button className="bevel ctl" aria-label={`Next ${label.toLowerCase()}`}>▶▶</button>
          <button className="lock" aria-label={`Lock ${label.toLowerCase()}`}><Cherry size={18} color="var(--ink-dim)" /></button>
        </div>
      </div>
      {children}
      <div className="reel-frame">
        <span className="script">empty — add a piece</span>
      </div>
    </div>
  )
}

export default function Closet() {
  const device = useDevice()
  const [bottoms, setBottoms] = useState('all')
  const [accTab, setAccTab] = useState('bangles')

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
            <Reel label="TOPS" />
            <Reel label="BOTTOMS">
              <div className="mini-tabs">
                {['all', 'skirts', 'jeans'].map((k) => (
                  <button key={k} className={`px ${bottoms === k ? 'on' : ''}`} onClick={() => setBottoms(k)}>
                    {k.toUpperCase()}
                  </button>
                ))}
              </div>
            </Reel>
            <Reel label="SHOES" />
            <Reel label="ACCESSORIES">
              <div className="mini-tabs">
                {ACCESSORY_TABS.map((t) => (
                  <button key={t.key} className={`px ${accTab === t.key ? 'on' : ''}`} onClick={() => setAccTab(t.key)}>
                    {t.label}
                  </button>
                ))}
              </div>
            </Reel>
          </div>
          <div className="kiss-strip kiss-paper" aria-hidden="true" />

          <aside className="closet-side">
            <div className="verdict px" aria-live="polite">— — —</div>
            <button className="bevel cherry poster dress-me">DRESS ME</button>
            <div className="row">
              <Link to="/auto-dress" className="bevel poster side-btn">AUTO DRESS</Link>
              <Link to="/looks/save" className="bevel poster side-btn">♥ SAVE LOOK</Link>
            </div>
            <Soon phase={5}>your pieces in the reels, locks, DRESS ME shuffle, the record and the neon.</Soon>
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
