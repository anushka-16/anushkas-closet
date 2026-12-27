// One shared copy of the closet's pieces, so moving between pages doesn't refetch every time.

import { useCallback, useEffect, useState } from 'react'
import { api, errorText } from './api'
import type { Item } from './types'

let cache: Item[] | null = null
let pending: Promise<Item[]> | null = null
const listeners = new Set<(items: Item[]) => void>()

function publish(items: Item[]) {
  cache = items
  listeners.forEach((fn) => fn(items))
}

export function loadItems(force = false): Promise<Item[]> {
  if (cache && !force) return Promise.resolve(cache)
  if (!pending) {
    pending = api.items().then((items) => { publish(items); return items }).finally(() => { pending = null })
  }
  return pending
}

// Pieces added on another device show up when you come back to this tab.
if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && listeners.size) loadItems(true).catch(() => {})
  })
}

export function useItems() {
  const [items, setItems] = useState<Item[] | null>(cache)
  const [error, setError] = useState('')
  // items stays null if they never arrived, so "offline" is never mistaken for "empty closet".
  const reload = useCallback(() => {
    setError('')
    loadItems(true).catch((e) => setError(errorText(e, 'load')))
  }, [])
  useEffect(() => {
    listeners.add(setItems)
    reload()
    return () => { listeners.delete(setItems) }
  }, [reload])
  return { items, error, reload, clearError: () => setError('') }
}

export async function updateItem(id: string, patch: Partial<Item>) {
  const saved = await api.updateItem(id, patch)
  if (cache) publish(cache.map((it) => (it.id === id ? saved : it)))
  return saved
}

export async function deleteItem(item: Item) {
  await api.deleteItem(item.id)
  await api.deleteImage(item.image).catch(() => {}) // a leftover photo is harmless
  if (cache) publish(cache.filter((it) => it.id !== item.id))
}

export function itemAdded() {
  cache = null // next page view refetches
}
