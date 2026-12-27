import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Record } from './icons'

/* Dark newsprint header with a huge Bodoni title, used on category and list pages. */
export function PageHeader({ title, back, right }: { title: string; back?: string; right?: ReactNode }) {
  return (
    <header className="page-header grain">
      {back && <Link to={back} className="px back" aria-label="Back">←</Link>}
      <h1 className="disp">{title}</h1>
      {right && <div className="px right">{right}</div>}
    </header>
  )
}

/* A small retro window used for content panels and dialogs. */
export function Window({ title, children, wide }: { title: string; children: ReactNode; wide?: boolean }) {
  return (
    <section className={`mini-window ${wide ? 'wide' : ''}`}>
      <div className="mini-title px">
        <span className="lights"><i /><i /><i /></span>
        {title}
      </div>
      <div className="mini-body">{children}</div>
    </section>
  )
}

/* What a page shows until its pieces arrive, or if they can't. */
export function Loading({ error, retry }: { error?: string; retry?: () => void }) {
  return (
    <div className="empty" role="status">
      {error ? (
        <>
          <div className="px load-error">{error}</div>
          {retry && <button className="bevel cherry px" style={{ padding: '12px 22px', fontSize: 16 }} onClick={retry}>TRY AGAIN</button>}
        </>
      ) : (
        <>
          <Record size={64} />
          <div className="px label">LOADING…</div>
        </>
      )}
    </div>
  )
}

/* Pill message for the Errors states: couldn't save, couldn't sync, photo too large. */
export function Toast({ text, onDone }: { text: string; onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3500)
    return () => clearTimeout(t)
  }, [text, onDone])
  return <div className="toast px" role="status">{text}</div>
}
