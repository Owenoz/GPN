import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, MapPin, Plus } from 'lucide-react'
import { gsap, prefersReducedMotion } from '../../lib/gsap.js'
import { hero, regions } from '../../data/site.js'

const PLEATS = 7

export default function Hero() {
  const root = useRef(null)
  const visual = useRef(null)
  const reduce = useReducedMotion()
  const [regionOpen, setRegionOpen] = useState(false)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.fromTo(
        '.hero-photo',
        { opacity: 0, scale: 1.06 },
        { opacity: 1, scale: 1, duration: 1.5, ease: 'power2.out' },
      )
        .from('.pleat', { scaleX: 0, duration: 0.9, stagger: 0.055 }, 0.2)
        .from(
          '.hero-line',
          { yPercent: 112, duration: 1.15, stagger: 0.09, ease: 'expo.out' },
          0.34,
        )
        .from(
          '.hero-sub, .hero-actions, .hero-meta',
          { opacity: 0, y: 18, duration: 0.8, stagger: 0.09 },
          0.78,
        )
        .from('.signal, .visual-caption, .fold-grip', { opacity: 0, duration: 0.7 }, 1.05)

      gsap.to('.hero-photo', {
        yPercent: 9,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, root)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (prefersReducedMotion()) return undefined
    const node = visual.current
    if (!node) return undefined

    let frame = 0
    let pointerX = 0

    const paint = () => {
      frame = 0
      const pleats = node.querySelectorAll('.pleat')
      const spread = (pointerX - 0.5) * 2
      pleats.forEach((pleat, index) => {
        const distance = Math.abs(index / (PLEATS - 1) - pointerX)
        gsap.to(pleat, {
          scaleX: 0.028 + distance * 0.055 + Math.abs(spread) * 0.008,
          duration: 0.8,
          ease: 'power2.out',
          overwrite: true,
        })
      })
      node.style.setProperty('--px', String((pointerX - 0.5) * 26))
    }

    const onMove = (event) => {
      const rect = node.getBoundingClientRect()
      pointerX = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1)
      if (!frame) frame = requestAnimationFrame(paint)
    }

    node.addEventListener('pointermove', onMove)
    return () => {
      node.removeEventListener('pointermove', onMove)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  const regionList = regions.map((region) => `${region.name} ${region.communities}`)

  return (
    <section className="hero" id="home" ref={root}>
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="hero-pleatfield" aria-hidden="true" />
          <h1 className="hero-title">
            <span className="mask-line">
              <span className="hero-line l1">{hero.lineOne}</span>
            </span>
            <span className="mask-line">
              <span className="hero-line l2">{hero.lineTwo}</span>
            </span>
          </h1>
          <p className="hero-sub">{hero.sub}</p>
          <div className="hero-actions">
            <a className="btn btn--fill" href="#programs">
              Explore our world
              <ArrowUpRight aria-hidden="true" strokeWidth={1.6} />
            </a>
            <a className="btn btn--ghost" href="#contact">
              Join the movement
            </a>
          </div>
          <div className="hero-meta">
            <span className="dot" aria-hidden="true" />
            <span>{hero.meta[0]}</span>
            <span className="dot" aria-hidden="true" />
            <span>{hero.meta[1]}</span>
            <a className="hero-scroll" href="#about">
              Scroll
              <svg aria-hidden="true" viewBox="0 0 12 16" fill="none">
                <path d="M6 1v13M1.5 9.5 6 14l4.5-4.5" stroke="currentColor" strokeWidth="1.3" />
              </svg>
            </a>
          </div>
        </div>

        <div className="hero-visual" ref={visual}>
          <img
            className="hero-photo"
            src={hero.photo.src}
            alt={hero.photo.alt}
            width="1600"
            height="900"
            decoding="async"
            fetchPriority="high"
          />
          <div className="glints" aria-hidden="true">
            {Array.from({ length: PLEATS }, (_, index) => (
              <span className="pleat" key={index} />
            ))}
          </div>

          <svg className="signal" viewBox="0 0 132 132" fill="none" aria-hidden="true">
            <path className="signal-line" d="M12 96 40 62 64 78 92 34 118 44" />
            <path className="signal-line" d="M40 62 44 96M64 78 82 108M92 34 74 22" />
            <circle className="signal-dot" cx="40" cy="62" r="2.6" />
            <circle className="signal-dot" cx="92" cy="34" r="2.6" />
            <circle className="signal-dot" cx="64" cy="78" r="1.8" />
            <circle className="signal-dot" cx="118" cy="44" r="1.8" />
          </svg>

          <span className="grain" aria-hidden="true" />

          <div className="visual-caption">
            <MapPin aria-hidden="true" strokeWidth={1.7} />
            {hero.photo.caption}
          </div>

          <button
            type="button"
            className="fold-grip"
            aria-expanded={regionOpen}
            aria-controls="region-card"
            aria-label={regionOpen ? 'Close regional reach card' : 'Open regional reach card'}
            onClick={() => setRegionOpen((open) => !open)}
          >
            <motion.span animate={{ rotate: regionOpen ? 45 : 0 }} transition={{ duration: 0.3 }}>
              <Plus aria-hidden="true" strokeWidth={1.6} />
            </motion.span>
          </button>

          <AnimatePresence>
            {regionOpen ? (
              <motion.div
                id="region-card"
                className="region-card"
                initial={reduce ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)', opacity: 0 }}
                animate={reduce ? { opacity: 1 } : { clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
                exit={reduce ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)', opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <button
                  type="button"
                  className="region-close"
                  aria-label="Close"
                  onClick={() => setRegionOpen(false)}
                >
                  <svg aria-hidden="true" viewBox="0 0 14 14" fill="none">
                    <path d="M2 2l10 10M12 2 2 12" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                </button>
                <h3>Where we work</h3>
                <span className="sub">12 locations on the map</span>
                {regionList.map((row) => {
                  const [name, count] = row.split(' ')
                  return (
                    <div className="region-row" key={name}>
                      <b>{name}</b>
                      <span>{count} communities</span>
                    </div>
                  )
                })}
                <a href="#impact">
                  See the impact
                  <ArrowUpRight aria-hidden="true" strokeWidth={1.6} />
                </a>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
