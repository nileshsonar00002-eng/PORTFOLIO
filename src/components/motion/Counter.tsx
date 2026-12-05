import React, { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'

interface CounterProps {
  to: number
  suffix?: string
  prefix?: string
  className?: string
}

export const Counter: React.FC<CounterProps> = ({
  to,
  suffix = '',
  prefix = '',
  className = '',
}) => {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })
  const shouldReduceMotion = useReducedMotion()
  const [displayValue, setDisplayValue] = useState<number>(shouldReduceMotion ? to : 0)

  useEffect(() => {
    if (shouldReduceMotion || !isInView) return

    const controls = animate(0, to, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplayValue(Math.round(latest))
      },
    })

    return () => controls.stop()
  }, [isInView, shouldReduceMotion, to])

  const finalLabel = `${prefix}${to}${suffix}`

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{finalLabel}</span>
      <span aria-hidden="true">
        {prefix}
        {shouldReduceMotion ? to : displayValue}
        {suffix}
      </span>
    </span>
  )
}
