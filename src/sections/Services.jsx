import React from 'react'
import { SERVICE_IDS } from '../content/site'

export default function Services({ t, onPick }) {
  return (
    <section id="services" className="services">
      <div className="wrap">
        <h2>{t.services.heading}</h2>
        <ul className="service-list">
          {SERVICE_IDS.map((id) => {
            const { title, body } = t.services.items[id]
            return (
              <li key={id}>
                <a href="#contact" onClick={() => onPick(id)}>
                  <h3>{title}</h3>
                  <p>{body}</p>
                  <span className="service-pick">{t.services.pick}</span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
