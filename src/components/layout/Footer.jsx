import { useState } from 'react'
import { Instagram, Linkedin, Twitter, Youtube } from 'lucide-react'
import Logo from '../ui/Logo.jsx'
import { footerColumns, org } from '../../data/site.js'
import { submitForm } from '../../lib/forms.js'

const socials = [
  { label: 'Instagram', Icon: Instagram, href: 'https://instagram.com' },
  { label: 'LinkedIn', Icon: Linkedin, href: 'https://linkedin.com' },
  { label: 'YouTube', Icon: Youtube, href: 'https://youtube.com' },
  { label: 'X', Icon: Twitter, href: 'https://x.com' },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState('idle')

  const subscribe = async (event) => {
    event.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setState('invalid')
      return
    }
    setState('sending')
    try {
      await submitForm({
        subject: 'Programme updates — subscribe',
        fields: { Email: email, List: 'Programme updates' },
      })
      setState('done')
      setEmail('')
    } catch {
      setState('error')
    }
  }

  return (
    <footer className="footer">
      <div className="shell">
        <div className="foot-top">
          <div>
            <div className="foot-brandline">
              <Logo tone="paper" />
            </div>
            <p className="foot-sign">
              Empowering minds. Connecting girls.{' '}
              <em>Transforming Uganda&apos;s digital future.</em>
            </p>
            <p className="foot-loc">Kampala, Uganda · Girl Power Network</p>
          </div>

          <div className="news">
            <h4>Programme updates</h4>
            <p>New cohorts, events and openings, sent occasionally.</p>
            <form onSubmit={subscribe} noValidate>
              <label className="sr-only" htmlFor="newsEmail">
                Email address
              </label>
              <input
                id="newsEmail"
                name="newsEmail"
                type="email"
                autoComplete="email"
                placeholder="Email address"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value)
                  if (state !== 'idle') setState('idle')
                }}
                required
                aria-invalid={state === 'invalid'}
              />
              <button className="btn" type="submit" disabled={state === 'sending'}>
                {state === 'sending' ? '…' : 'Subscribe'}
              </button>
            </form>
            <p className="news-note" role="status" aria-live="polite" data-state={state}>
              {state === 'done'
                ? "You're on the list. Check your inbox to confirm."
                : state === 'invalid'
                  ? 'Enter a valid email address.'
                  : state === 'error'
                    ? `That did not send. Email ${org.email}.`
                    : ''}
            </p>
          </div>
        </div>

        <div className="foot-cols">
          {footerColumns.map((column) => (
            <div className="foot-col" key={column.title}>
              <h5>{column.title}</h5>
              {column.links.map((link) => (
                <a key={link.label} href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
          ))}

          <div className="foot-col">
            <h5>Contact</h5>
            <span>{org.city}</span>
            <a href={`mailto:${org.email}`}>{org.email}</a>
            <span>{org.hours}</span>
            <div className="foot-social">
              {socials.map(({ label, Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <Icon aria-hidden="true" size={15} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="foot-bottom">
          <span>© 2026 GPN Digital Genz · Kampala, Uganda</span>
          <div className="legal">
            <a href="#about">Privacy</a>
            <a href="#about">Safeguarding</a>
            <a href="#home">Back to top</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
