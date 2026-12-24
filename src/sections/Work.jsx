import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import racewalk from '../assets/work-racewalk.webp'
import racewalkNarrow from '../assets/work-racewalk-narrow.webp'
import Facets from '../components/Facets'
import Pieces from '../components/Pieces'
import { WORK_LINKS } from '../content/site'

// One project to a screen. On tall, wide screens the next one slides over the last.
export default function Work({ t }) {
  return (
    <section id="work" className="work">
      <div className="work-page work-main">
        <h2 className="wrap">{t.work.heading}</h2>
        <a href={WORK_LINKS.racewalk} target="_blank" rel="noreferrer">
          <picture className="work-shot">
            <source media="(max-width: 900px)" srcSet={racewalkNarrow} width="980" height="880" />
            <img src={racewalk} alt={t.work.racewalk.alt} width="2540" height="740" loading="lazy" />
          </picture>
          <span className="wrap work-text">
            <strong>{t.work.racewalk.title}</strong>
            <span>{t.work.racewalk.body}</span>
            <span className="work-link">{t.work.racewalk.link}<ArrowUpRight size={20} aria-hidden="true" /></span>
          </span>
        </a>
      </div>
      <div className="work-page work-second">
        <Facets tone="aqua" />
        <Pieces show="growth" className="work-canvas" />
        <p className="wrap work-text">
          <strong>{t.work.wealth.title}</strong>
          <span>{t.work.wealth.body}</span>
        </p>
      </div>
    </section>
  )
}
