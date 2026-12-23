import React from 'react'
import { UserRound } from 'lucide-react'
import Facets from '../components/Facets'

export default function About({ t }) {
  return (
    <section id="about" className="about">
      <Facets tone="ink" />
      <div className="wrap about-grid">
        {/* Sample slot: swap for <img> and a name when there is a photo. */}
        <div className="portrait">
          <svg viewBox="0 0 200 220" aria-hidden="true"><polygon points="100,4 194,56 194,164 100,216 6,164 6,56" /></svg>
          <UserRound size={64} strokeWidth={1.3} aria-hidden="true" />
          <p>{t.about.portrait}</p>
        </div>
        <div className="about-text">
          <h2>{t.about.heading}</h2>
          <p>{t.about.body}</p>
        </div>
      </div>
    </section>
  )
}
