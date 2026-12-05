import { useCountUp, useInViewOnce } from '../../hooks/useSiteHooks.js'

/** Animated figure. Values are editable placeholders from the content file. */
export default function StatCounter({ value, label, duration = 1600 }) {
  const [ref, seen] = useInViewOnce()
  const display = useCountUp(value, { start: seen, duration })

  return (
    <div className="stat" ref={ref}>
      <span className="tick" aria-hidden="true" />
      <span className="stat-num" aria-label={`${value.toLocaleString('en-US')} ${label}`}>
        <span aria-hidden="true">{display.toLocaleString('en-US')}</span>
      </span>
      <span className="stat-lbl" aria-hidden="true">
        {label}
      </span>
    </div>
  )
}
