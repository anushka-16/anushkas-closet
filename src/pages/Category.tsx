import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { findCategory } from '../catalog'
import { PageHeader, Soon } from '../ui/bits'

export default function Category() {
  const { cat } = useParams()
  const category = findCategory(cat)
  const [sub, setSub] = useState('all')
  if (!category) return <Navigate to="/" replace />

  const subLabel = category.subs.find((s) => s.key === sub)?.label.toLowerCase()

  return (
    <>
      <PageHeader title={category.label.toUpperCase()} back="/" right="0 PIECES" />
      <div className="page">
        {category.subs.length > 0 && (
          <div className="chips">
            {[{ key: 'all', label: 'All' }, ...category.subs].map((s) => (
              <button key={s.key} className={`chip px ${sub === s.key ? 'on' : ''}`} onClick={() => setSub(s.key)}>
                {s.label.toUpperCase()}
              </button>
            ))}
          </div>
        )}
        <div className="empty">
          <div className="disp">No {subLabel ?? category.label.toLowerCase()} yet.</div>
          <div className="script" style={{ fontSize: 22, color: 'var(--ink-dim)' }}>a closet this empty is a crime</div>
          <Link to="/add" className="bevel cherry px" style={{ padding: '12px 22px', fontSize: 16 }}>+ ADD ONE</Link>
        </div>
        <Soon phase={4}>Polaroid cards for each piece, with “dress me with this”.</Soon>
      </div>
    </>
  )
}
