import { useCallback, useEffect, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useLockBodyScroll } from '../../hooks/useSiteHooks.js'

/**
 * Full-screen photograph viewer. Keyboard: ← → move, Esc closes.
 * Focus is moved into the dialog and returned to the trigger on close.
 */
export default function Lightbox({ items, index, onClose, onNavigate }) {
  const reduce = useReducedMotion()
  const open = index !== null && index >= 0
  const closeRef = useRef(null)
  const panelRef = useRef(null)
  const lastFocused = useRef(null)

  useLockBodyScroll(open)

  useEffect(() => {
    if (!open) return undefined
    lastFocused.current = document.activeElement
    const timer = window.setTimeout(() => closeRef.current?.focus(), 40)
    return () => {
      window.clearTimeout(timer)
      if (lastFocused.current instanceof HTMLElement) lastFocused.current.focus()
    }
  }, [open])

  const go = useCallback(
    (direction) => {
      if (!open || !items.length) return
      const next = (index + direction + items.length) % items.length
      onNavigate(next)
    },
    [index, items.length, onNavigate, open],
  )

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') go(1)
      if (event.key === 'ArrowLeft') go(-1)
      if (event.key === 'Tab') {
        const focusables = panelRef.current?.querySelectorAll('button')
        if (!focusables?.length) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        } else if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [go, onClose, open])

  const item = open ? items[index] : null

  return (
    <AnimatePresence>
      {open && item ? (
        <motion.div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Photograph: ${item.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          <div className="lightbox__panel" ref={panelRef}>
            <button
              type="button"
              className="lb-btn lb-close"
              aria-label="Close gallery"
              onClick={onClose}
              ref={closeRef}
            >
              <X strokeWidth={1.4} />
            </button>
            <button type="button" className="lb-btn lb-prev" aria-label="Previous photograph" onClick={() => go(-1)}>
              <ChevronLeft strokeWidth={1.4} />
            </button>
            <button type="button" className="lb-btn lb-next" aria-label="Next photograph" onClick={() => go(1)}>
              <ChevronRight strokeWidth={1.4} />
            </button>

            <motion.figure
              key={item.id}
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <img src={item.src} alt={item.alt} />
              <figcaption>
                <span>
                  {item.tag} — {item.title}
                </span>
                <span>
                  {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                </span>
              </figcaption>
            </motion.figure>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
