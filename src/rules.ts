// Anushka's matching rules (7 Dec 2026), written out in RULES.md in plain words.
// Any broken rule means MIS-MATCH!, and the first reason is shown under the neon.
// Anything the rules don't cover is a MATCH.

import type { Item } from './types'

export interface Verdict {
  match: boolean
  reasons: string[]
}

// Colours that go with everything.
const NEUTRALS = ['Black', 'White']
// Colour families, so a burgundy bangle counts as matching a red top.
const FAMILIES: string[][] = [
  ['Red', 'Burgundy'],
  ['Pink'],
  ['Brown', 'Beige', 'Cream'],
  ['Blue', 'Denim'],
  ['White', 'Cream'],
  ['Black'],
  ['Grey', 'Silver'],
  ['Green'], ['Yellow'], ['Purple'], ['Orange'], ['Magenta'], ['Gold'],
]
// Prints count as patterns. Denim, lace and sequins are fabrics, so they don't.
const PATTERNS = ['Stripes', 'Checks', 'Floral', 'Print']
const METALS = ['Gold', 'Silver']

const isClothes = (p: Item) => p.category !== 'accessories'
const isMetalJewellery = (p: Item) => p.category === 'accessories' && METALS.includes(p.colour ?? '')
const sameFamily = (a: string, b: string) => a === b || FAMILIES.some((f) => f.includes(a) && f.includes(b))

export function judge(pieces: Item[]): Verdict | null {
  const clothes = pieces.filter(isClothes)
  if (clothes.length < 2) return null // nothing to judge yet
  const reasons: string[] = []
  const colours = (list: Item[]) => list.map((p) => p.colour).filter((c): c is string => !!c)

  // Never red with pink (bangles and hair clips count too; gold and silver jewellery don't).
  const coloured = pieces.filter((p) => !isMetalJewellery(p))
  if (coloured.some((p) => p.colour === 'Red') && coloured.some((p) => p.colour === 'Pink')) {
    reasons.push('RED AND PINK? NEVER.')
  }

  // Brown bottoms don't go with red or green.
  const bottom = clothes.find((p) => p.category === 'bottoms')
  if (bottom?.colour === 'Brown') {
    const clash = clothes.find((p) => p !== bottom && (p.colour === 'Red' || p.colour === 'Green'))
    if (clash) reasons.push(`BROWN BOTTOMS WITH ${clash.colour!.toUpperCase()}? NO.`)
  }

  // Only one patterned piece per outfit.
  if (pieces.filter((p) => PATTERNS.includes(p.pattern ?? '')).length > 1) {
    reasons.push('TWO PRINTS CLASH')
  }

  // Jewellery is all gold or all silver, never both.
  const metals = new Set(pieces.filter(isMetalJewellery).map((p) => p.colour))
  if (metals.size > 1) reasons.push('GOLD AND SILVER TOGETHER? PICK ONE.')

  // Coloured bangles and hair clips match the outfit's palette (black and white go with anything).
  const palette = colours(clothes)
  for (const p of pieces) {
    if (p.category !== 'accessories' || isMetalJewellery(p)) continue
    if (p.subcategory !== 'bangles' && p.subcategory !== 'hair-clips') continue
    const c = p.colour
    if (!c || NEUTRALS.includes(c)) continue
    if (!palette.some((o) => sameFamily(o, c))) {
      reasons.push(`${p.subcategory === 'bangles' ? 'BANGLES' : 'HAIR CLIP'} OFF-PALETTE`)
    }
  }

  return { match: reasons.length === 0, reasons }
}

/* DRESS ME leans towards favourites and the best-loved colours: brown and pink (never magenta). */
export function weight(p: Item) {
  let w = 1
  if (p.favourite) w *= 3
  if (p.colour === 'Brown' || p.colour === 'Pink') w *= 2
  return w
}
