import { Link } from 'react-router-dom'
import { api } from '../api'
import type { Item } from '../types'

/* A piece as a white Polaroid with a tiny binder clip. */
export function PieceCard({ item, dressMe }: { item: Item; dressMe?: boolean }) {
  return (
    <div className="polaroid piece">
      <Link to={`/item/${item.id}`} className="piece-link" aria-label={item.name}>
        <div className="shot filled"><img src={api.imageUrl(item.image)} alt="" loading="lazy" /></div>
        <div className="px name">{item.favourite && <span className="fav-dot">♥ </span>}{item.name}</div>
      </Link>
      {dressMe && (
        <Link to={`/?wear=${item.id}`} className="px dress-with">▸ DRESS ME WITH THIS</Link>
      )}
    </div>
  )
}
