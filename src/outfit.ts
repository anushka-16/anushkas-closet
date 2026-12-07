// The outfit on the Closet screen: which piece each reel shows and which reels are locked.
// Kept on this device so it's still there when you come back to the Closet or save the look.

import { useEffect, useState } from 'react'
import { weight } from './rules'
import type { Item } from './types'

export type Slot = 'tops' | 'bottoms' | 'shoes'
export type AccKey = 'bangles' | 'earrings' | 'necklaces' | 'hair-clips'
export const SLOTS: Slot[] = ['tops', 'bottoms', 'shoes']
export const ACC_KEYS: AccKey[] = ['bangles', 'earrings', 'necklaces', 'hair-clips']

export interface Outfit {
  pick: Record<Slot, string | null>
  acc: Record<AccKey, string | null>   // null means "none"
  locked: Partial<Record<Slot | AccKey, boolean>>
  bottomsFilter: 'all' | 'skirts' | 'jeans'
}

const KEY = 'closet-outfit'
const EMPTY: Outfit = {
  pick: { tops: null, bottoms: null, shoes: null },
  acc: { bangles: null, earrings: null, necklaces: null, 'hair-clips': null },
  locked: {},
  bottomsFilter: 'all',
}

function read(): Outfit {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...EMPTY, ...JSON.parse(raw) } : EMPTY
  } catch {
    return EMPTY
  }
}

let current = read()
const listeners = new Set<(o: Outfit) => void>()

export function setOutfit(next: Outfit | ((o: Outfit) => Outfit)) {
  current = typeof next === 'function' ? next(current) : next
  try {
    localStorage.setItem(KEY, JSON.stringify(current))
  } catch {
    // Not remembered in private mode; the outfit just resets next visit.
  }
  listeners.forEach((fn) => fn(current))
}

export function useOutfit(): [Outfit, typeof setOutfit] {
  const [o, setO] = useState(current)
  useEffect(() => {
    listeners.add(setO)
    return () => { listeners.delete(setO) }
  }, [])
  return [o, setOutfit]
}

/* The pieces each reel can show. */
export function reelPieces(items: Item[], slot: Slot | AccKey, bottomsFilter: Outfit['bottomsFilter'] = 'all') {
  if (slot === 'tops' || slot === 'shoes') return items.filter((it) => it.category === slot)
  if (slot === 'bottoms') return items.filter((it) => it.category === 'bottoms' && (bottomsFilter === 'all' || it.subcategory === bottomsFilter))
  return items.filter((it) => it.category === 'accessories' && it.subcategory === slot)
}

/* Fill empty reels and drop pieces that were deleted, so the Closet always shows something real. */
export function reconcile(o: Outfit, items: Item[]): Outfit {
  const has = (id: string | null) => !!id && items.some((it) => it.id === id)
  const pick = { ...o.pick }
  for (const s of SLOTS) {
    const pool = reelPieces(items, s, o.bottomsFilter)
    if (!has(pick[s]) || !pool.some((it) => it.id === pick[s])) pick[s] = pool[0]?.id ?? null
  }
  const acc = { ...o.acc }
  for (const k of ACC_KEYS) if (acc[k] && !has(acc[k])) acc[k] = null
  return { ...o, pick, acc }
}

/* Put a piece into its reel (from "dress me with this" or "wear this again"). */
export function wear(o: Outfit, item: Item): Outfit {
  if (item.category === 'accessories') {
    const k = item.subcategory as AccKey
    return ACC_KEYS.includes(k) ? { ...o, acc: { ...o.acc, [k]: item.id } } : o
  }
  const slot = item.category as Slot
  const bottomsFilter = slot === 'bottoms' && o.bottomsFilter !== 'all' && item.subcategory !== o.bottomsFilter ? 'all' : o.bottomsFilter
  return { ...o, bottomsFilter, pick: { ...o.pick, [slot]: item.id } }
}

/* Flip a clothes reel one piece forwards or backwards. */
export function stepSlot(o: Outfit, items: Item[], slot: Slot, dir: number): Outfit {
  const pool = reelPieces(items, slot, o.bottomsFilter)
  if (!pool.length) return o
  const i = Math.max(0, pool.findIndex((it) => it.id === o.pick[slot]))
  return { ...o, pick: { ...o.pick, [slot]: pool[(i + dir + pool.length) % pool.length].id } }
}

/* DRESS ME: a random piece in every reel that isn't locked. Accessories may land on "none". */
export function shuffle(o: Outfit, items: Item[]): Outfit {
  // Weighted pick: favourites and her favourite colours come up more often.
  const rand = (arr: Item[]) => {
    const total = arr.reduce((t, p) => t + weight(p), 0)
    let r = Math.random() * total
    for (const p of arr) { r -= weight(p); if (r <= 0) return p }
    return arr[arr.length - 1]
  }
  const pick = { ...o.pick }
  for (const s of SLOTS) {
    if (o.locked[s]) continue
    const pool = reelPieces(items, s, o.bottomsFilter)
    if (pool.length) pick[s] = rand(pool).id
  }
  const acc = { ...o.acc }
  for (const k of ACC_KEYS) {
    if (o.locked[k]) continue
    const pool = reelPieces(items, k)
    acc[k] = pool.length && Math.random() < 0.6 ? rand(pool).id : null
  }
  return { ...o, pick, acc }
}

export function outfitIds(o: Outfit): string[] {
  return [...SLOTS.map((s) => o.pick[s]), ...ACC_KEYS.map((k) => o.acc[k])].filter((x): x is string => !!x)
}
