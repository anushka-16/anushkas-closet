import { useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { Cherry } from '../ui/icons'
import './boot.css'

const UNLOCK_KEY = 'closet-unlocked'

export function isUnlocked() {
  try {
    return localStorage.getItem(UNLOCK_KEY) === '1'
  } catch {
    return false
  }
}

export function lock() {
  try {
    localStorage.removeItem(UNLOCK_KEY)
  } catch {
    // Nothing stored, so nothing to clear.
  }
}

// Phase 1: any 4 digits open the closet. Phase 2 checks the real passcode on Netlify.
export default function Unlock() {
  const navigate = useNavigate()
  const [digits, setDigits] = useState('')
  const [already] = useState(isUnlocked)

  useEffect(() => {
    if (digits.length < 4) return
    try {
      localStorage.setItem(UNLOCK_KEY, '1')
    } catch {
      // Private mode: you'll be asked again next time.
    }
    const t = setTimeout(() => navigate('/', { replace: true }), 250)
    return () => clearTimeout(t)
  }, [digits, navigate])

  if (already) return <Navigate to="/" replace />

  function press(d: string) {
    setDigits((prev) => (prev + d).slice(0, 4))
  }

  return (
    <div className="unlock kiss-paper">
      <div className="unlock-card">
        <Cherry size={34} />
        <div className="disp unlock-title">Only Anushka<br />gets in.</div>
        <div className="pin-dots" aria-label={`${digits.length} of 4 digits entered`}>
          {[0, 1, 2, 3].map((i) => <span key={i} className={i < digits.length ? 'on' : ''} />)}
        </div>
        <div className="keypad">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
            <button key={d} className="bevel" onClick={() => press(d)}>{d}</button>
          ))}
          <span />
          <button className="bevel" onClick={() => press('0')}>0</button>
          <button className="bevel" onClick={() => setDigits((prev) => prev.slice(0, -1))} aria-label="Delete">⌫</button>
        </div>
      </div>
    </div>
  )
}
