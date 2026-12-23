import React from 'react'
import { StageGem } from '../components/Gem'

// How complete the shape is at each step.
const STAGES = [0, 0.52, 0.72, 1]

export default function Process({ t }) {
  return (
    <section id="process" className="process">
      <div className="wrap">
        <h2>{t.process.heading}</h2>
        <ol className="steps">
          {t.process.steps.map((step, i) => (
            <li key={i}>
              <StageGem assembled={STAGES[i]} />
              <div>
                <h3>{i + 1}. {step.title}</h3>
                <p>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
