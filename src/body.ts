// AUTO DRESS maths: where the body points are on my photo, and where each piece sits on them.
// Everything is in fractions of the photo (0 to 1), so it scales to any screen.

import type { AccKey, Slot } from './outfit'
import type { BodyPoints, Item } from './types'

export type PointKey = keyof BodyPoints

export const POINTS: { key: PointKey; label: string; hint: string }[] = [
  { key: 'head', label: 'HEAD', hint: 'the top of your head' },
  { key: 'neck', label: 'NECK', hint: 'the dip at the base of your neck' },
  { key: 'shoulderL', label: 'SHOULDER ◀', hint: 'your shoulder on the left of the photo' },
  { key: 'shoulderR', label: 'SHOULDER ▶', hint: 'your shoulder on the right of the photo' },
  { key: 'waist', label: 'WAIST', hint: 'your waist, where jeans sit' },
  { key: 'wristL', label: 'WRIST ◀', hint: 'your wrist on the left of the photo' },
  { key: 'wristR', label: 'WRIST ▶', hint: 'your wrist on the right of the photo' },
  { key: 'feet', label: 'FEET', hint: 'between your feet, on the floor' },
]

/* Where a standing body usually is, as a share of its height from the top of the head. */
const NECK = 0.14, SHOULDER = 0.19, WAIST = 0.42, WRIST = 0.52

function fromProportions(top: number, bottom: number, cx: number, shoulderHalf: number, wristHalf: number): BodyPoints {
  const at = (f: number) => top + (bottom - top) * f
  return {
    head: [cx, top],
    neck: [cx, at(NECK)],
    shoulderL: [cx - shoulderHalf, at(SHOULDER)],
    shoulderR: [cx + shoulderHalf, at(SHOULDER)],
    waist: [cx, at(WAIST)],
    wristL: [cx - wristHalf, at(WRIST)],
    wristR: [cx + wristHalf, at(WRIST)],
    feet: [cx, bottom],
  }
}

/* A first guess from the cut-out's outline, so I only drag the dots that are off. */
export async function guessPoints(photo: Blob): Promise<BodyPoints> {
  const fallback = fromProportions(0.04, 0.97, 0.5, 0.13, 0.22)
  try {
    const bmp = await createImageBitmap(photo)
    const w = Math.min(200, bmp.width)
    const h = Math.round((bmp.height / bmp.width) * w)
    const c = document.createElement('canvas')
    c.width = w
    c.height = h
    const ctx = c.getContext('2d', { willReadFrequently: true })!
    ctx.drawImage(bmp, 0, 0, w, h)
    const { data } = ctx.getImageData(0, 0, w, h)
    // Left and right edge of the body on each row.
    const rows: ([number, number] | null)[] = []
    for (let y = 0; y < h; y++) {
      let l = -1, r = -1
      for (let x = 0; x < w; x++) if (data[(y * w + x) * 4 + 3] > 128) { if (l < 0) l = x; r = x }
      rows.push(l < 0 ? null : [l, r])
    }
    const first = rows.findIndex(Boolean)
    const last = rows.length - 1 - [...rows].reverse().findIndex(Boolean)
    // A photo without transparency (kept as is) has solid rows everywhere: use plain proportions.
    if (first < 0 || rows.every((r) => r && r[0] === 0 && r[1] === w - 1)) return fallback
    const top = first / h, bottom = (last + 1) / h
    const row = (f: number) => rows[Math.round(first + (last - first) * f)] ?? [w * 0.35, w * 0.65]
    const [hl, hr] = row(0.05)
    const cx = (hl + hr) / 2 / w
    const [sl, sr] = row(SHOULDER + 0.02)
    // With arms a little away from the body, the widest row around hip height is the hands.
    let best = WRIST, bestW = 0
    for (let f = 0.36; f <= 0.6; f += 0.01) {
      const [l, r] = row(f)
      if (r - l > bestW) { bestW = r - l; best = f }
    }
    const [wl, wr] = row(best - 0.02)
    const p = fromProportions(top, bottom, cx, Math.max(0.06, (sr - sl) / 2 / w * 0.85), Math.max(0.1, (wr - wl) / 2 / w * 0.9))
    const wy = top + (bottom - top) * (best - 0.02)
    return { ...p, wristL: [p.wristL[0], wy], wristR: [p.wristR[0], wy] }
  } catch {
    return fallback
  }
}

/* Older photos saved before the head point existed: put it a head above the neck. */
export function withDefaults(p: BodyPoints): BodyPoints {
  if (p.head) return p
  const shoulderW = Math.abs(p.shoulderR[0] - p.shoulderL[0])
  return { ...p, head: [p.neck[0], Math.max(0, p.neck[1] - shoulderW * 0.9)] }
}

export interface Placement {
  key: string
  item: Item
  // Box the cut-out is fitted inside (fractions of the photo), and which edge it hugs.
  x: number; y: number; w: number; h: number
  anchor: 'top' | 'bottom' | 'center'
  half?: 'left' | 'right'   // earrings: one of a pair on each ear
  z: number
}

/* Where each worn piece sits. aspect = photo width / height, so boxes stay in proportion. */
export function place(points: BodyPoints, aspect: number, pick: Partial<Record<Slot, Item | null>>, acc: Partial<Record<AccKey, Item | null>>): Placement[] {
  const p = withDefaults(points)
  // Work in units of photo height on both axes, then convert x back to width fractions.
  const X = (v: number) => v * aspect
  const toW = (v: number) => v / aspect
  const shoulderW = Math.abs(X(p.shoulderR[0]) - X(p.shoulderL[0]))
  const torso = p.waist[1] - p.neck[1]
  const legs = p.feet[1] - p.waist[1]
  const midShoulder = (X(p.shoulderL[0]) + X(p.shoulderR[0])) / 2
  const out: Placement[] = []
  const box = (key: string, item: Item, cx: number, y: number, w: number, h: number, anchor: Placement['anchor'], z: number, half?: Placement['half']) =>
    out.push({ key, item, x: toW(cx - w / 2), y, w: toW(w), h, anchor, z, half })

  const { tops, bottoms, shoes } = pick
  if (shoes) box('shoes', shoes, X(p.feet[0]), p.feet[1] - legs * 0.2, shoulderW * 1.0, legs * 0.22, 'bottom', 1)
  if (bottoms) {
    const skirt = bottoms.subcategory === 'skirts'
    box('bottoms', bottoms, X(p.waist[0]), p.waist[1] - torso * 0.06, shoulderW * (skirt ? 1.25 : 1.05), legs * (skirt ? 0.72 : 0.95), 'top', 2)
  }
  if (tops) box('tops', tops, midShoulder, p.neck[1] - torso * 0.08, shoulderW * 1.5, torso * 1.3, 'top', 3)

  const headH = p.neck[1] - p.head[1]
  if (acc.necklaces) box('necklaces', acc.necklaces, X(p.neck[0]), p.neck[1] - torso * 0.02, shoulderW * 0.5, torso * 0.42, 'top', 4)
  if (acc.bangles) box('bangles', acc.bangles, X(p.wristR[0]), p.wristR[1] - shoulderW * 0.14, shoulderW * 0.38, shoulderW * 0.3, 'center', 5)
  if (acc.earrings) {
    const earY = p.neck[1] - headH * 0.45
    const earDX = shoulderW * 0.2
    const s = shoulderW * 0.24 // a little larger than life, so they read on a phone
    box('earL', acc.earrings, X(p.neck[0]) - earDX, earY, s, s * 1.4, 'top', 6, 'left')
    box('earR', acc.earrings, X(p.neck[0]) + earDX, earY, s, s * 1.4, 'top', 6, 'right')
  }
  if (acc['hair-clips']) box('hair-clips', acc['hair-clips'], X(p.head[0]) + shoulderW * 0.16, p.head[1] + headH * 0.18, shoulderW * 0.3, shoulderW * 0.22, 'center', 7)
  return out
}
