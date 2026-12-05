import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import Logo from '../ui/Logo.jsx'
import ThemeToggle from '../ui/ThemeToggle.jsx'
import ScrollProgress from '../ui/ScrollProgress.jsx'
import { navLinks, org } from '../../data/site.js'
import { useLockBodyScroll, useScrollSpy } from '../../hooks/useSiteHooks.js'

const sectionIds = navLinks.map((link) => link.href.slice(1))

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const activeId = useScrollSpy(sectionIds)

  useLockBodyScroll(menuOpen)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    const media = window.matchMedia('(min-width: 1025px)')
    const onChange = () => media.matches && setMenuOpen(false)
    document.addEventListener('keydown', onKey)
    media.addEventListener('change', onChange)
    return () => {
      document.removeEventListener('keydown', onKey)
      media.removeEventListener('change', onChange)
    }
  }, [menuOpen])

  return (
    <>
      <a className="skip-link" href="#about">
        Skip to content
      </a>
      <header className={`nav${scrolled ? ' is-scrolled' : ''}`}>
        <ScrollProgress />
        <div className="nav-inner">
          <Logo />

          <nav aria-label="Primary" className="nav-links">
            {navLinks.map((link) => {
              const id = link.href.slice(1)
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={activeId === id ? 'true' : undefined}
                >
                  {link.label}
                </a>
              )
            })}
          </nav>

          <div className="nav-tools">
            <ThemeToggle />
            <a className="btn btn--fill nav-cta" href="#contact">
              Join Us
            </a>
            <button
              type="button"
              className="nav-burger"
              aria-controls="mobile-menu"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X strokeWidth={1.5} /> : <Menu strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Mobile" className="mobile-menu__links">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + index * 0.04, duration: 0.35 }}
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
            <div className="mobile-menu__foot">
              <a
                className="btn btn--fill"
                href="#contact"
                onClick={() => setMenuOpen(false)}
              >
                Join the movement
              </a>
              <p>
                {org.city}
                <br />
                {org.email}
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
