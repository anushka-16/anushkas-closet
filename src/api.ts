// Talks to the Netlify function at /api. The session lives in an HttpOnly cookie, so the app
// never sees or stores the passcode.

import type { Example, Item, Look, Settings } from './types'

export class ApiError extends Error {
  constructor(public status: number, public code: string, public retryAt?: number) {
    super(code)
  }
}

let onLocked: () => void = () => {}
export function whenLocked(fn: () => void) {
  onLocked = fn
}

async function call<T>(path: string, init: RequestInit = {}): Promise<T> {
  let res: Response
  try {
    res = await fetch(`/api/${path}`, { credentials: 'same-origin', ...init })
  } catch {
    throw new ApiError(0, 'offline')
  }
  const body = res.headers.get('content-type')?.includes('json') ? await res.json() : null
  if (!res.ok) {
    if (res.status === 401 && body?.error === 'locked') onLocked()
    throw new ApiError(res.status, body?.error ?? 'server', body?.retryAt)
  }
  if (body === null) throw new ApiError(res.status, 'server') // a web page came back instead of data
  return body as T
}

const send = (method: string, body: unknown): RequestInit => ({
  method,
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify(body),
})

export interface SessionState {
  ok: boolean
  ready: boolean     // false until CLOSET_PASSCODE is set on Netlify
  pinLength: number
}

export const api = {
  session: () => call<SessionState>('session'),
  unlock: (passcode: string) => call<{ ok: true }>('unlock', send('POST', { passcode })),
  lock: () => call<{ ok: true }>('lock', { method: 'POST' }),

  items: () => call<Item[]>('items'),
  item: (id: string) => call<Item>(`items/${id}`),
  addItem: (item: Omit<Item, 'id' | 'createdAt'>) => call<Item>('items', send('POST', item)),
  updateItem: (id: string, patch: Partial<Item>) => call<Item>(`items/${id}`, send('PUT', patch)),
  deleteItem: (id: string) => call<{ ok: true }>(`items/${id}`, { method: 'DELETE' }),

  looks: () => call<Look[]>('looks'),
  look: (id: string) => call<Look>(`looks/${id}`),
  addLook: (look: Omit<Look, 'id' | 'createdAt'>) => call<Look>('looks', send('POST', look)),
  updateLook: (id: string, patch: Partial<Look>) => call<Look>(`looks/${id}`, send('PUT', patch)),
  deleteLook: (id: string) => call<{ ok: true }>(`looks/${id}`, { method: 'DELETE' }),

  // What PICK FOR ME learns from: yes and no votes, and outfits read from old photos.
  votes: () => call<Example[]>('votes'),
  addVote: (vote: Omit<Example, 'id' | 'createdAt'>) => call<Example>('votes', send('POST', vote)),
  deleteVote: (id: string) => call<{ ok: true }>(`votes/${id}`, { method: 'DELETE' }),
  photoOutfits: () => call<Example[]>('photo-outfits'),

  settings: () => call<Settings>('settings'),
  // null removes a setting (e.g. the photo).
  saveSettings: (patch: { [K in keyof Settings]?: Settings[K] | null }) => call<Settings>('settings', send('PUT', patch)),

  uploadImage: (file: Blob) =>
    call<{ image: string }>('images', { method: 'POST', headers: { 'content-type': file.type }, body: file }),
  deleteImage: (key: string) => call<{ ok: true }>(`images/${key}`, { method: 'DELETE' }),
  imageUrl: (key: string) => `/api/images/${key}`,
}

// Plain-language messages for the Errors states in the design.
export function errorText(err: unknown, doing: 'save' | 'load' = 'save') {
  const code = err instanceof ApiError ? err.code : 'server'
  if (doing === 'load') return code === 'offline' ? "CAN'T REACH THE CLOSET — YOU'RE OFFLINE" : "COULDN'T SYNC — TRY AGAIN"
  if (code === 'offline') return "COULDN'T SAVE — YOU'RE OFFLINE"
  if (code === 'too-large') return 'PHOTO TOO LARGE'
  return "COULDN'T SYNC — TRY AGAIN"
}
