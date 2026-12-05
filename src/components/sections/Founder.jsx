import Reveal from '../ui/Reveal.jsx'
import { BadgeCheck } from 'lucide-react'
import { founder } from '../../data/site.js'

/**
 * The portrait is a designed plate until Madam Cissy's own photograph is
 * supplied. Set `founder.portrait` to a local image path to swap it in.
 */
function PortraitPlate() {
  return (
    <div className="portrait-plate">
      {founder.portrait ? (
        <img
          className="portrait-photo"
          src={founder.portrait}
          alt={founder.portraitAlt}
          width="800"
          height="1000"
          loading="lazy"
          decoding="async"
        />
      ) : (
        <>
          <svg
            className="weave"
            viewBox="0 0 400 500"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <pattern
                id="gpn-weave"
                width="8"
                height="8"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(38)"
              >
                <line x1="0" x2="0" y1="0" y2="8" stroke="rgba(113,56,216,.16)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="400" height="500" fill="url(#gpn-weave)" />
          </svg>
          <span className="portrait-glow" aria-hidden="true" />
          <span className="portrait-frame" aria-hidden="true" />
          <span className="portrait-mono" aria-hidden="true">
            MC
          </span>
          <div className="portrait-note">
            <span>Portrait to be supplied</span>
            <span className="sig">Madam Cissy</span>
          </div>
        </>
      )}
    </div>
  )
}

export default function Founder() {
  return (
    <section className="founder" id="founder">
      <div className="shell">
        <div className="founder-grid">
          <Reveal y={0}>
            <PortraitPlate />
          </Reveal>

          <div className="founder-body">
            <h2 className="founder-head">{founder.headline}</h2>
            <Reveal className="founder-name" delay={0.05}>
              <b>{founder.name}</b>
              <span>{founder.role}</span>
            </Reveal>
            <Reveal as="blockquote" className="founder-quote" delay={0.1}>
              {founder.quote}
            </Reveal>
            <Reveal as="p" className="founder-bio" delay={0.14}>
              {founder.bio}
            </Reveal>
            <Reveal className="founder-mark" delay={0.18}>
              <BadgeCheck aria-hidden="true" strokeWidth={1.6} />
              {founder.mark}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
