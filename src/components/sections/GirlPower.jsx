import { motion, useReducedMotion } from 'motion/react'
import Reveal from '../ui/Reveal.jsx'
import { ArrowUpRight } from 'lucide-react'
import { initiatives } from '../../data/site.js'

export default function GirlPower() {
  const reduce = useReducedMotion()

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: reduce ? 0 : 0.09 } },
  }

  const lineVariant = {
    hidden: { y: reduce ? '0%' : '112%' },
    visible: { y: '0%', transition: { duration: reduce ? 0 : 1.05, ease: [0.16, 1, 0.3, 1] } },
  }

  return (
    <section className="girlpower" id="girl-power">
      <div className="shell">
        <div className="gp-head">
          <motion.h2
            className="gp-headline"
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <span className="mask-line">
              <motion.span variants={lineVariant}>THE FUTURE</motion.span>
            </span>
            <span className="mask-line">
              <motion.span variants={lineVariant}>
                NEEDS <em>HER.</em>
              </motion.span>
            </span>
          </motion.h2>
          <Reveal as="p" delay={0.14}>
            We believe every girl deserves the opportunity to learn, create, innovate and lead in a
            digital world.
          </Reveal>
        </div>

        <div className="gp-deck">
          {initiatives.map((item, index) => (
            <Reveal
              key={item.title}
              as="a"
              href="#contact"
              className={`gp-card${item.lead ? ' gp-card--lead' : ''}`}
              delay={Math.min(index * 0.05, 0.25)}
              amount={0.15}
              aria-label={`${item.title} — talk to us about joining`}
            >
              <img
                src={item.img}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                width="1000"
                height="750"
              />
              <span className="gp-index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="gp-body">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
              <span className="gp-arrow" aria-hidden="true">
                <ArrowUpRight strokeWidth={1.6} />
              </span>
            </Reveal>
          ))}
        </div>

        <Reveal className="gp-note" delay={0.1}>
          <b>All six initiatives</b>
          <span>
            run inside one network — girls can join at any stage and stay through school, training and
            work.
          </span>
        </Reveal>
      </div>
    </section>
  )
}
