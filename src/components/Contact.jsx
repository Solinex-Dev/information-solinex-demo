import React, { useRef, useState } from 'react'
import { Mail, Phone } from 'lucide-react'
import { CONTACT, TOPIC_IDS } from '../content/site'

const EMPTY = { name: '', contact: '', message: '', website: '' }

export default function Contact({ t, language, topic, onTopic }) {
  const [values, setValues] = useState(EMPTY)
  const [missing, setMissing] = useState([])
  const [state, setState] = useState('idle')
  const form = useRef(null)

  const change = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    setMissing((m) => m.filter((n) => n !== name))
  }

  const topicTitle = t.services.items[topic].title

  const submit = async (e) => {
    e.preventDefault()
    const empty = ['name', 'contact', 'message'].filter((n) => !values[n].trim())
    setMissing(empty)
    if (empty.length) {
      form.current.elements[empty[0]].focus()
      return
    }
    setState('sending')
    try {
      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ 'form-name': 'brief', topic, language, ...values }).toString(),
      })
      if (!response.ok) throw new Error(String(response.status))
      setValues(EMPTY)
      setState('done')
    } catch {
      setState('failed')
    }
  }

  const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Solinex: ${topicTitle}`)}&body=${encodeURIComponent(`${values.message}\n\n${values.name}\n${values.contact}`)}`

  const field = (name, label, props = {}) => {
    const Tag = props.rows ? 'textarea' : 'input'
    const bad = missing.includes(name)
    return (
      <div className="field">
        <label htmlFor={`f-${name}`}>{label}</label>
        <Tag id={`f-${name}`} name={name} value={values[name]} onChange={change} aria-invalid={bad} aria-describedby={bad ? `e-${name}` : undefined} {...props} />
        {bad && <p className="field-error" id={`e-${name}`}>{t.contact.required}</p>}
      </div>
    )
  }

  return (
    <section id="contact" className="contact">
      <div className="wrap contact-grid">
        <div className="contact-intro">
          <h2>{t.contact.heading}</h2>
          <p className="lead">{t.contact.lead}</p>
          <div className="direct">
            <p>{t.contact.direct}</p>
            <a href={`mailto:${CONTACT.email}`}><Mail size={20} aria-hidden="true" />{CONTACT.email}</a>
            <a href={`tel:${CONTACT.phone}`}><Phone size={20} aria-hidden="true" />{CONTACT.phoneLabel}</a>
          </div>
        </div>

        {state === 'done' ? (
          <div className="sheet sent" role="status">
            <h3>{t.contact.done}</h3>
            <p>{t.contact.doneBody}</p>
            <button type="button" className="button button-ink" onClick={() => setState('idle')}>{t.contact.again}</button>
          </div>
        ) : (
          <form ref={form} className="sheet" name="brief" onSubmit={submit} noValidate>
            <fieldset>
              <legend>{t.contact.topic}</legend>
              <div className="topics">
                {TOPIC_IDS.map((id) => (
                  <label key={id} className="topic">
                    <input type="radio" name="topic" value={id} checked={topic === id} onChange={() => onTopic(id)} />
                    <span>{t.services.items[id].title}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            {field('message', t.contact.message, { rows: 5 })}
            <div className="field-row">
              {field('name', t.contact.name, { autoComplete: 'name' })}
              {field('contact', t.contact.reach, { placeholder: t.contact.reachHint })}
            </div>
            <p className="trap" aria-hidden="true">
              <label>Website <input name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={change} /></label>
            </p>
            {state === 'failed' && (
              <p className="failed" role="alert">{t.contact.failed} <a href={mailto}>{t.contact.failedMail}</a></p>
            )}
            <div className="send-row">
              <button type="submit" className="button button-ink" disabled={state === 'sending'}>
                {state === 'sending' ? t.contact.sending : t.contact.send}
              </button>
              <p>{t.contact.privacyNote}</p>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}
