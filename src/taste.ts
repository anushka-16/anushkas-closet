// What Anushka likes together, learned from three places: likes and rejects on PICK FOR ME,
// saved looks, and outfits read from old photos. No AI service: it counts which
// pieces, colours and prints turn up together, so every pick can say why it was made.
// The matching rules always come first. A pick is never a MIS-MATCH!.

import { ACC_KEYS, type AccKey, type Outfit } from './outfit'
import { judge, weight } from './rules'
import type { Example, Item, Look, Worn } from './types'

export type Core = [top: Item, bottom: Item, shoes: Item | null]

export interface Pick {
  core: Core
  acc: Item[]
  why: string
}

// Names for the same colour, so a photo tagged one way still teaches about a piece tagged the other.
const SAME: Record<string, string> = { Denim: 'Blue', Cream: 'Beige' }
const colourOf = (p: Worn) => (p.colour ? SAME[p.colour] ?? p.colour : '?')
const kindOf = (p: Worn) => p.subcategory ?? p.category

interface Trait { key: string; strength: number }

/* What two pieces worn together say about taste, from most to least specific. */
function traits(a: Worn, b: Worn): Trait[] {
  const pair = (x: string, y: string) => [x, y].sort().join(' + ')
  const out: Trait[] = []
  if (a.id && b.id) out.push({ key: `piece ${pair(a.id, b.id)}`, strength: 1 })
  if (a.colour && b.colour) {
    out.push({ key: `kind ${pair(`${kindOf(a)}:${colourOf(a)}`, `${kindOf(b)}:${colourOf(b)}`)}`, strength: 0.6 })
    out.push({ key: `colour ${pair(colourOf(a), colourOf(b))}`, strength: 0.35 })
  }
  if (a.pattern && b.pattern) out.push({ key: `print ${pair(`${kindOf(a)}:${a.pattern}`, `${kindOf(b)}:${b.pattern}`)}`, strength: 0.2 })
  return out
}

function pairs<T>(list: T[]): [T, T][] {
  return list.flatMap((a, i) => list.slice(i + 1).map((b): [T, T] => [a, b]))
}

export const coreKey = (ids: (string | undefined)[]) => ids.filter(Boolean).sort().join('|')

export interface Taste {
  counts: Map<string, { yes: number; no: number }>
  rejected: Set<string>   // exact outfits turned down, never offered again
  seen: number            // how many outfits it has learned from
}

/* Votes come newest first, as the server sends them. */
export function learn(votes: Example[], photos: Example[], looks: Look[], items: Item[]): Taste {
  const taste: Taste = { counts: new Map(), rejected: new Set(), seen: 0 }
  const add = (pieces: Worn[], liked: boolean) => {
    if (pieces.length < 2) return
    taste.seen++
    for (const [a, b] of pairs(pieces)) {
      for (const { key } of traits(a, b)) {
        const c = taste.counts.get(key) ?? { yes: 0, no: 0 }
        if (liked) c.yes++
        else c.no++
        taste.counts.set(key, c)
      }
    }
  }
  const decided = new Set<string>()
  for (const v of votes) {
    add(v.pieces, v.liked)
    const key = coreKey(v.pieces.filter((p) => p.category !== 'accessories').map((p) => p.id))
    if (decided.has(key)) continue // only the latest vote on an outfit decides if it can come back
    decided.add(key)
    if (!v.liked) taste.rejected.add(key)
  }
  for (const p of photos) add(p.pieces, p.liked)
  for (const l of looks) add(l.itemIds.map((id) => items.find((it) => it.id === id)).filter((x): x is Item => !!x), true)
  return taste
}

/* Above zero: liked together. Below: turned down. Zero: no idea yet. */
function fit(taste: Taste, a: Worn, b: Worn) {
  return traits(a, b).reduce((sum, t) => {
    const c = taste.counts.get(t.key)
    return c ? sum + t.strength * Math.log((c.yes + 1) / (c.no + 1)) : sum
  }, 0)
}

const present = (list: (Item | null)[]) => list.filter((x): x is Item => !!x)

export function score(taste: Taste, pieces: Item[]) {
  const together = pairs(pieces).reduce((sum, [a, b]) => sum + fit(taste, a, b), 0)
  // Favourites and brown or pink pieces get a small head start, as in DRESS ME.
  const loved = pieces.reduce((sum, p) => sum + Math.log(weight(p)), 0)
  return together + 0.4 * loved
}

/* Pick one at random, leaning towards the higher scores, so it isn't the same outfit every day. */
function lean<T>(options: { value: T; score: number }[], sharpness: number): T {
  const best = Math.max(...options.map((o) => o.score))
  const odds = options.map((o) => Math.exp((o.score - best) * sharpness))
  let r = Math.random() * odds.reduce((a, b) => a + b, 0)
  for (let i = 0; i < options.length; i++) { r -= odds[i]; if (r <= 0) return options[i].value }
  return options[0].value
}

function sentence(taste: Taste, core: Core, name: (p: Worn) => string): string {
  let best = { yes: 0, value: 0, a: core[0] as Worn, b: core[1] as Worn, exact: false }
  for (const [a, b] of pairs(present(core))) {
    for (const t of traits(a, b)) {
      const c = taste.counts.get(t.key)
      if (!c || c.yes <= c.no || t.key.startsWith('print')) continue
      const value = t.strength * Math.log((c.yes + 1) / (c.no + 1))
      if (value > best.value) best = { yes: c.yes, value, a, b, exact: t.key.startsWith('piece') }
    }
  }
  if (best.value > 0) {
    if (best.exact) return `You've said yes to the ${name(best.a)} with the ${name(best.b)}`
    const [x, y] = [best.a.colour!.toLowerCase(), best.b.colour!.toLowerCase()]
    const what = x === y ? `${x} on ${x}` : `${x} with ${y}`
    return `You like ${what} (${best.yes} outfit${best.yes > 1 ? 's' : ''} so far)`
  }
  const fav = present(core).find((p) => p.favourite)
  if (fav) return `Built around your ♥ ${name(fav)}`
  return 'Something new. Tell me if it\'s a nope'
}

const MAX_COMBOS = 6000

/* The best outfit not yet shown this visit, or null when nothing is left to offer. */
export function recommend(taste: Taste, items: Item[], seen: Set<string>): Pick | null {
  const of = (c: Item['category']) => items.filter((it) => it.category === c)
  const tops = of('tops'), bottoms = of('bottoms')
  const shoes: (Item | null)[] = of('shoes').length ? of('shoes') : [null]
  if (!tops.length || !bottoms.length) return null

  // A very big closet is sampled instead of trying every combination.
  const total = tops.length * bottoms.length * shoes.length
  const step = total > MAX_COMBOS ? total / MAX_COMBOS : 1
  const options: { value: Core; score: number }[] = []
  for (let n = Math.random() * step; n < total; n += step) {
    const i = Math.floor(n)
    const core: Core = [
      tops[i % tops.length],
      bottoms[Math.floor(i / tops.length) % bottoms.length],
      shoes[Math.floor(i / tops.length / bottoms.length)],
    ]
    const key = coreKey(core.map((p) => p?.id))
    if (seen.has(key) || taste.rejected.has(key) || !judge(present(core))?.match) continue
    options.push({ value: core, score: score(taste, present(core)) })
  }
  if (!options.length) return null
  options.sort((a, b) => b.score - a.score)
  const core = lean(options.slice(0, 12), 1.5)

  // Then accessories, one kind at a time, each only if it still matches everything on so far.
  const acc: Item[] = []
  for (const kind of ACC_KEYS) {
    const on = [...present(core), ...acc]
    const fits = items
      .filter((it) => it.category === 'accessories' && it.subcategory === kind && judge([...on, it])?.match)
      .map((it) => ({ value: it as Item | null, score: on.reduce((sum, p) => sum + fit(taste, p, it), 0) + 0.4 * Math.log(weight(it)) }))
    if (!fits.length) continue
    const chosen = lean([...fits, { value: null, score: -0.7 }], 1.5) // sometimes none at all
    if (chosen) acc.push(chosen)
  }

  const name = (p: Worn) => (items.find((it) => it.id === p.id)?.name ?? kindOf(p)).toLowerCase()
  return { core, acc, why: sentence(taste, core, name) }
}

/* What gets remembered about a piece: enough to learn from, even if the piece is deleted later. */
export const remember = (p: Item): Worn => ({ id: p.id, category: p.category, subcategory: p.subcategory, colour: p.colour, pattern: p.pattern })

export function putOn(o: Outfit, pick: Pick): Outfit {
  const acc = Object.fromEntries(ACC_KEYS.map((k) => [k, pick.acc.find((p) => p.subcategory === k)?.id ?? null])) as Record<AccKey, string | null>
  const [top, bottom, shoes] = pick.core
  return { ...o, bottomsFilter: 'all', pick: { tops: top.id, bottoms: bottom.id, shoes: shoes?.id ?? o.pick.shoes }, acc }
}
