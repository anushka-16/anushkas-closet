import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api, errorText } from '../api'
import { useItems } from '../data'
import { setOutfit } from '../outfit'
import { coreKey, learn, putOn, recommend, remember, type Pick } from '../taste'
import type { Example, Item, Look } from '../types'
import { Collage } from './Looks'
import { Loading, Toast, Window } from '../ui/bits'
import './pickforme.css'

const piecesOf = (p: Pick) => [...p.core, ...p.acc].filter((x): x is Item => !!x)

/* PICK FOR ME: a recommended outfit, a reason, and a yes or no that it learns from. */
export default function PickForMe() {
  const navigate = useNavigate()
  const { items, error: itemsError, reload } = useItems()
  const [votes, setVotes] = useState<Example[] | null>(null)
  const [past, setPast] = useState<{ photos: Example[]; looks: Look[] } | null>(null)
  const [pick, setPick] = useState<Pick | null>(null)
  const [last, setLast] = useState<{ vote: Example; pick: Pick } | null>(null)
  const [leaving, setLeaving] = useState<'' | 'yes' | 'no'>('')
  const [busy, setBusy] = useState(false)
  const [loadError, setLoadError] = useState('')
  const [error, setError] = useState('')
  const seen = useRef(new Set<string>())
  const started = useRef(false)

  const load = useCallback(() => {
    setLoadError('')
    Promise.all([api.votes(), api.photoOutfits(), api.looks()])
      .then(([v, photos, looks]) => { setVotes(v); setPast({ photos, looks }) })
      .catch((e) => setLoadError(errorText(e, 'load')))
  }, [])
  useEffect(load, [load])

  const taste = useMemo(() => (votes && past && items ? learn(votes, past.photos, past.looks, items) : null), [votes, past, items])

  const next = useCallback((from: typeof taste) => {
    if (!from || !items) return
    const p = recommend(from, items, seen.current)
    if (p) seen.current.add(coreKey(p.core.map((x) => x?.id)))
    setPick(p)
  }, [items])

  useEffect(() => {
    if (!taste || started.current) return
    started.current = true
    next(taste)
  }, [taste, next])

  if (!items || !taste || !past || !votes) {
    return <Loading error={loadError || (items ? '' : itemsError)} retry={() => { load(); reload() }} />
  }

  async function vote(liked: boolean) {
    if (!pick || busy) return
    setBusy(true)
    try {
      const saved = await api.addVote({ liked, pieces: piecesOf(pick).map(remember) })
      const all = [saved, ...votes!]
      setVotes(all)
      setLast({ vote: saved, pick })
      setLeaving(liked ? 'yes' : 'no')
      window.setTimeout(() => {
        next(learn(all, past!.photos, past!.looks, items!))
        setLeaving('')
        setBusy(false)
      }, 320)
    } catch (e) {
      setError(errorText(e))
      setBusy(false)
    }
  }

  async function undo() {
    if (!last || busy) return
    setBusy(true)
    try {
      await api.deleteVote(last.vote.id)
      setVotes(votes!.filter((v) => v.id !== last.vote.id))
      setPick(last.pick)
      setLast(null)
    } catch (e) {
      setError(errorText(e))
    } finally {
      setBusy(false)
    }
  }

  function wearIt() {
    setOutfit((o) => putOn(o, pick!))
    navigate('/')
  }

  const lacking = !items.some((it) => it.category === 'tops') ? 'a top' : !items.some((it) => it.category === 'bottoms') ? 'a skirt or jeans' : ''

  return (
    <div className="page">
      <Window title="PICK FOR ME">
        {pick ? (
          <>
            <div className={`pick-card grain ${leaving && `leave-${leaving}`}`} key={coreKey(piecesOf(pick).map((p) => p.id))}>
              <Collage pieces={piecesOf(pick)} />
            </div>
            <div className="script pick-why">{pick.why}</div>
            <div className="px label pick-list">{piecesOf(pick).map((p) => p.name).join(' · ')}</div>
            <div className="row">
              <button className="bevel poster pick-btn" onClick={() => vote(false)} disabled={busy}>✕ NOPE</button>
              <button className="bevel cherry poster pick-btn" onClick={() => vote(true)} disabled={busy}>♥ LOVE IT</button>
            </div>
            <button className="bevel ink px btn" onClick={wearIt} disabled={busy}>WEAR THIS</button>
          </>
        ) : (
          <div className="empty">
            <div className="disp">{lacking ? `Add ${lacking} first.` : "That's every match I've got."}</div>
            <div className="script" style={{ fontSize: 22, color: 'var(--ink-dim)' }}>{lacking ? 'then I can start picking' : 'new pieces mean new outfits'}</div>
            <div className="row">
              <Link to="/add" className="bevel cherry px" style={{ padding: '12px 22px', fontSize: 16 }}>+ ADD A PIECE</Link>
              {!lacking && <button className="bevel px" style={{ padding: '12px 22px', fontSize: 16 }} onClick={() => { seen.current.clear(); next(taste) }}>START AGAIN</button>}
            </div>
          </div>
        )}
        <div className="px label pick-foot">
          <span>LEARNED FROM {taste.seen} OUTFIT{taste.seen === 1 ? '' : 'S'}</span>
          {last && <button className="plain link px" onClick={undo} disabled={busy}>undo {last.vote.liked ? '♥' : '✕'}</button>}
        </div>
      </Window>
      {error && <Toast text={error} onDone={() => setError('')} />}
    </div>
  )
}
