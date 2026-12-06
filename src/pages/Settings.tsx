import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api, errorText } from '../api'
import { useSession } from '../session'
import { useTheme } from '../theme'
import { Soon, Toast, Window } from '../ui/bits'

/* Vibe tags: tap one to rename it, ✕ to remove it. Saved online so every device sees them. */
function VibeTags() {
  const [vibes, setVibes] = useState<string[] | null>(null)
  const [editing, setEditing] = useState<number | null>(null)
  const [draft, setDraft] = useState('')
  const [newVibe, setNewVibe] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    api.settings().then((s) => setVibes(s.vibes)).catch((e) => setError(errorText(e)))
  }, [])

  async function save(next: string[]) {
    const before = vibes
    setVibes(next)
    try {
      await api.saveSettings({ vibes: next })
    } catch (e) {
      setVibes(before)
      setError(errorText(e))
    }
  }

  function add() {
    const v = newVibe.trim()
    if (!v || !vibes || vibes.includes(v)) return
    setNewVibe('')
    save([...vibes, v])
  }

  function rename(i: number) {
    const v = draft.trim()
    setEditing(null)
    if (!vibes || !v || v === vibes[i]) return
    save(vibes.map((x, j) => (j === i ? v : x)))
  }

  return (
    <>
      <div className="px label">MY VIBE TAGS</div>
      {vibes === null ? (
        <div className="px label">{error || 'LOADING…'}</div>
      ) : (
        <div className="chips">
          {vibes.map((v, i) =>
            editing === i ? (
              <input
                key={i}
                autoFocus
                className="chip px"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onBlur={() => rename(i)}
                onKeyDown={(e) => e.key === 'Enter' && rename(i)}
                style={{ width: 120 }}
              />
            ) : (
              <span key={v} className="chip px" style={{ display: 'inline-flex', gap: 8 }}>
                <button className="plain" onClick={() => { setEditing(i); setDraft(v) }} aria-label={`Rename ${v}`}>{v}</button>
                <button className="plain" style={{ color: 'var(--cherry)' }} onClick={() => save(vibes.filter((x) => x !== v))} aria-label={`Remove ${v}`}>✕</button>
              </span>
            ),
          )}
        </div>
      )}
      <div className="row">
        <input
          className="px"
          value={newVibe}
          onChange={(e) => setNewVibe(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && add()}
          placeholder="add a vibe…"
          style={{ flex: 1, border: '1px solid #D8C9BE', borderRadius: 8, padding: '9px 12px', fontSize: 17, background: '#FBF8F4', color: '#1B1116' }}
        />
        <button className="bevel px" style={{ height: 40, padding: '0 16px', fontSize: 16 }} onClick={add}>ADD</button>
      </div>
      {error && <Toast text={error} onDone={() => setError('')} />}
    </>
  )
}

export function Settings() {
  const [theme, setTheme] = useTheme()
  const { lockNow } = useSession()
  const navigate = useNavigate()
  return (
    <div className="page">
      <Window title="SETTINGS">
        <div className="px label">APPEARANCE</div>
        <div className="row">
          <button className={`bevel px ${theme === 'light' ? 'cherry' : ''}`} style={{ flex: 1, height: 42 }} onClick={() => setTheme('light')}>☀ LIGHT</button>
          <button className={`bevel px ${theme === 'dark' ? 'cherry' : ''}`} style={{ flex: 1, height: 42 }} onClick={() => setTheme('dark')}>☾ DARK (BURGUNDY)</button>
        </div>
        <VibeTags />
        <Link to="/settings/photo" className="bevel px" style={{ height: 44, justifyContent: 'space-between', padding: '0 14px' }}>
          <span>MY PHOTO (FOR AUTO DRESS)</span><span>›</span>
        </Link>
        <button className="bevel ink px" style={{ height: 44 }} onClick={() => lockNow().then(() => navigate('/unlock', { replace: true }))}>
          LOCK CLOSET
        </button>
      </Window>
    </div>
  )
}

export function PhotoSetup() {
  return (
    <div className="page">
      <Window title="MY PHOTO">
        <div className="disp" style={{ fontSize: 24, fontWeight: 700 }}>One full-length photo.</div>
        <div className="sticky" style={{ padding: 12, fontSize: 19, lineHeight: 1.3 }}>
          stand straight, arms a little away from your body, plain wall, whole body in frame, fitted clothes
        </div>
        <div className="polaroid" style={{ alignSelf: 'center', width: 160 }}>
          <div className="shot script" style={{ aspectRatio: '1 / 1.6' }}>you</div>
        </div>
        <div className="row">
          <button className="bevel cherry px" style={{ flex: 1, height: 46 }}>USE THIS PHOTO</button>
          <button className="bevel px" style={{ flex: 1, height: 46 }}>TRY AGAIN</button>
        </div>
        <Soon phase={7}>upload your photo and tap your shoulders, neck, waist, wrists and feet once.</Soon>
      </Window>
    </div>
  )
}
