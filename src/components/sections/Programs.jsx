import Reveal from '../ui/Reveal.jsx'
import { ArrowUpRight } from 'lucide-react'
import { programs } from '../../data/site.js'

export default function Programs() {
  return (
    <section className="programs" id="programs">
      <div className="shell">
        <div className="prog-head">
          <h2 className="prog-title">
            OUR TECHNOLOGY
            <br />
            PROGRAMS.
          </h2>
          <Reveal as="p" className="prog-sub" delay={0.1}>
            Ten programmes, delivered in schools and community labs, from first click to first product.
          </Reveal>
        </div>

        <div className="prog-grid">
          {programs.map((program, index) => {
            const isPhoto = Boolean(program.img)
            const classes = [
              'prog',
              isPhoto ? 'prog--photo' : 'prog--type',
              program.wide ? 'prog--wide' : '',
            ]
              .filter(Boolean)
              .join(' ')

            return (
              <Reveal
                as="article"
                key={program.no}
                className={classes}
                delay={Math.min(index * 0.04, 0.2)}
                amount={0.12}
                y={22}
                style={{
                  gridColumn: `span ${program.span}`,
                  height: `${program.height}px`,
                  marginTop: program.offset ? `${program.offset}px` : undefined,
                }}
              >
                <a
                  className="prog-link"
                  href="#contact"
                  aria-label={`${program.name} — ask about this programme`}
                >
                  {isPhoto ? (
                    <div className="prog-media" aria-hidden="true">
                      <img
                        src={program.img}
                        alt={program.alt}
                        loading="lazy"
                        decoding="async"
                        width="1200"
                        height="900"
                      />
                    </div>
                  ) : null}

                  <div className="prog-body">
                    <div className="prog-upper">
                      <span className="prog-no">{program.no}</span>
                      <h3 className="prog-name">{program.name}</h3>
                      <p className="prog-desc">{program.desc}</p>
                    </div>
                    <div className="prog-foot">
                      <span className="prog-meta">
                        {program.level} · {program.duration}
                      </span>
                      <span className="prog-cta">
                        View programme
                        <ArrowUpRight aria-hidden="true" strokeWidth={1.6} />
                      </span>
                    </div>
                  </div>
                </a>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
