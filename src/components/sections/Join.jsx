import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Check, Clock, Info, Mail, MapPin } from 'lucide-react'
import Reveal from '../ui/Reveal.jsx'
import { intents, org, ways } from '../../data/site.js'
import { submitForm } from '../../lib/forms.js'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const emptyForm = { name: '', email: '', phone: '', intent: intents[0], message: '' }

function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Enter your full name.'
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Enter an email address we can reply to.'
  if (values.phone.trim() && values.phone.replace(/[^\d+]/g, '').length < 9) {
    errors.phone = 'Enter a phone number with at least 9 digits, or leave it empty.'
  }
  if (!values.intent) errors.intent = 'Choose how you would like to take part.'
  if (values.message.trim().length < 10) errors.message = 'Tell us a little more — at least 10 characters.'
  return errors
}

export default function Join({ prefill }) {
  const [values, setValues] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [delivery, setDelivery] = useState(null)
  const formRef = useRef(null)
  const messageRef = useRef(null)

  useEffect(() => {
    if (!prefill) return
    setValues((current) => ({
      ...current,
      intent: prefill.intent ?? current.intent,
      message: prefill.message,
    }))
    setStatus('idle')
    setErrors({})
    const timer = window.setTimeout(() => messageRef.current?.focus({ preventScroll: true }), 450)
    return () => window.clearTimeout(timer)
  }, [prefill])

  const chooseWay = (intent) => {
    setValues((current) => ({ ...current, intent }))
    setErrors((current) => {
      if (!current.intent) return current
      const next = { ...current }
      delete next.intent
      return next
    })
    setStatus('idle')
    messageRef.current?.focus({ preventScroll: true })
  }

  const update = (field) => (event) => {
    const { value } = event.target
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)

    if (Object.keys(found).length) {
      const first = formRef.current?.querySelector(`[name="${Object.keys(found)[0]}"]`)
      first?.focus()
      return
    }

    setStatus('sending')
    try {
      const result = await submitForm({
        subject: `Website enquiry — ${values.intent}`,
        fields: {
          Name: values.name,
          Email: values.email,
          Phone: values.phone,
          'I want to': values.intent,
          Message: values.message,
        },
      })
      setDelivery(result.delivered)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const reset = () => {
    setValues(emptyForm)
    setErrors({})
    setStatus('idle')
  }

  return (
    <section className="join" id="contact">
      <div className="shell">
        <div className="join-grid">
          <div className="join-body">
            <h2 className="join-title">LET'S BUILD THE FUTURE TOGETHER.</h2>
            <Reveal as="p" className="join-sub" delay={0.06}>
              Tell us how you want to take part. We reply within two working days.
            </Reveal>

            <div className="ways">
              {ways.map((way, index) => (
                <Reveal
                  as="button"
                  type="button"
                  className="way"
                  key={way.title}
                  delay={Math.min(index * 0.04, 0.2)}
                  aria-pressed={values.intent === way.title}
                  aria-label={`${way.title} — select this in the form`}
                  onClick={() => chooseWay(way.title)}
                >
                  <div>
                    <b>{way.title}</b>
                    <span>{way.desc}</span>
                  </div>
                  <em>{way.role}</em>
                </Reveal>
              ))}
            </div>

            <div className="contact-row">
              <div className="contact-item">
                <MapPin aria-hidden="true" strokeWidth={1.7} />
                {org.city}
              </div>
              <div className="contact-item">
                <Mail aria-hidden="true" strokeWidth={1.7} />
                <a href={`mailto:${org.email}`}>{org.email}</a>
              </div>
              <div className="contact-item">
                <Clock aria-hidden="true" strokeWidth={1.7} />
                {org.hours}
              </div>
            </div>
          </div>

          <Reveal className="form-panel" delay={0.1}>
            <div className="form-title">
              <h3>Write to us</h3>
              <span>{org.hours}</span>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              {status === 'sent' ? (
                <motion.div
                  key="sent"
                  className="form-ok"
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <div className="okmark" aria-hidden="true">
                    <Check strokeWidth={2} />
                  </div>
                  <h4>Message ready</h4>
                  <p>
                    {delivery === 'api'
                      ? `Thank you, ${values.name.split(' ')[0]}. Your message is on its way and we will reply within two working days.`
                      : `Thank you, ${values.name.split(' ')[0]}. Your email app has opened with the message addressed to ${org.email}. Send it and we will reply within two working days.`}
                  </p>
                  <button type="button" onClick={reset}>
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  ref={formRef}
                  onSubmit={handleSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="field">
                    <label htmlFor="f-name">Full name</label>
                    <input
                      id="f-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      value={values.name}
                      onChange={update('name')}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'err-name' : undefined}
                      required
                    />
                    {errors.name ? (
                      <p className="field-error" id="err-name">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div className="field-row">
                    <div className="field">
                      <label htmlFor="f-email">Email</label>
                      <input
                        id="f-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={values.email}
                        onChange={update('email')}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'err-email' : undefined}
                        required
                      />
                      {errors.email ? (
                        <p className="field-error" id="err-email">
                          {errors.email}
                        </p>
                      ) : null}
                    </div>
                    <div className="field">
                      <label htmlFor="f-phone">Phone (optional)</label>
                      <input
                        id="f-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+256"
                        value={values.phone}
                        onChange={update('phone')}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'err-phone' : undefined}
                      />
                      {errors.phone ? (
                        <p className="field-error" id="err-phone">
                          {errors.phone}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="f-intent">I want to</label>
                    <div className="select-wrap">
                      <select
                        id="f-intent"
                        name="intent"
                        value={values.intent}
                        onChange={update('intent')}
                        required
                      >
                        {intents.map((intent) => (
                          <option key={intent} value={intent}>
                            {intent}
                          </option>
                        ))}
                      </select>
                      <svg aria-hidden="true" viewBox="0 0 14 14" fill="none">
                        <path d="M3 5l4 4 4-4" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="f-msg">Message</label>
                    <textarea
                      id="f-msg"
                      name="message"
                      ref={messageRef}
                      placeholder="What would you like to do?"
                      value={values.message}
                      onChange={update('message')}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'err-message' : undefined}
                      required
                    />
                    {errors.message ? (
                      <p className="field-error" id="err-message">
                        {errors.message}
                      </p>
                    ) : null}
                  </div>

                  {status === 'error' ? (
                    <p className="form-alert" role="alert">
                      The message could not be sent. Email us directly at {org.email}.
                    </p>
                  ) : null}

                  <button className="btn btn--fill submit" type="submit" disabled={status === 'sending'}>
                    {status === 'sending' ? 'Sending…' : 'Send message'}
                    <ArrowUpRight aria-hidden="true" strokeWidth={1.6} />
                  </button>

                  <p className="form-note">
                    <Info aria-hidden="true" strokeWidth={1.7} />
                    We reply within two working days.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
