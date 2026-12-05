import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { eventFilters, events } from '../../data/site.js'

export default function Events({ onRegister }) {
  const [filter, setFilter] = useState('All')
  const reduce = useReducedMotion()

  const visible = useMemo(
    () => (filter === 'All' ? events : events.filter((event) => event.type === filter)),
    [filter],
  )

  return (
    <section className="events" id="events">
      <div className="shell">
        <div className="ev-head">
          <h2 className="ev-title">EVENTS AND OPPORTUNITIES.</h2>
        </div>

        <div className="ev-bar">
          <div className="filters" role="group" aria-label="Filter events">
            {eventFilters.map((option) => (
              <button
                key={option}
                type="button"
                className="filter"
                aria-pressed={filter === option}
                onClick={() => setFilter(option)}
              >
                {option}
              </button>
            ))}
          </div>
          <p className="ev-count" aria-live="polite">
            {visible.length} of {events.length} open for applications
          </p>
        </div>

        <div className="ev-list">
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map((event) => (
              <motion.div
                key={event.id}
                layout={!reduce}
                className="ev-row"
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="ev-date">
                  <b>{event.day}</b>
                  <span>{event.month}</span>
                </div>
                <div className="ev-main">
                  <span className="tag">{event.tag}</span>
                  <h3>{event.title}</h3>
                </div>
                <div className="ev-place">
                  <MapPin aria-hidden="true" strokeWidth={1.7} />
                  {event.place}
                </div>
                <div className="ev-act">
                  <span className="ev-status">Applications open</span>
                  <a
                    className="ev-link"
                    href="#contact"
                    onClick={() => onRegister?.(event)}
                    aria-label={`Register for ${event.title}, ${event.month}`}
                  >
                    Register
                    <ArrowUpRight aria-hidden="true" strokeWidth={1.6} />
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {visible.length === 0 ? (
            <p className="ev-empty">No events in this category yet. Check the other filters.</p>
          ) : null}
        </div>
      </div>
    </section>
  )
}
