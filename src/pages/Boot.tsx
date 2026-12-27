import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Record } from '../ui/icons'
import './boot.css'

const SEEN_KEY = 'closet-boot-seen'

// The full boot plays at most once a day.
export function bootSeenToday() {
  try {
    return localStorage.getItem(SEEN_KEY) === new Date().toDateString()
  } catch {
    return false
  }
}

export default function Boot() {
  const navigate = useNavigate()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    try {
      localStorage.setItem(SEEN_KEY, new Date().toDateString())
    } catch {
      // Not remembered in private mode; the boot just plays again.
    }
    const started = Date.now()
    const tick = setInterval(() => {
      const p = Math.min(1, (Date.now() - started) / 1500)
      setProgress(p)
      if (p === 1) {
        clearInterval(tick)
        navigate('/', { replace: true })
      }
    }, 50)
    return () => clearInterval(tick)
  }, [navigate])

  const blocks = 16
  const filled = Math.round(progress * blocks)

  return (
    <button className="boot kiss-paper" onClick={() => navigate('/', { replace: true })} aria-label="Skip">
      <div className="boot-card">
        <div className="disp boot-masthead">Anushka's<br />Closet</div>
        <Record size={132} spinUp />
        <div className="boot-bar" aria-hidden="true">
          {Array.from({ length: blocks }, (_, i) => (
            <span key={i} className={i < filled ? 'on' : ''} />
          ))}
        </div>
        <div className="px boot-line">LOADING WARDROBE… {Math.round(progress * 100)}%</div>
        <div className="px boot-skip">tap to skip</div>
      </div>
    </button>
  )
}
