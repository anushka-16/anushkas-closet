import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router-dom'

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

/* Sticky note saying which build phase fills this page in. */
export function Soon({ phase, children }: { phase: number; children: ReactNode }) {
  return (
    <div className="sticky soon">
      <strong>coming in phase {phase}:</strong> {children}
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
