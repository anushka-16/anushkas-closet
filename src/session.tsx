import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { api, whenLocked, type SessionState } from './api'

interface Session {
  state: SessionState | null   // null while checking
  failed: boolean              // couldn't reach the server at all
  refresh: () => Promise<void>
  setUnlocked: () => void
  lockNow: () => Promise<void>
}

const Ctx = createContext<Session | null>(null)

export function SessionProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<SessionState | null>(null)
  const [failed, setFailed] = useState(false)

  const refresh = useCallback(async () => {
    try {
      setState(await api.session())
      setFailed(false)
    } catch {
      setFailed(true)
    }
  }, [])

  useEffect(() => {
    refresh()
    // Any request that comes back "locked" (e.g. the cookie expired) sends you to the unlock screen.
    whenLocked(() => setState((s) => (s ? { ...s, ok: false } : s)))
  }, [refresh])

  const setUnlocked = useCallback(() => setState((s) => (s ? { ...s, ok: true } : s)), [])
  const lockNow = useCallback(async () => {
    await api.lock() // if this fails the closet is still unlocked, so let the caller say so
    setState((s) => (s ? { ...s, ok: false } : s))
  }, [])

  return <Ctx.Provider value={{ state, failed, refresh, setUnlocked, lockNow }}>{children}</Ctx.Provider>
}

export function useSession() {
  const s = useContext(Ctx)
  if (!s) throw new Error('useSession outside SessionProvider')
  return s
}
