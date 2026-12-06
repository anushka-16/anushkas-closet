import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CATEGORIES, type Category } from '../catalog'
import { Soon, Window } from '../ui/bits'

type Step = 'photo' | 'cutout' | 'category' | 'subcategory' | 'details' | 'saved'
const ORDER: Step[] = ['photo', 'cutout', 'category', 'subcategory', 'details', 'saved']

export default function AddItem() {
  const [step, setStep] = useState<Step>('photo')
  const [category, setCategory] = useState<Category | null>(null)
  const n = ORDER.indexOf(step) + 1

  function pickCategory(c: Category) {
    setCategory(c)
    setStep(c.subs.length ? 'subcategory' : 'details')
  }

  return (
    <div className="page">
      <Window title={`ADD A PIECE · ${n}/6`}>
        {step === 'photo' && (
          <>
            <div className="disp" style={{ fontSize: 26, fontWeight: 700 }}>Shoot it on the floor.</div>
            <div className="px label">ONE PIECE · PLAIN BACKGROUND · GOOD LIGHT</div>
            <div className="row">
              <button className="bevel cherry px" style={{ flex: 1, height: 48, fontSize: 16 }} onClick={() => setStep('cutout')}>CAMERA</button>
              <button className="bevel px" style={{ flex: 1, height: 48, fontSize: 16 }} onClick={() => setStep('cutout')}>GALLERY</button>
            </div>
            <Soon phase={3}>real camera and gallery, several photos at once on iPad and Mac, drag and drop on Mac.</Soon>
          </>
        )}

        {step === 'cutout' && (
          <>
            <div className="disp" style={{ fontSize: 26, fontWeight: 700 }}>Cutting it out…</div>
            <div className="polaroid" style={{ alignSelf: 'center', width: 180 }}><div className="shot script">your cut-out</div></div>
            <div className="row">
              <button className="bevel cherry px" style={{ flex: 1, height: 44 }} onClick={() => setStep('category')}>LOOKS GOOD</button>
              <button className="bevel px" style={{ flex: 1, height: 44 }}>CROP IN CLOSE</button>
            </div>
            <Soon phase={3}>background removal on your device, with a retry if it misses.</Soon>
          </>
        )}

        {step === 'category' && (
          <>
            <div className="px label">WHAT IS IT?</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {CATEGORIES.map((c) => (
                <button key={c.key} className="bevel poster" style={{ height: 70, fontSize: 22 }} onClick={() => pickCategory(c)}>
                  {c.label.toUpperCase()}
                </button>
              ))}
            </div>
          </>
        )}

        {step === 'subcategory' && category && (
          <>
            <div className="px label">WHICH {category.label.toUpperCase()}?</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {category.subs.map((s) => (
                <button key={s.key} className="bevel poster" style={{ height: 60, fontSize: 20 }} onClick={() => setStep('details')}>
                  {s.label.toUpperCase()}
                </button>
              ))}
            </div>
            {category.key === 'accessories' && (
              <button className="px" style={{ background: 'none', border: 'none', color: 'var(--cherry)', cursor: 'pointer', fontSize: 15 }} onClick={() => setStep('cutout')}>
                small piece? → crop in close
              </button>
            )}
          </>
        )}

        {step === 'details' && (
          <>
            <div className="px label">COLOUR · PATTERN · NAME · VIBE</div>
            <input className="disp" placeholder="Name it (e.g. Red plaid blazer)" style={{ fontSize: 18, padding: '10px 12px', borderRadius: 8, border: '1px solid #D8C9BE' }} />
            <button className="bevel cherry px" style={{ height: 48, fontSize: 16 }} onClick={() => setStep('saved')}>SAVE</button>
            <Soon phase={3}>colour suggested from the photo, pattern, and your vibe tags.</Soon>
          </>
        )}

        {step === 'saved' && (
          <>
            <div className="poster" style={{ fontSize: 40, color: 'var(--cherry)', textAlign: 'center', animation: 'popin .4s' }}>Saved to Wardrobe!</div>
            <div className="row">
              <button className="bevel cherry px" style={{ flex: 1, height: 46 }} onClick={() => setStep('photo')}>ADD ANOTHER</button>
              <Link to="/wardrobe" className="bevel px" style={{ flex: 1, height: 46 }}>SEE WARDROBE</Link>
            </div>
          </>
        )}
      </Window>
    </div>
  )
}
