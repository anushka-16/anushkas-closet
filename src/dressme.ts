// DRESS ME, shared by the Closet and AUTO DRESS: the reels shuffle like a slot of records,
// then stop one after another, top to bottom.

import { useCallback, useEffect, useRef, useState } from 'react'
import { reducedMotion } from './motion'
import { ACC_KEYS, SLOTS, setOutfit, shuffle, type Outfit, type Slot } from './outfit'
import type { Item } from './types'

export type Reel = Slot | 'accessories'
const REELS: Reel[] = [...SLOTS, 'accessories']
const STOPS = [600, 900, 1200, 1500] // ms at which each reel lands

/* Random pieces for reels still rolling, the final ones for reels that have stopped. */
function mix(o: Outfit, random: Outfit, final: Outfit, rolling: Reel[]): Outfit {
  const pick = { ...o.pick }
  for (const s of SLOTS) pick[s] = (rolling.includes(s) ? random : final).pick[s]
  const from = rolling.includes('accessories') ? random : final
  const acc = { ...o.acc }
  for (const k of ACC_KEYS) acc[k] = from.acc[k]
  return { ...o, pick, acc }
}

export function useDressMe(items: Item[]) {
  const [rolling, setRolling] = useState<Reel[]>([])
  const settle = useRef<(() => void) | null>(null)

  const dressMe = useCallback(() => {
    if (settle.current || !items.length) return
    if (reducedMotion()) {
      setOutfit((o) => shuffle(o, items))
      return
    }
    let final: Outfit | null = null
    setOutfit((o) => { final = shuffle(o, items); return o })
    const target = final! as Outfit
    let left = REELS
    setRolling(left)
    const land = () => setOutfit((o) => mix(o, o, target, left))
    const flick = window.setInterval(() => setOutfit((o) => mix(o, shuffle(o, items), target, left)), 110)
    const stops = STOPS.map((ms, i) => window.setTimeout(() => {
      left = REELS.slice(i + 1)
      land()
      setRolling(left)
      if (!left.length) {
        window.clearInterval(flick)
        settle.current = null
      }
    }, ms))
    // Leaving the page mid-spin lands every reel straight away.
    settle.current = () => {
      window.clearInterval(flick)
      stops.forEach(window.clearTimeout)
      left = []
      land()
      settle.current = null
    }
  }, [items])

  useEffect(() => () => settle.current?.(), [])

  return { rolling, spinning: rolling.length > 0, dressMe }
}
