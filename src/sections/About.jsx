import React, { useEffect, useRef, useState } from 'react'
import Facets from '../components/Facets'

// One browser window drawn twice, line for line: as a plan and as the finished site.
function Plan() {
  return (
    <svg className="about-plan" viewBox="0 0 640 460" aria-hidden="true">
      <rect x="4" y="4" width="632" height="452" rx="10" />
      <path d="M4 48H636M28 26h12M52 26h12M76 26h12" />
      <path d="M40 80H600V262H40ZM40 80 600 262M600 80 40 262" />
      <path d="M40 292H216V424H40ZM232 292H408V424H232ZM424 292H600V424H424Z" />
      <path d="M58 394h100M250 394h100M442 394h100" />
    </svg>
  )
}

function Finished() {
  return (
    <svg className="about-finished" viewBox="0 0 640 460" aria-hidden="true">
      <rect x="4" y="4" width="632" height="452" rx="10" fill="#fff" />
      <path d="M14 4H626a10 10 0 0 1 10 10V48H4V14A10 10 0 0 1 14 4Z" fill="#f9df4b" />
      <g fill="#0f3841"><circle cx="34" cy="26" r="6" /><circle cx="58" cy="26" r="6" /><circle cx="82" cy="26" r="6" /></g>
      <path d="M40 80H600V262H40Z" fill="#60c5bf" />
      <path d="M40 262V196L150 118 236 262Z" fill="#368f90" />
      <path d="M150 118 236 262H360Z" fill="#307a76" />
      <path d="M236 262 402 96 470 262Z" fill="#256591" />
      <path d="M402 96 470 262H600V214Z" fill="#3cadcf" />
      <path d="M520 98 548 112V142L520 156 492 142V112Z" fill="#fdf3b4" />
      <path d="M40 292H216V424H40Z" fill="#fdf3b4" /><path d="M40 292H216L40 372Z" fill="#f9df4b" />
      <path d="M232 292H408V424H232Z" fill="#d9f0ec" /><path d="M232 292H408L232 372Z" fill="#4bae97" />
      <path d="M424 292H600V424H424Z" fill="#d9ecf5" /><path d="M424 292H600L424 372Z" fill="#256591" />
      <path d="M58 394h100M250 394h100M442 394h100" stroke="#0f3841" strokeWidth="8" strokeLinecap="round" />
    </svg>
  )
}

export default function About({ t }) {
  const picture = useRef(null)
  const [drawn, setDrawn] = useState(false)

  useEffect(() => {
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      seen.disconnect()
      setDrawn(true)
    }, { threshold: 0.5 })
    seen.observe(picture.current)
    return () => seen.disconnect()
  }, [])

  return (
    <section id="about" className="about">
      <Facets tone="ink" />
      <div className="wrap about-grid">
        <div className="about-text">
          <h2>{t.about.heading}</h2>
          <p>{t.about.body}</p>
        </div>
        <div ref={picture} className={drawn ? 'about-picture is-drawn' : 'about-picture'}>
          <Plan />
          <Finished />
          <svg className="about-edge" viewBox="0 0 640 460" aria-hidden="true"><path d="M345.6 0 268.8 460" /></svg>
        </div>
      </div>
    </section>
  )
}
