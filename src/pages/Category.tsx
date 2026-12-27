import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { findCategory } from '../catalog'
import { useItems } from '../data'
import { Loading, PageHeader, Toast } from '../ui/bits'
import { PieceCard } from '../ui/PieceCard'

export default function Category() {
  const { cat } = useParams()
  const category = findCategory(cat)
  const [sub, setSub] = useState('all')
  const { items, error, reload, clearError } = useItems()
  if (!category) return <Navigate to="/" replace />

  const mine = (items ?? []).filter((it) => it.category === category.key)
  const shown = mine.filter((it) => sub === 'all' || it.subcategory === sub)
  const subLabel = category.subs.find((s) => s.key === sub)?.label.toLowerCase()
  const count = (key: string) => (key === 'all' ? mine.length : mine.filter((it) => it.subcategory === key).length)

  return (
    <>
      <PageHeader title={category.label.toUpperCase()} back="/" right={items ? `${shown.length} PIECE${shown.length === 1 ? '' : 'S'}` : ''} />
      <div className="page">
        {category.subs.length > 0 && (
          <div className="chips">
            {[{ key: 'all', label: 'All' }, ...category.subs].map((s) => (
              <button key={s.key} className={`chip px ${sub === s.key ? 'on' : ''}`} onClick={() => setSub(s.key)}>
                {s.label.toUpperCase()} {items && <span className="count">{count(s.key)}</span>}
              </button>
            ))}
          </div>
        )}

        {items === null ? (
          <Loading error={error} retry={reload} />
        ) : shown.length === 0 ? (
          <div className="empty">
            <div className="disp">No {subLabel ?? category.label.toLowerCase()} yet.</div>
            <div className="script" style={{ fontSize: 22, color: 'var(--ink-dim)' }}>a closet this empty is a crime</div>
            <Link to="/add" className="bevel cherry px" style={{ padding: '12px 22px', fontSize: 16 }}>+ ADD ONE</Link>
          </div>
        ) : (
          <div className="grid">
            {shown.map((it) => <PieceCard key={it.id} item={it} dressMe />)}
          </div>
        )}
      </div>
      {error && items && <Toast text={error} onDone={clearError} />}
    </>
  )
}
