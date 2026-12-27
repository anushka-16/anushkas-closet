import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { Link } from 'react-router-dom'
import { api, errorText } from '../api'
import { CATEGORIES, pieceName, type Category } from '../catalog'
import { COLOURS, PATTERNS, asIs, finish, nearestColour, prepare, removeBackground, type Rect } from '../cutout'
import { itemAdded } from '../data'
import { useDevice } from '../device'
import { Toast, Window } from '../ui/bits'
import { Record as Vinyl } from '../ui/icons'
import './additem.css'

type Step = 'photo' | 'cutout' | 'crop' | 'category' | 'subcategory' | 'details' | 'saved'
const COUNTER: Record<Step, number> = { photo: 1, cutout: 2, crop: 2, category: 3, subcategory: 4, details: 5, saved: 6 }

interface Cut { blob: Blob; url: string; colour: string }

/* Drag a box over the photo to crop in close (for jewellery and small pieces). */
function Cropper({ src, onDone, onCancel }: { src: string; onDone: (r: Rect) => void; onCancel: () => void }) {
  const box = useRef<HTMLDivElement>(null)
  const [rect, setRect] = useState<Rect>({ x: 0.2, y: 0.2, w: 0.6, h: 0.6 })
  const start = useRef<{ x: number; y: number } | null>(null)

  function pos(e: ReactPointerEvent) {
    const b = box.current!.getBoundingClientRect()
    return { x: Math.min(1, Math.max(0, (e.clientX - b.left) / b.width)), y: Math.min(1, Math.max(0, (e.clientY - b.top) / b.height)) }
  }

  return (
    <>
      <div className="px label">DRAG A BOX AROUND THE PIECE</div>
      <div
        ref={box}
        className="crop-area"
        onPointerDown={(e) => { (e.target as Element).setPointerCapture(e.pointerId); start.current = pos(e) }}
        onPointerMove={(e) => {
          if (!start.current) return
          const p = pos(e), s = start.current
          setRect({ x: Math.min(s.x, p.x), y: Math.min(s.y, p.y), w: Math.abs(p.x - s.x), h: Math.abs(p.y - s.y) })
        }}
        onPointerUp={() => { start.current = null }}
      >
        <img src={src} alt="" draggable={false} />
        <div className="crop-box" style={{ left: `${rect.x * 100}%`, top: `${rect.y * 100}%`, width: `${rect.w * 100}%`, height: `${rect.h * 100}%` }} />
      </div>
      <div className="row">
        <button className="bevel cherry px btn" disabled={rect.w < 0.05 || rect.h < 0.05} onClick={() => onDone(rect)}>CUT THIS OUT</button>
        <button className="bevel px btn" onClick={onCancel}>BACK</button>
      </div>
    </>
  )
}

export default function AddItem() {
  const device = useDevice()
  const many = device !== 'phone'
  const [step, setStep] = useState<Step>('photo')
  const [queue, setQueue] = useState<File[]>([])
  const [photoUrl, setPhotoUrl] = useState('')
  const [progress, setProgress] = useState<{ label: string; f: number } | null>(null)
  const [cut, setCut] = useState<Cut | null>(null)
  const [failed, setFailed] = useState(false)
  const [category, setCategory] = useState<Category | null>(null)
  const [sub, setSub] = useState<string | undefined>()
  const [colour, setColour] = useState('')
  const [pattern, setPattern] = useState('Plain')
  const [name, setName] = useState('')
  const [vibe, setVibe] = useState<string | undefined>()
  const [vibes, setVibes] = useState<string[]>([])
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [dragOver, setDragOver] = useState(false)
  const camera = useRef<HTMLInputElement>(null)
  const gallery = useRef<HTMLInputElement>(null)
  const runId = useRef(0)
  const current = queue[0]

  useEffect(() => {
    api.settings().then((s) => setVibes(s.vibes)).catch(() => {})
  }, [])

  // Show the current photo and cut it out as soon as it's picked.
  useEffect(() => {
    if (!current) return
    const url = URL.createObjectURL(current)
    setPhotoUrl(url)
    runCutout()
    return () => URL.revokeObjectURL(url)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current])

  function pick(files: FileList | null) {
    const list = Array.from(files ?? []).filter((f) => f.type.startsWith('image/'))
    if (!list.length) return
    resetPiece()
    setQueue(many ? list : list.slice(0, 1))
    setStep('cutout')
  }

  function resetPiece() {
    if (cut) URL.revokeObjectURL(cut.url)
    setCut(null); setFailed(false); setCategory(null); setSub(undefined)
    setColour(''); setPattern('Plain'); setName(''); setVibe(undefined)
  }

  async function runCutout(crop?: Rect) {
    if (!current) return
    const run = ++runId.current // only the latest run may update the screen
    setStep('cutout'); setFailed(false); setProgress({ label: 'GETTING READY', f: 0 })
    try {
      const photo = await prepare(current, crop)
      const raw = await removeBackground(photo, (label, f) => run === runId.current && setProgress({ label, f }))
      const done = await finish(raw)
      if (run !== runId.current) return
      if (!done) throw new Error('empty')
      showCut(done)
    } catch {
      if (run === runId.current) setFailed(true)
    } finally {
      if (run === runId.current) setProgress(null)
    }
  }

  async function useAsIs() {
    if (!current) return
    try {
      showCut(await asIs(await prepare(current)))
    } catch {
      setError("THAT PHOTO CAN'T BE OPENED — TRY A JPEG OR PNG")
    }
  }

  function showCut(done: { blob: Blob; colour: string }) {
    if (cut) URL.revokeObjectURL(cut.url)
    setCut({ ...done, url: URL.createObjectURL(done.blob) })
    setColour(nearestColour(done.colour).name)
    setFailed(false)
  }

  function afterCut() {
    if (!category) setStep('category')
    else setStep('details')
  }

  function pickCategory(c: Category) {
    setCategory(c)
    setSub(undefined)
    setStep(c.subs.length ? 'subcategory' : 'details')
  }

  async function save() {
    if (!cut || !category) return
    setSaving(true)
    try {
      const { image } = await api.uploadImage(cut.blob)
      await api.addItem({
        category: category.key,
        subcategory: sub,
        name: name.trim() || `${colour} ${pieceName(category.key, sub)}`,
        colour,
        pattern,
        vibe,
        image,
      })
      itemAdded()
      setStep('saved')
    } catch (e) {
      setError(errorText(e))
    } finally {
      setSaving(false)
    }
  }

  function next() {
    resetPiece()
    const rest = queue.slice(1)
    setQueue(rest)
    setStep(rest.length ? 'cutout' : 'photo')
  }

  const remaining = queue.length - 1

  return (
    <div className="page">
      <Window title={`ADD A PIECE · ${COUNTER[step]}/6${queue.length > 1 ? ` · ${queue.length} PHOTOS LEFT` : ''}`}>
        <input ref={camera} type="file" accept="image/*" capture="environment" hidden onChange={(e) => { pick(e.target.files); e.target.value = '' }} />
        <input ref={gallery} type="file" accept="image/*" multiple={many} hidden onChange={(e) => { pick(e.target.files); e.target.value = '' }} />

        {step === 'photo' && (
          <div
            className={`dropzone ${dragOver ? 'over' : ''}`}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => { e.preventDefault(); setDragOver(false); pick(e.dataTransfer.files) }}
          >
            <div className="disp big">Shoot it on the floor.</div>
            <div className="px label">ONE PIECE · PLAIN BACKGROUND · GOOD LIGHT</div>
            <div className="row">
              {device !== 'desktop' && <button className="bevel cherry px btn" onClick={() => camera.current?.click()}>CAMERA</button>}
              <button className={`bevel px btn ${device === 'desktop' ? 'cherry' : ''}`} onClick={() => gallery.current?.click()}>
                {many ? 'CHOOSE PHOTOS' : 'GALLERY'}
              </button>
            </div>
            {device === 'desktop' && <div className="script hint">or drop photos here</div>}
          </div>
        )}

        {step === 'cutout' && (
          <>
            <div className="cut-stage">
              {progress ? (
                <div className="cut-busy">
                  <Vinyl size={84} />
                  <div className="px label">{progress.label}</div>
                  <div className="bar"><span style={{ width: `${Math.round(progress.f * 100)}%` }} /></div>
                </div>
              ) : failed ? (
                <div className="cut-busy">
                  <img src={photoUrl} alt="" className="cut-photo dim" />
                  <div className="px fail">COULDN'T CUT IT OUT</div>
                </div>
              ) : cut ? (
                <img src={cut.url} alt="Cut-out" className="cut-img" />
              ) : null}
            </div>
            {!progress && (
              <>
                {cut && !failed && <button className="bevel cherry px btn" onClick={afterCut}>LOOKS GOOD</button>}
                <div className="row">
                  <button className="bevel px btn" onClick={() => setStep('crop')}>CROP IN CLOSE</button>
                  <button className="bevel px btn" onClick={() => runCutout()}>TRY AGAIN</button>
                </div>
                <button className="plain px link" onClick={useAsIs}>use the photo without cutting it out</button>
              </>
            )}
          </>
        )}

        {step === 'crop' && photoUrl && (
          <Cropper src={photoUrl} onDone={(r) => runCutout(r)} onCancel={() => setStep('cutout')} />
        )}

        {step === 'category' && (
          <>
            <div className="row thumb-row">
              {cut && <img src={cut.url} alt="" className="thumb" />}
              <div className="px label">WHAT IS IT?</div>
            </div>
            <div className="grid2">
              {CATEGORIES.map((c) => (
                <button key={c.key} className="bevel poster big-btn" onClick={() => pickCategory(c)}>{c.label.toUpperCase()}</button>
              ))}
            </div>
          </>
        )}

        {step === 'subcategory' && category && (
          <>
            <div className="px label">WHICH {category.label.toUpperCase()}?</div>
            <div className="grid2">
              {category.subs.map((s) => (
                <button key={s.key} className="bevel poster big-btn" onClick={() => { setSub(s.key); setStep('details') }}>{s.label.toUpperCase()}</button>
              ))}
            </div>
            {category.key === 'accessories' && (
              <button className="plain px link" onClick={() => setStep('crop')}>small piece looking lost? → crop in close</button>
            )}
            <button className="plain px link dim" onClick={() => setStep('category')}>← change category</button>
          </>
        )}

        {step === 'details' && category && (
          <>
            <div className="row thumb-row">
              {cut && <img src={cut.url} alt="" className="thumb" />}
              <div className="px label">{(category.subs.find((s) => s.key === sub)?.label ?? category.label).toUpperCase()}</div>
            </div>

            <div className="px label">COLOUR {colour && <span className="script suggest">we think {colour.toLowerCase()}</span>}</div>
            <div className="swatches">
              {COLOURS.map((c) => (
                <button key={c.name} className={`swatch ${colour === c.name ? 'on' : ''}`} style={{ background: c.hex }} onClick={() => setColour(c.name)} aria-label={c.name} title={c.name} />
              ))}
            </div>

            <div className="px label">PATTERN</div>
            <div className="chips">
              {PATTERNS.map((p) => <button key={p} className={`chip px ${pattern === p ? 'on' : ''}`} onClick={() => setPattern(p)}>{p.toUpperCase()}</button>)}
            </div>

            <div className="px label">NAME</div>
            <input className="disp name-input" value={name} onChange={(e) => setName(e.target.value)} placeholder={`e.g. ${colour || 'Red'} ${pieceName(category.key, sub)}`} />

            {vibes.length > 0 && (
              <>
                <div className="px label">VIBE</div>
                <div className="chips">
                  {vibes.map((v) => <button key={v} className={`chip px ${vibe === v ? 'on' : ''}`} onClick={() => setVibe(vibe === v ? undefined : v)}>{v}</button>)}
                </div>
              </>
            )}

            <button className="bevel cherry px btn" disabled={saving} onClick={save}>{saving ? 'SAVING…' : 'SAVE'}</button>
          </>
        )}

        {step === 'saved' && (
          <>
            {cut && <img src={cut.url} alt="" className="cut-img small" />}
            <div className="poster saved">Saved to Wardrobe!</div>
            <div className="row">
              {remaining > 0 ? (
                <button className="bevel cherry px btn" onClick={next}>NEXT PHOTO ({remaining} LEFT)</button>
              ) : (
                <button className="bevel cherry px btn" onClick={next}>ADD ANOTHER</button>
              )}
              <Link to="/wardrobe" className="bevel px btn">SEE WARDROBE</Link>
            </div>
          </>
        )}
      </Window>
      {error && <Toast text={error} onDone={() => setError('')} />}
    </div>
  )
}
