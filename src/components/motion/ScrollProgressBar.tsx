import React from 'react'
import { motion, useReducedMotion, useScroll } from 'motion/react'

export const ScrollProgressBar: React.FC = () => {
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()

  if (shouldReduceMotion) {
    return null
  }

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] bg-[var(--cobalt)] z-50 origin-left pointer-events-none"
      style={{ scaleX: scrollYProgress }}
    />
  )
}
