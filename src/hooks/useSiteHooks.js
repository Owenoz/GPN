import { useEffect, useRef, useState } from 'react'

/**
 * Tracks which section is currently in view so the navigation can mark it.
 * Uses scroll position rather than observers so it stays accurate with
 * full-height sections and anchor jumps.
 */
export function useScrollSpy(ids, offset = 120) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const pos = window.scrollY + offset
      let current = ids[0]
      ids.forEach((id) => {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= pos) current = id
      })
      setActive(current)
    }

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [ids, offset])

  return active
}

export function useLockBodyScroll(locked) {
  useEffect(() => {
    if (!locked) return undefined
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = overflow
    }
  }, [locked])
}

/** Counts from 0 to `value` once the element enters the viewport. */
export function useCountUp(value, { duration = 1600, start = false } = {}) {
  const [display, setDisplay] = useState(0)
  const done = useRef(false)

  useEffect(() => {
    if (!start || done.current) return undefined
    done.current = true

    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduce) {
      setDisplay(value)
      return undefined
    }

    let frame = 0
    const begin = performance.now()
    const tick = (now) => {
      const progress = Math.min((now - begin) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(value * eased))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [start, value, duration])

  return display
}

export function useInViewOnce(options = {}) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node || seen) return undefined
    if (typeof IntersectionObserver === 'undefined') {
      setSeen(true)
      return undefined
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setSeen(true)
            observer.disconnect()
          }
        })
      },
      { threshold: 0.25, rootMargin: '0px 0px -10% 0px', ...options },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [seen, options])

  return [ref, seen]
}
