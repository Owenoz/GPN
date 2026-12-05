import { motion, useScroll, useSpring } from 'motion/react'

/** Thin reading-progress rule under the header. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
    skipInitialAnimation: true,
  })

  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />
}
