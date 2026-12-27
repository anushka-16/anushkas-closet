import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api, errorText } from '../api'
import { POINTS, guessPoints, withDefaults, type PointKey } from '../body'
import { asIs, finish, prepare, removeBackground } from '../cutout'
import type { BodyPoints, Settings } from '../types'
import { BodyStage } from '../ui/BodyStage'
import { Loading, Toast, Window } from '../ui/bits'
import { Record as Vinyl } from '../ui/icons'
import './autodress.css'
import './item.css'

type Step = 'loading' | 'intro' | 'cutting' | 'preview' | 'failed' | 'mark' | 'saving' | 'have'
interface Draft { url: string; blob: Blob; aspect: number }

/* The pose, drawn as a simple outline with the dots I'll be marking. */
function PoseFigure({ active }: { active?: PointKey }) {
  const dots: Record<PointKey, [number, number]> = {
    head: [40, 8], neck: [40, 34], shoulderL: [21, 43], shoulderR: [59, 43],
    waist: [40, 85], wristL: [10, 104], wristR: [70, 104], feet: [40, 192],
  }
  return (
    <svg className="pose" viewBox="0 0 80 200" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="40" cy="20" rx="10" ry="12" />
        <path d="M36 32 v5 M44 32 v5 M21 43 Q40 38 59 43 L62 70 L58 86 L62 130 L58 188 H46 L41 120 L39 120 L34 188 H22 L18 130 L22 86 L18 70 Z" />
        <path d="M21 44 L13 76 L9 104 M59 44 L67 76 L71 104" />
      </g>
      {(Object.keys(dots) as PointKey[]).map((k) => (
        <circle key={k} cx={dots[k][0]} cy={dots[k][1]} r={k === active ? 5 : 3.2} className={k === active ? 'on' : ''} />
      ))}
    </svg>
  )
}

/* Draggable dots on my photo. Tap the photo to move the chosen dot there. */
function Marker({ image, aspect, points, setPoints, active, setActive }: {
  image: string
  aspect: number
  points: BodyPoints
  setPoints: (p: BodyPoints) => void
  active: PointKey
  setActive: (k: PointKey) => void
}) {
  const dragging = useRef<PointKey | null>(null)
  const at = (e: PointerEvent<HTMLDivElement>): [number, number] => {
    const r = e.currentTarget.getBoundingClientRect()
    const clamp = (v: number) => Math.min(1, Math.max(0, v))
    return [clamp((e.clientX - r.left) / r.width), clamp((e.clientY - r.top) / r.height)]
  }
  return (
    <BodyStage image={image} aspect={aspect} className="mark-stage">
      <div
        className="mark-layer"
        onPointerDown={(e) => {
          const dot = (e.target as HTMLElement).closest<HTMLElement>('[data-point]')
          const key = (dot?.dataset.point as PointKey) ?? active
          dragging.current = key
          setActive(key)
          e.currentTarget.setPointerCapture(e.pointerId)
          if (!dot) setPoints({ ...points, [key]: at(e) })
        }}
        onPointerMove={(e) => {
          if (dragging.current) setPoints({ ...points, [dragging.current]: at(e) })
        }}
        onPointerUp={() => { dragging.current = null }}
        onPointerCancel={() => { dragging.current = null }}
      >
        {POINTS.map(({ key, label }) => (
          <span
            key={key}
            data-point={key}
            className={`dot ${key === active ? 'on' : ''}`}
            style={{ left: `${points[key][0] * 100}%`, top: `${points[key][1] * 100}%` }}
          >
            <span className="px dot-label">{label}</span>
          </span>
        ))}
      </div>
    </BodyStage>
  )
}

export default function PhotoSetup() {
  const navigate = useNavigate()
  const [step, setStep] = useState<Step>('loading')
  const [saved, setSaved] = useState<Settings['photo']>()
  const [draft, setDraft] = useState<Draft | null>(null)
  const [points, setPoints] = useState<BodyPoints | null>(null)
  const [active, setActive] = useState<PointKey>('head')
  const [progress, setProgress] = useState({ label: '', f: 0 })
  const [confirmRemove, setConfirmRemove] = useState(false)
  const [error, setError] = useState('')
  const [loadError, setLoadError] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const runId = useRef(0)

  const load = useCallback(() => {
    setLoadError('')
    api.settings()
      .then((s) => {
        setSaved(s.photo)
        setStep(s.photo ? (s.photo.points ? 'have' : 'mark') : 'intro')
        if (s.photo) setPoints(s.photo.points ? withDefaults(s.photo.points) : null)
      })
      .catch((e) => setLoadError(errorText(e, 'load')))
  }, [])
  useEffect(load, [load])

  // A saved photo without points yet: guess them from the stored cut-out.
  useEffect(() => {
    if (step !== 'mark' || points) return
    const src = draft?.blob ?? (saved ? fetch(api.imageUrl(saved.image)).then((r) => r.blob()) : null)
    if (!src) return
    Promise.resolve(src).then(guessPoints).then(setPoints).catch(() => setError("Couldn't read the photo. Try again."))
  }, [step, points, draft, saved])

  useEffect(() => () => { if (draft) URL.revokeObjectURL(draft.url) }, [draft])

  async function adopt(blob: Blob) {
    const bmp = await createImageBitmap(blob)
    setDraft({ url: URL.createObjectURL(blob), blob, aspect: bmp.width / bmp.height })
  }

  async function pick(file: File | undefined) {
    if (!file) return
    const run = ++runId.current
    setStep('cutting')
    setProgress({ label: 'GETTING READY…', f: 0 })
    try {
      const photo = await prepare(file)
      const raw = await removeBackground(photo, (label, f) => run === runId.current && setProgress({ label, f }))
      const done = await finish(raw)
      if (run !== runId.current) return
      if (!done) { await adopt(photo); setStep('failed'); return }
      await adopt(done.blob)
      setStep('preview')
    } catch {
      if (run !== runId.current) return
      try { await adopt(await prepare(file)) } catch { setError("That photo couldn't be opened. Try another."); setStep(saved ? 'have' : 'intro'); return }
      setStep('failed')
    }
  }

  async function keepAsIs() {
    if (!draft) return
    const { blob } = await asIs(draft.blob)
    await adopt(blob)
    toMarking()
  }

  function toMarking() {
    setPoints(null)
    setActive('head')
    setStep('mark')
  }

  async function save() {
    if (!points) return
    setStep('saving')
    try {
      let image = saved?.image
      let aspect = saved?.aspect ?? 0.45
      if (draft) {
        image = (await api.uploadImage(draft.blob)).image
        aspect = draft.aspect
      }
      if (!image) return
      await api.saveSettings({ photo: { image, aspect, points } })
      if (draft && saved?.image && saved.image !== image) api.deleteImage(saved.image).catch(() => {})
      navigate('/auto-dress')
    } catch (e) {
      setError(errorText(e))
      setStep('mark')
    }
  }

  async function remove() {
    if (!saved) return
    setConfirmRemove(false)
    try {
      await api.saveSettings({ photo: null })
      api.deleteImage(saved.image).catch(() => {})
      setSaved(undefined)
      setPoints(null)
      setStep('intro')
    } catch (e) {
      setError(errorText(e))
    }
  }

  const fileInput = (
    <input ref={input} type="file" accept="image/*" hidden onChange={(e) => { pick(e.target.files?.[0]); e.target.value = '' }} />
  )
  const chooseBtn = (label: string, primary = true) => (
    <button className={`bevel ${primary ? 'cherry' : ''} px`} style={{ flex: 1, height: 46 }} onClick={() => input.current?.click()}>{label}</button>
  )
  const image = draft?.url ?? saved?.image
  const aspect = draft?.aspect ?? saved?.aspect ?? 0.45
  const activeHint = POINTS.find((p) => p.key === active)?.hint

  return (
    <div className="page">
      {fileInput}
      <Window title="MY PHOTO" wide={step === 'mark'}>
        {step === 'loading' && <Loading error={loadError} retry={load} />}

        {step === 'intro' && (
          <>
            <div className="disp" style={{ fontSize: 26, fontWeight: 700 }}>One full-length photo of you.</div>
            <div className="howto">
              <PoseFigure />
              <ul className="howto-list">
                <li>head to feet, facing the camera, standing straight</li>
                <li>a plain wall and good, even light</li>
                <li>fitted, plain clothes, like a tank top and leggings</li>
                <li>arms a little away from your body</li>
                <li>phone at waist height, on a timer or with a friend</li>
              </ul>
            </div>
            <div className="row">{chooseBtn('TAKE OR CHOOSE A PHOTO')}</div>
            <div className="px private-note">🔒 your photo stays private, behind your passcode like the rest of your closet.</div>
          </>
        )}

        {step === 'cutting' && (
          <div className="cutting">
            <Vinyl size={84} />
            <div className="px">{progress.label}</div>
            {progress.f > 0 && progress.f < 1 && <div className="np-track" style={{ width: 220 }}><span style={{ width: `${progress.f * 100}%` }} /></div>}
          </div>
        )}

        {(step === 'preview' || step === 'failed') && draft && (
          <>
            <BodyStage image={draft.url} aspect={draft.aspect} className="preview-stage" />
            {step === 'failed' && (
              <div className="sticky" style={{ padding: 12, fontSize: 19 }}>couldn't cut you out of that one. try a plainer wall, or use it as it is.</div>
            )}
            <div className="row">
              {step === 'preview'
                ? <button className="bevel cherry px" style={{ flex: 1, height: 46 }} onClick={toMarking}>USE THIS PHOTO</button>
                : <button className="bevel cherry px" style={{ flex: 1, height: 46 }} onClick={keepAsIs}>USE IT AS IS</button>}
              {chooseBtn('TRY AGAIN', false)}
            </div>
          </>
        )}

        {(step === 'mark' || step === 'saving') && image && (
          <div className="mark">
            <div className="mark-side">
              <div className="disp" style={{ fontSize: 22, fontWeight: 700 }}>Check your dots.</div>
              <div className="px label">DRAG ANY DOT THAT'S OFF, OR PICK ONE BELOW AND TAP THE PHOTO.</div>
              <div className="point-chips">
                {POINTS.map((p) => (
                  <button key={p.key} className={`chip px ${active === p.key ? 'on' : ''}`} onClick={() => setActive(p.key)}>{p.label}</button>
                ))}
              </div>
              <div className="mark-hint">
                <PoseFigure active={active} />
                <span className="script">{activeHint}</span>
              </div>
              <button className="bevel cherry px" style={{ height: 48 }} disabled={!points || step === 'saving'} onClick={save}>
                {step === 'saving' ? 'SAVING…' : 'SAVE & DRESS ME'}
              </button>
              {saved?.points && !draft && <button className="bevel px" style={{ height: 40 }} onClick={() => setStep('have')}>CANCEL</button>}
            </div>
            {points
              ? <Marker image={image} aspect={aspect} points={points} setPoints={setPoints} active={active} setActive={setActive} />
              : <div className="body-stage mark-stage cutting"><Vinyl size={64} /><div className="px">FINDING YOU…</div></div>}
          </div>
        )}

        {step === 'have' && saved && (
          <>
            <BodyStage image={saved.image} aspect={saved.aspect} className="preview-stage" />
            <Link to="/auto-dress" className="bevel cherry poster" style={{ height: 50, fontSize: 20 }}>AUTO DRESS ME</Link>
            <div className="row">
              <button className="bevel px" style={{ flex: 1, height: 44 }} onClick={() => setStep('mark')}>FIX MY DOTS</button>
              {chooseBtn('REPLACE PHOTO', false)}
            </div>
            <button className="plain px remove-photo" onClick={() => setConfirmRemove(true)}>remove my photo</button>
            <div className="px private-note">🔒 your photo stays private, behind your passcode.</div>
          </>
        )}
      </Window>

      {confirmRemove && (
        <div className="confirm-veil" onClick={() => setConfirmRemove(false)}>
          <div className="confirm" onClick={(e) => e.stopPropagation()}>
            <div className="confirm-title disp">Remove your photo?</div>
            <div className="px">AUTO DRESS will ask for a new one next time.</div>
            <div className="row">
              <button className="bevel px" style={{ flex: 1, height: 44 }} onClick={() => setConfirmRemove(false)}>KEEP IT</button>
              <button className="bevel cherry px" style={{ flex: 1, height: 44 }} onClick={remove}>REMOVE</button>
            </div>
          </div>
        </div>
      )}
      {error && <Toast text={error} onDone={() => setError('')} />}
    </div>
  )
}
