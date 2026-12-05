import { motion, useReducedMotion } from 'motion/react'

const EASE = [0.22, 1, 0.36, 1]

/** Scroll-in reveal used by every static section. Fires once. */
export default function Reveal({
  children,
  delay = 0,
  y = 26,
  duration = 0.9,
  className = '',
  as = 'div',
  amount = 0.2,
  ...rest
}) {
  const reduce = useReducedMotion()
  const MotionTag = motion[as] ?? motion.div

  return (
    <MotionTag
      className={className}
      initial={reduce ? { opacity: 1 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: reduce ? 0 : duration, ease: EASE, delay: reduce ? 0 : delay }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}

/**
 * Editorial headline whose lines rise out of a clipped baseline.
 * `lines` is an array of strings; `accent` maps line index → highlighted segment.
 */
export function MaskedHeading({
  lines,
  as = 'h2',
  className = '',
  lineClassName = '',
  delay = 0,
  children,
}) {
  const reduce = useReducedMotion()
  const Tag = motion[as] ?? motion.h2

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: reduce ? 0 : 0.09, delayChildren: delay } },
  }

  const lineVariant = {
    hidden: { y: reduce ? '0%' : '112%' },
    visible: { y: '0%', transition: { duration: reduce ? 0 : 1.05, ease: [0.16, 1, 0.3, 1] } },
  }

  return (
    <Tag
      className={className}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
    >
      {children ??
        lines.map((line) => (
          <span className="mask-line" key={line}>
            <motion.span className={lineClassName} variants={lineVariant}>
              {line}
            </motion.span>
          </span>
        ))}
    </Tag>
  )
}
