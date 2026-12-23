import React, { useState } from 'react'
import { ArrowLeft, ArrowRight, Star } from 'lucide-react'

// Sample content. Replace `reviews.items` in src/content with real quotes, then remove the sample label.
export default function Reviews({ t }) {
  const [index, setIndex] = useState(0)
  const { items } = t.reviews
  const go = (step) => setIndex((i) => (i + step + items.length) % items.length)
  return (
    <section id="reviews" className="reviews">
      <div className="wrap">
        <div className="reviews-head">
          <h2>{t.reviews.heading}</h2>
          <p className="sample">{t.reviews.sample}</p>
        </div>
        <div className="review-stage" aria-live="polite">
          {items.map((item, i) => (
            <figure key={i} className={i === index ? 'review is-current' : 'review'} aria-hidden={i !== index}>
              <p className="stars" role="img" aria-label={t.reviews.stars}>{[1, 2, 3, 4, 5].map((n) => <Star key={n} size={26} strokeWidth={1.8} aria-hidden="true" />)}</p>
              <blockquote>{item.quote}</blockquote>
              <figcaption><strong>{item.by}</strong> {item.job}</figcaption>
            </figure>
          ))}
        </div>
        <div className="review-nav">
          <button type="button" className="icon-button round" onClick={() => go(-1)} aria-label={t.reviews.previous}><ArrowLeft size={22} /></button>
          <button type="button" className="icon-button round" onClick={() => go(1)} aria-label={t.reviews.next}><ArrowRight size={22} /></button>
        </div>
      </div>
    </section>
  )
}
