import React, { useEffect, useRef, useState } from 'react'
import Facets from '../components/Facets'
import Pieces from '../components/Pieces'

const SCENES = ['loose', 'plan', 'build', 'done']

// One wide scene: loose pieces become a finished shop. It plays through once, then follows the visitor.
export default function Process({ t }) {
  const [step, setStep] = useState(0)
  const [played, setPlayed] = useState(false)
  const scene = useRef(null)

  useEffect(() => {
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      seen.disconnect()
      setPlayed(true)
    }, { threshold: 0.6 })
    seen.observe(scene.current)
    return () => seen.disconnect()
  }, [])

  useEffect(() => {
    if (!played || step === SCENES.length - 1) return
    const timer = setTimeout(() => setStep(step + 1), step ? 2300 : 2600)
    return () => clearTimeout(timer)
  }, [played, step])

  const choose = (i) => { setPlayed(false); setStep(i) }

  return (
    <section id="process" className="process">
      <Facets tone="mist" />
      <div className="wrap">
        <h2>{t.process.heading}</h2>
        <div ref={scene}><Pieces show={SCENES[step]} className="process-canvas" /></div>
        <ol className="steps">
          {t.process.steps.map((item, i) => (
            <li key={i} className={i <= step ? 'is-reached' : undefined}>
              <h3><button type="button" aria-pressed={i === step} onClick={() => choose(i)} onPointerEnter={(e) => e.pointerType === 'mouse' && choose(i)}>{i + 1}. {item.title}</button></h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
