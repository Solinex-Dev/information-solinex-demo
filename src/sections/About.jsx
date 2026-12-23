import React from 'react'
import { UserRound } from 'lucide-react'

export default function About({ t }) {
  return (
    <section id="about" className="about">
      <div className="wrap about-grid">
        <div>
          <h2>{t.about.heading}</h2>
          <p>{t.about.body}</p>
        </div>
        {/* Sample slot: swap for <img> and a name when there is a photo. */}
        <div className="portrait"><UserRound size={56} strokeWidth={1.4} aria-hidden="true" /><p>{t.about.portrait}</p></div>
      </div>
    </section>
  )
}
