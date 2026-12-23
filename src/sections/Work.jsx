import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import racewalk from '../assets/work-racewalk.webp'
import Facets from '../components/Facets'
import Pieces from '../components/Pieces'
import { WORK_LINKS } from '../content/site'

export default function Work({ t }) {
  return (
    <section id="work" className="work">
      <Facets tone="aqua" />
      <div className="wrap">
        <a className="work-main" href={WORK_LINKS.racewalk} target="_blank" rel="noreferrer">
          <span className="work-text">
            <strong>{t.work.racewalk.title}</strong>
            <span>{t.work.racewalk.body}</span>
            <span className="work-link">{t.work.racewalk.link}<ArrowUpRight size={20} aria-hidden="true" /></span>
          </span>
          <span className="work-shot"><img src={racewalk} alt={t.work.racewalk.alt} width="1148" height="352" loading="lazy" /></span>
        </a>
        <h2>{t.work.heading}</h2>
        <div className="work-second">
          <Pieces show="chart" className="work-canvas" />
          <p className="work-text">
            <strong>{t.work.wealth.title}</strong>
            <span>{t.work.wealth.body}</span>
          </p>
        </div>
      </div>
    </section>
  )
}
