import React from 'react'
import { LiveGem } from '../components/Gem'
import Facets from '../components/Facets'

export default function Hero({ t }) {
  return (
    <section className="hero">
      <Facets tone="sun" />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1>{t.hero.heading.map((line) => <span key={line}>{line}</span>)}</h1>
          <p className="lead">{t.hero.lead}</p>
          <div className="actions">
            <a className="button button-ink" href="#contact">{t.hero.primary}</a>
            <a className="button button-line" href="#work">{t.hero.secondary}</a>
          </div>
        </div>
        <LiveGem label={t.hero.gem} />
      </div>
    </section>
  )
}
