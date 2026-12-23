import React, { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import Facets from '../components/Facets'
import Pieces from '../components/Pieces'
import { SERVICE_IDS } from '../content/site'

// One picture for the whole list. Pointing at a service changes it; on a phone, scrolling does.
export default function Services({ t, onPick }) {
  const [active, setActive] = useState(SERVICE_IDS[0])
  const list = useRef(null)

  useEffect(() => {
    const narrow = window.matchMedia('(max-width: 900px)')
    const seen = new IntersectionObserver((entries) => {
      if (!narrow.matches) return
      const entry = entries.find((e) => e.isIntersecting)
      if (entry) setActive(entry.target.dataset.id)
    }, { rootMargin: '-52% 0px -42% 0px' })
    for (const item of list.current.children) seen.observe(item)
    return () => seen.disconnect()
  }, [])

  return (
    <section id="services" className="services">
      <Facets tone="paper" />
      <div className="wrap services-grid">
        <h2>{t.services.heading}</h2>
        <div className="services-picture"><Pieces show={active} className="services-canvas" /></div>
        <ul className="service-list" ref={list}>
          {SERVICE_IDS.map((id) => {
            const { title, body } = t.services.items[id]
            return (
              <li key={id} data-id={id} className={id === active ? 'is-active' : undefined}>
                <a href="#contact" onClick={() => onPick(id)} onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(id)} onFocus={() => setActive(id)}>
                  <h3>{title}</h3>
                  <p>{body}</p>
                  <span className="service-pick">{t.services.pick}<ArrowRight size={20} aria-hidden="true" /></span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
