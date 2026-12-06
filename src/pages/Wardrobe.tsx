import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDevice } from '../device'
import { PageHeader, Soon } from '../ui/bits'

const FILTERS = ['all', 'tops', 'bottoms', 'shoes', 'accessories']
const COLOURS = ['#C8102E', '#241C20', '#5C7AA6', '#D8B65A', '#FBF3EC', '#F7C9D4']

export default function Wardrobe() {
  const device = useDevice()
  const [filter, setFilter] = useState('all')

  const grid = (
    <div className="grid">
      {['Your first top', 'A skirt or jeans', 'Shoes', 'Earrings'].map((n) => (
        <Link key={n} to="/add" className="polaroid" style={{ textDecoration: 'none' }}>
          <div className="shot script">+ add</div>
          <div className="px name">{n}</div>
        </Link>
      ))}
    </div>
  )

  return (
    <>
      <PageHeader title="Wardrobe" right="0 PIECES" />
      <div className="page">
        <div className="chips">
          {FILTERS.map((f) => (
            <button key={f} className={`chip px ${filter === f ? 'on' : ''}`} onClick={() => setFilter(f)}>
              {f === 'accessories' ? 'ACC.' : f.toUpperCase()}
            </button>
          ))}
        </div>
        <div className="row">
          <span className="px label">COLOUR</span>
          {COLOURS.map((c) => (
            <span key={c} style={{ width: 20, height: 20, borderRadius: '50%', background: c, boxShadow: '0 0 0 1px rgba(0,0,0,.2)' }} />
          ))}
        </div>
        {device === 'desktop' ? <div className="wire">{grid}</div> : grid}
        <Soon phase={4}>your pieces as Polaroids, filters that work, and the flowers on the desktop wire grid.</Soon>
      </div>
    </>
  )
}
