// Photo handling for Add item, all on the device: shrink, crop, cut out the background,
// trim, and suggest a colour. Photos never leave the phone until the final cut-out is saved.
// The cut-out model itself (a few tens of MB) downloads once from IMG.LY's CDN and is then cached.

const MAX_INPUT = 1600   // longest side fed to the cut-out model
const MAX_SAVED = 1000   // longest side of the saved cut-out

export interface Rect { x: number; y: number; w: number; h: number } // fractions 0–1

function loadBitmap(src: Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(src)
    const img = new Image()
    img.onload = () => { URL.revokeObjectURL(url); resolve(img) }
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('unreadable')) }
    img.src = url
  })
}

function canvasOf(w: number, h: number) {
  const c = document.createElement('canvas')
  c.width = Math.max(1, Math.round(w))
  c.height = Math.max(1, Math.round(h))
  return c
}

function toBlob(c: HTMLCanvasElement, type: string, quality?: number): Promise<Blob> {
  return new Promise((resolve, reject) => c.toBlob((b) => (b ? resolve(b) : reject(new Error('encode'))), type, quality))
}

/* Shrink a camera photo so the cut-out runs fast, optionally cropping to a box first. */
export async function prepare(file: Blob, crop?: Rect): Promise<Blob> {
  const img = await loadBitmap(file)
  const sx = crop ? crop.x * img.naturalWidth : 0
  const sy = crop ? crop.y * img.naturalHeight : 0
  const sw = crop ? crop.w * img.naturalWidth : img.naturalWidth
  const sh = crop ? crop.h * img.naturalHeight : img.naturalHeight
  const scale = Math.min(1, MAX_INPUT / Math.max(sw, sh))
  const c = canvasOf(sw * scale, sh * scale)
  c.getContext('2d')!.drawImage(img, sx, sy, sw, sh, 0, 0, c.width, c.height)
  return toBlob(c, 'image/jpeg', 0.92)
}

/* Remove the background. Loaded on demand so the app itself stays small. */
export async function removeBackground(photo: Blob, onProgress?: (label: string, fraction: number) => void): Promise<Blob> {
  const { removeBackground } = await import('@imgly/background-removal')
  return removeBackground(photo, {
    model: 'isnet_fp16',
    output: { format: 'image/png' },
    progress: (key, current, total) => {
      if (!onProgress || !total) return
      // Once the model is downloaded (or cached), the rest is the cut-out itself.
      const downloading = key.startsWith('fetch') && current < total
      onProgress(downloading ? 'DOWNLOADING THE CUT-OUT BRAIN (FIRST TIME ONLY)' : 'CUTTING IT OUT…', downloading ? current / total : 1)
    },
  })
}

/* Trim empty margins and shrink. Returns null if almost nothing was kept (a failed cut-out). */
export async function finish(cutout: Blob): Promise<{ blob: Blob; colour: string } | null> {
  const img = await loadBitmap(cutout)
  const w = img.naturalWidth
  const h = img.naturalHeight
  const c = canvasOf(w, h)
  const ctx = c.getContext('2d', { willReadFrequently: true })!
  ctx.drawImage(img, 0, 0)
  const { data } = ctx.getImageData(0, 0, w, h)

  let minX = w, minY = h, maxX = -1, maxY = -1, kept = 0
  const buckets = new Map<number, { n: number; r: number; g: number; b: number }>()
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4
      if (data[i + 3] < 128) continue
      kept++
      if (x < minX) minX = x
      if (x > maxX) maxX = x
      if (y < minY) minY = y
      if (y > maxY) maxY = y
      if ((x + y) % 3) continue // sample a third of the pixels for colour
      const r = data[i], g = data[i + 1], b = data[i + 2]
      const key = ((r >> 5) << 6) | ((g >> 5) << 3) | (b >> 5)
      const bk = buckets.get(key) ?? { n: 0, r: 0, g: 0, b: 0 }
      bk.n++; bk.r += r; bk.g += g; bk.b += b
      buckets.set(key, bk)
    }
  }
  if (kept < w * h * 0.01) return null

  let top = { n: 0, r: 0, g: 0, b: 0 }
  for (const bk of buckets.values()) if (bk.n > top.n) top = bk
  const hex = '#' + [top.r, top.g, top.b].map((v) => Math.round(v / top.n).toString(16).padStart(2, '0')).join('')

  const pad = 8
  const bx = Math.max(0, minX - pad), by = Math.max(0, minY - pad)
  const bw = Math.min(w, maxX + pad) - bx, bh = Math.min(h, maxY + pad) - by
  const scale = Math.min(1, MAX_SAVED / Math.max(bw, bh))
  const out = canvasOf(bw * scale, bh * scale)
  out.getContext('2d')!.drawImage(c, bx, by, bw, bh, 0, 0, out.width, out.height)

  // WebP keeps transparency and is small; Safari can't encode it and falls back to PNG.
  let blob = await toBlob(out, 'image/webp', 0.9)
  if (blob.type !== 'image/webp') blob = await toBlob(out, 'image/png')
  return { blob, colour: hex }
}

/* "Use as is": keep the photo without cutting it out, just shrunk. */
export async function asIs(photo: Blob): Promise<{ blob: Blob; colour: string }> {
  const img = await loadBitmap(photo)
  const scale = Math.min(1, MAX_SAVED / Math.max(img.naturalWidth, img.naturalHeight))
  const c = canvasOf(img.naturalWidth * scale, img.naturalHeight * scale)
  const ctx = c.getContext('2d', { willReadFrequently: true })!
  ctx.drawImage(img, 0, 0, c.width, c.height)
  // Colour from the middle of the photo, where the piece usually is.
  const d = ctx.getImageData(Math.floor(c.width * 0.4), Math.floor(c.height * 0.4), Math.max(1, Math.floor(c.width * 0.2)), Math.max(1, Math.floor(c.height * 0.2))).data
  let r = 0, g = 0, b = 0
  for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2] }
  const n = d.length / 4
  const hex = '#' + [r, g, b].map((v) => Math.round(v / n).toString(16).padStart(2, '0')).join('')
  return { blob: await toBlob(c, 'image/jpeg', 0.88), colour: hex }
}

// Named colours for the colour step and the Wardrobe filter.
export const COLOURS: { name: string; hex: string }[] = [
  { name: 'Red', hex: '#C8102E' },
  { name: 'Burgundy', hex: '#7C1320' },
  { name: 'Pink', hex: '#F2A7BB' },
  { name: 'Magenta', hex: '#C2177A' },
  { name: 'White', hex: '#F7F4EF' },
  { name: 'Cream', hex: '#EDE0C8' },
  { name: 'Beige', hex: '#C9B08F' },
  { name: 'Brown', hex: '#6B4A33' },
  { name: 'Black', hex: '#1E1A1C' },
  { name: 'Grey', hex: '#8C8C8C' },
  { name: 'Blue', hex: '#3E64A8' },
  { name: 'Denim', hex: '#5C7AA6' },
  { name: 'Green', hex: '#4F7A4A' },
  { name: 'Yellow', hex: '#E8C547' },
  { name: 'Gold', hex: '#D8B65A' },
  { name: 'Silver', hex: '#C7CDD6' },
  { name: 'Purple', hex: '#7A5AA6' },
  { name: 'Orange', hex: '#E0703A' },
]

export function nearestColour(hex: string) {
  const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
  const [r, g, b] = rgb(hex)
  let best = COLOURS[0], bestD = Infinity
  for (const c of COLOURS) {
    const [cr, cg, cb] = rgb(c.hex)
    // Weighted distance, closer to how eyes see colour than plain RGB.
    const d = 2 * (r - cr) ** 2 + 4 * (g - cg) ** 2 + 3 * (b - cb) ** 2
    if (d < bestD) { bestD = d; best = c }
  }
  return best
}

export const PATTERNS = ['Plain', 'Stripes', 'Checks', 'Floral', 'Print', 'Denim', 'Lace', 'Sequins']
