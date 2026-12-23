import React, { useState } from 'react'
import { ArrowLeft, ArrowRight, Star } from 'lucide-react'
import Facets from '../components/Facets'

// Sample content. Replace `reviews.items` in src/content with real quotes, then remove the sample label.
export default function Reviews({ t }) {
  const [index, setIndex] = useState(0)
  const { items } = t.reviews
  const go = (step) => setIndex((i) => (i + step + items.length) % items.length)
  return (
    <section id="reviews" className="reviews">
      <Facets tone="paper" />
      <div className="wrap reviews-grid">
        <div className="reviews-head">
          <h2>{t.reviews.heading}</h2>
          <p className="sample">{t.reviews.sample}</p>
          <div className="review-nav">
            <button type="button" className="icon-button round" onClick={() => go(-1)} aria-label={t.reviews.previous}><ArrowLeft size={22} /></button>
            <button type="button" className="icon-button round" onClick={() => go(1)} aria-label={t.reviews.next}><ArrowRight size={22} /></button>
          </div>
        </div>
        <div className="bubble">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <polygon points="4,0 97,5 100,72 91,84 34,86 20,100 21,87 2,83" fill="#f9df4b" />
            <polygon points="4,0 97,5 60,40" fill="#fdeb86" />
            <polygon points="2,83 21,87 36,58" fill="#f3d139" />
            <polygon points="34,86 20,100 21,87" fill="#e4bd22" />
            <polygon points="97,5 100,72 78,50" fill="#f5d640" />
          </svg>
          <div className="review-stage" aria-live="polite">
            {items.map((item, i) => (
              <figure key={i} className={i === index ? 'review is-current' : 'review'} aria-hidden={i !== index}>
                <p className="stars" role="img" aria-label={t.reviews.stars}>{[1, 2, 3, 4, 5].map((n) => <Star key={n} size={28} strokeWidth={1.8} aria-hidden="true" />)}</p>
                <blockquote>{item.quote}</blockquote>
                <figcaption><strong>{item.by}</strong> {item.job}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
