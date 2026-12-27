import { useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { ApiError, api } from '../api'
import { useSession } from '../session'
import { Cherry } from '../ui/icons'
import './boot.css'

function minutesUntil(t: number) {
  return Math.max(1, Math.ceil((t - Date.now()) / 60000))
}

export default function Unlock() {
  const navigate = useNavigate()
  const { state, failed, refresh, setUnlocked } = useSession()
  const [digits, setDigits] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [wrong, setWrong] = useState(false)
  const pinLength = state?.pinLength ?? 6

  useEffect(() => {
    if (digits.length < pinLength || busy) return
    setBusy(true)
    api
      .unlock(digits)
      .then(() => {
        setUnlocked()
        navigate('/', { replace: true })
      })
      .catch((err) => {
        setDigits('')
        if (err instanceof ApiError && err.code === 'wrong') {
          setWrong(true)
          setTimeout(() => setWrong(false), 900)
          setMessage(err.retryAt ? `TOO MANY TRIES — WAIT ${minutesUntil(err.retryAt)} MIN` : 'MIS-MATCH! TRY AGAIN')
        } else if (err instanceof ApiError && err.code === 'locked' && err.retryAt) {
          setMessage(`TOO MANY TRIES — WAIT ${minutesUntil(err.retryAt)} MIN`)
        } else if (err instanceof ApiError && err.code === 'not-set') {
          setMessage('NO PASSCODE SET ON NETLIFY YET')
        } else {
          setMessage("CAN'T REACH THE CLOSET — CHECK YOUR CONNECTION")
        }
      })
      .finally(() => setBusy(false))
  }, [digits, pinLength, busy, navigate, setUnlocked])

  function press(d: string) {
    setMessage('')
    setDigits((prev) => (prev + d).slice(0, pinLength))
  }

  const notReady = state && !state.ready

  // Typing works too on the Mac or an iPad keyboard.
  useEffect(() => {
    if (failed || notReady || busy) return
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (/^[0-9]$/.test(e.key)) press(e.key)
      else if (e.key === 'Backspace') setDigits((prev) => prev.slice(0, -1))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  if (state?.ok) return <Navigate to="/" replace />

  return (
    <div className="unlock kiss-paper">
      <div className={`unlock-card ${wrong ? 'shake' : ''}`}>
        <Cherry size={34} />
        <div className="disp unlock-title">Only Anushka<br />gets in.</div>

        {failed ? (
          <>
            <div className="px unlock-msg">CAN'T REACH THE CLOSET</div>
            <button className="bevel px" style={{ padding: '10px 20px', fontSize: 16 }} onClick={refresh}>TRY AGAIN</button>
          </>
        ) : notReady ? (
          <div className="px unlock-msg">NO PASSCODE SET ON NETLIFY YET</div>
        ) : (
          <>
            <div className="pin-dots" aria-label={`${digits.length} of ${pinLength} digits entered`}>
              {Array.from({ length: pinLength }, (_, i) => <span key={i} className={i < digits.length ? 'on' : ''} />)}
            </div>
            <div className={`px unlock-msg ${message.startsWith('MIS') ? 'neon' : ''}`} aria-live="polite">{message || ' '}</div>
            <div className="keypad">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
                <button key={d} className="bevel" onClick={() => press(d)} disabled={busy}>{d}</button>
              ))}
              <span />
              <button className="bevel" onClick={() => press('0')} disabled={busy}>0</button>
              <button className="bevel" onClick={() => setDigits((prev) => prev.slice(0, -1))} aria-label="Delete">⌫</button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
