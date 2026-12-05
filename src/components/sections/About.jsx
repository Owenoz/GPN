import Reveal, { MaskedHeading } from '../ui/Reveal.jsx'
import { about } from '../../data/site.js'

export default function About() {
  const [main, inset] = about.photos

  return (
    <section className="about" id="about">
      <div className="shell">
        <div className="about-grid">
          <div className="about-media">
            <Reveal className="shot-main clip-frame" y={0}>
              <img src={main.src} alt={main.alt} width="1000" height="1250" loading="lazy" decoding="async" />
            </Reveal>
            <Reveal className="shot-inset clip-frame" delay={0.12} y={0}>
              <img src={inset.src} alt={inset.alt} width="720" height="720" loading="lazy" decoding="async" />
            </Reveal>
          </div>

          <div className="about-body">
            <Reveal className="label" as="span">
              {about.label}
            </Reveal>
            <MaskedHeading lines={about.headline} className="about-head" />
            {about.paragraphs.map((paragraph) => (
              <Reveal as="p" key={paragraph} delay={0.08}>
                {paragraph}
              </Reveal>
            ))}
            <Reveal className="fact-row" delay={0.16}>
              {about.facts.map((fact) => (
                <div className="fact" key={fact.label}>
                  <span>{fact.label}</span>
                  <b>{fact.value}</b>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
