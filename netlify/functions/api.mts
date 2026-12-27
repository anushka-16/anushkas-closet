// The closet's only server code: passcode check, session cookie, and storage in Netlify Blobs.
// The passcode lives in the CLOSET_PASSCODE environment variable on Netlify, never in the app.

import { createHmac, randomUUID, timingSafeEqual } from 'node:crypto'
import { getStore } from '@netlify/blobs'
import type { Config, Context } from '@netlify/functions'
import { DEFAULT_SETTINGS, type Example, type Item, type Look, type Settings } from '../../src/types'

const COOKIE = 'closet_session'
const SESSION_DAYS = 365
const MAX_IMAGE_BYTES = 5 * 1024 * 1024

const data = () => getStore({ name: 'closet', consistency: 'strong' })
const auth = () => getStore({ name: 'closet-auth', consistency: 'strong' })

const json = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...headers },
  })

// --- Passcode and session ------------------------------------------------------------

function passcode() {
  return process.env.CLOSET_PASSCODE?.trim() || ''
}

function sign(issued: string) {
  return createHmac('sha256', passcode()).update(`session:${issued}`).digest('hex')
}

function sameText(a: string, b: string) {
  // Compare fixed-length digests so the check takes the same time whatever was typed.
  const ha = createHmac('sha256', 'cmp').update(a).digest()
  const hb = createHmac('sha256', 'cmp').update(b).digest()
  return timingSafeEqual(ha, hb)
}

function readCookie(req: Request) {
  const raw = req.headers.get('cookie') || ''
  const hit = raw.split(';').map((p) => p.trim()).find((p) => p.startsWith(`${COOKIE}=`))
  return hit ? decodeURIComponent(hit.slice(COOKIE.length + 1)) : ''
}

function hasSession(req: Request) {
  if (!passcode()) return false
  const [issued, sig] = readCookie(req).split('.')
  if (!issued || !sig) return false
  const age = Date.now() - Number(issued)
  if (!(age >= 0 && age < SESSION_DAYS * 864e5)) return false
  return sameText(sig, sign(issued))
}

function sessionCookie(value: string, maxAge: number) {
  return `${COOKIE}=${encodeURIComponent(value)}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${maxAge}`
}

// Wrong guesses: 5 in a row locks that device for 15 minutes, 10 for a day.
// Across all devices, 30 wrong guesses in a day locks unlocking until that day is over.
// Devices that are already unlocked keep working.
interface Attempts { fails: number; lockedUntil: number; dayStart: number; dayFails: number }

async function checkLock(key: string): Promise<Attempts> {
  const a = ((await auth().get(key, { type: 'json' })) as Attempts | null) ?? { fails: 0, lockedUntil: 0, dayStart: Date.now(), dayFails: 0 }
  if (Date.now() - a.dayStart > 864e5) { a.dayStart = Date.now(); a.dayFails = 0 }
  return a
}

async function unlock(req: Request, context: Context) {
  if (!passcode()) return json({ error: 'not-set' }, 503)
  const ipKey = `ip/${context.ip || 'unknown'}`
  const [mine, all] = await Promise.all([checkLock(ipKey), checkLock('global')])
  const lockedUntil = Math.max(mine.lockedUntil, all.lockedUntil)
  if (lockedUntil > Date.now()) return json({ error: 'locked', retryAt: lockedUntil }, 429)

  const body = (await req.json().catch(() => ({}))) as { passcode?: string }
  if (typeof body.passcode === 'string' && sameText(body.passcode, passcode())) {
    await auth().delete(ipKey)
    const issued = String(Date.now())
    return json({ ok: true }, 200, { 'set-cookie': sessionCookie(`${issued}.${sign(issued)}`, SESSION_DAYS * 86400) })
  }

  mine.fails += 1
  if (mine.fails >= 10) mine.lockedUntil = Date.now() + 864e5
  else if (mine.fails % 5 === 0) mine.lockedUntil = Date.now() + 15 * 60e3
  all.dayFails += 1
  if (all.dayFails >= 30) all.lockedUntil = all.dayStart + 864e5
  await Promise.all([auth().setJSON(ipKey, mine), auth().setJSON('global', all)])
  const retryAt = Math.max(mine.lockedUntil, all.lockedUntil)
  return json({ error: 'wrong', retryAt: retryAt > Date.now() ? retryAt : undefined }, 401)
}

// --- Storage -------------------------------------------------------------------------

async function listJSON<T>(prefix: string): Promise<T[]> {
  const store = data()
  const { blobs } = await store.list({ prefix })
  const rows = await Promise.all(blobs.map((b) => store.get(b.key, { type: 'json' }) as Promise<T | null>))
  return rows.filter((r): r is T => r !== null)
}

async function collection<T extends { id: string; createdAt: string }>(req: Request, prefix: string, id?: string) {
  const store = data()
  if (!id) {
    if (req.method === 'GET') {
      const rows = await listJSON<T>(`${prefix}/`)
      return json(rows.sort((a, b) => b.createdAt.localeCompare(a.createdAt)))
    }
    if (req.method === 'POST') {
      const body = (await req.json()) as Omit<T, 'id' | 'createdAt'>
      const row = { ...body, id: randomUUID(), createdAt: new Date().toISOString() } as T
      await store.setJSON(`${prefix}/${row.id}`, row)
      return json(row, 201)
    }
    return json({ error: 'method' }, 405)
  }

  const key = `${prefix}/${id}`
  const existing = (await store.get(key, { type: 'json' })) as T | null
  if (!existing) return json({ error: 'not-found' }, 404)
  if (req.method === 'GET') return json(existing)
  if (req.method === 'PUT') {
    const body = (await req.json()) as Partial<T>
    const row = { ...existing, ...body, id: existing.id, createdAt: existing.createdAt }
    await store.setJSON(key, row)
    return json(row)
  }
  if (req.method === 'DELETE') {
    await store.delete(key)
    return json({ ok: true })
  }
  return json({ error: 'method' }, 405)
}

async function settings(req: Request) {
  const store = data()
  const current = ((await store.get('settings', { type: 'json' })) as Settings | null) ?? DEFAULT_SETTINGS
  if (req.method === 'GET') return json(current)
  if (req.method === 'PUT') {
    const next: Record<string, unknown> = { ...current, ...((await req.json()) as Partial<Settings>) }
    for (const k of Object.keys(next)) if (next[k] === null) delete next[k] // null removes a setting
    await store.setJSON('settings', next)
    return json(next)
  }
  return json({ error: 'method' }, 405)
}

// Pictures loaded in bulk from the back end have no type saved with them, so read it from the file itself.
function imageType(bytes: ArrayBuffer) {
  const [a, b] = new Uint8Array(bytes)
  return a === 0x52 && b === 0x49 ? 'image/webp' : a === 0xff && b === 0xd8 ? 'image/jpeg' : 'image/png'
}

async function images(req: Request, id?: string) {
  const store = data()
  if (!id && req.method === 'POST') {
    const type = req.headers.get('content-type') || ''
    if (!/^image\/(png|jpeg|webp)$/.test(type)) return json({ error: 'type' }, 415)
    const bytes = await req.arrayBuffer()
    if (bytes.byteLength > MAX_IMAGE_BYTES) return json({ error: 'too-large' }, 413)
    const key = randomUUID()
    await store.set(`images/${key}`, bytes, { metadata: { type } })
    return json({ image: key }, 201)
  }
  if (!id || !/^[0-9a-f-]{36}$/.test(id)) return json({ error: 'not-found' }, 404)
  if (req.method === 'GET') {
    const hit = await store.getWithMetadata(`images/${id}`, { type: 'arrayBuffer' })
    if (!hit) return json({ error: 'not-found' }, 404)
    return new Response(hit.data, {
      headers: { 'content-type': String(hit.metadata.type || imageType(hit.data)), 'cache-control': 'private, max-age=31536000, immutable' },
    })
  }
  if (req.method === 'DELETE') {
    await store.delete(`images/${id}`)
    return json({ ok: true })
  }
  return json({ error: 'method' }, 405)
}

// --- Router --------------------------------------------------------------------------

export default async (req: Request, context: Context) => {
  const [, , resource, id] = new URL(req.url).pathname.split('/') // /api/<resource>/<id>

  try {
    if (resource === 'session' && req.method === 'GET') {
      return json({ ok: hasSession(req), ready: Boolean(passcode()), pinLength: passcode().length || 6 })
    }
    if (resource === 'unlock' && req.method === 'POST') return await unlock(req, context)
    if (resource === 'lock' && req.method === 'POST') return json({ ok: true }, 200, { 'set-cookie': sessionCookie('', 0) })

    // Everything below needs a valid session.
    if (!hasSession(req)) return json({ error: 'locked' }, 401)
    if (resource === 'items') return await collection<Item>(req, 'items', id)
    if (resource === 'looks') return await collection<Look>(req, 'looks', id)
    if (resource === 'votes') return await collection<Example>(req, 'votes', id)
    // Outfits read from old photos: descriptions only, loaded from the back end. The photos aren't stored.
    if (resource === 'photo-outfits' && req.method === 'GET') return json((await data().get('photo-outfits', { type: 'json' })) ?? [])
    if (resource === 'settings') return await settings(req)
    if (resource === 'images') return await images(req, id)
    return json({ error: 'not-found' }, 404)
  } catch (err) {
    console.error(err)
    return json({ error: 'server' }, 500)
  }
}

export const config: Config = { path: '/api/*' }
