import React, { useRef, useState } from 'react'
import { Mail, Phone } from 'lucide-react'
import { CONTACT, SERVICE_IDS } from '../content/site'
import Facets from '../components/Facets'

const EMPTY = { name: '', company: '', email: '', phone: '', message: '', website: '' }

export default function Contact({ t, language, service, onService }) {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [state, setState] = useState('idle')
  const form = useRef(null)
  const c = t.contact

  const serviceTitle = (id) => (id === 'other' ? c.other : t.services.items[id].title)

  const change = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    setErrors(({ [name]: _, ...rest }) => {
      if (name === 'phone' && rest.email === 'needReach') delete rest.email
      return rest
    })
  }

  const check = () => {
    const found = {}
    if (!values.message.trim()) found.message = 'required'
    if (!values.name.trim()) found.name = 'required'
    if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) found.email = 'badEmail'
    if (!values.email.trim() && !values.phone.trim()) found.email = 'needReach'
    return found
  }

  const submit = async (e) => {
    e.preventDefault()
    const found = check()
    setErrors(found)
    const first = ['message', 'name', 'email'].find((n) => found[n])
    if (first) {
      form.current.elements[first].focus()
      return
    }
    setState('sending')
    try {
      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ 'form-name': 'brief', service, language, ...values }).toString(),
      })
      if (!response.ok) throw new Error(String(response.status))
      setValues(EMPTY)
      setState('done')
    } catch {
      setState('failed')
    }
  }

  const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Solinex: ${serviceTitle(service)}`)}&body=${encodeURIComponent([values.message, '', values.name, values.company, values.email, values.phone].join('\n'))}`

  const field = (name, { optional, rows, ...props } = {}) => {
    const Tag = rows ? 'textarea' : 'input'
    const error = errors[name]
    return (
      <div className="field">
        <label htmlFor={`f-${name}`}>{c.fields[name]}{optional && <small> ({c.optional})</small>}</label>
        <Tag id={`f-${name}`} name={name} rows={rows} value={values[name]} onChange={change} aria-invalid={Boolean(error)} aria-describedby={error ? `e-${name}` : undefined} {...props} />
        {error && <p className="field-error" id={`e-${name}`}>{c[error]}</p>}
      </div>
    )
  }

  return (
    <section id="contact" className="contact">
      <Facets tone="sun" />
      <div className="wrap contact-grid">
        <div className="contact-intro">
          <h2>{c.heading}</h2>
          <p className="lead">{c.lead}</p>
          <div className="direct">
            <p>{c.direct}</p>
            <a href={`mailto:${CONTACT.email}`}><Mail size={20} aria-hidden="true" />{CONTACT.email}</a>
            <a href={`tel:${CONTACT.phone}`}><Phone size={20} aria-hidden="true" />{CONTACT.phoneLabel}</a>
          </div>
        </div>

        {state === 'done' ? (
          <div className="sheet sent" role="status">
            <h3>{c.done}</h3>
            <p>{c.doneBody}</p>
            <button type="button" className="button button-ink" onClick={() => setState('idle')}>{c.again}</button>
          </div>
        ) : (
          <form ref={form} className="sheet" name="brief" onSubmit={submit} noValidate>
            <fieldset>
              <legend>{c.fields.service}</legend>
              <div className="topics">
                {[...SERVICE_IDS, 'other'].map((id) => (
                  <label key={id} className="topic">
                    <input type="radio" name="service" value={id} checked={service === id} onChange={() => onService(id)} />
                    <span>{serviceTitle(id)}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            {field('message', { rows: 4 })}
            <div className="field-row">
              {field('name', { autoComplete: 'name' })}
              {field('company', { optional: true, autoComplete: 'organization' })}
            </div>
            <div>
              <div className="field-row">
                {field('email', { type: 'email', autoComplete: 'email' })}
                {field('phone', { type: 'tel', autoComplete: 'tel' })}
              </div>
              <p className="hint">{c.reachHint}</p>
            </div>
            <p className="trap" aria-hidden="true">
              <label>Website <input name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={change} /></label>
            </p>
            {state === 'failed' && (
              <p className="failed" role="alert">{c.failed} <a href={mailto}>{c.failedMail}</a></p>
            )}
            <div className="send-row">
              <button type="submit" className="button button-ink" disabled={state === 'sending'}>{state === 'sending' ? c.sending : c.send}</button>
              <p>{c.privacyNote}</p>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}
