import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

interface AnimatedCounterProps {
  target: number
  suffix?: string
  duration?: number
  delay?: number
}

/**
 * Smoothly counts from zero to the target integer without triggering
 * per-frame React re-renders, respecting prefers-reduced-motion.
 */
export function AnimatedCounter({
  target,
  suffix = '',
  duration = 2.6,
  delay = 0.35,
}: AnimatedCounterProps) {
  const valueRef = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      const element = valueRef.current
      if (!element) return

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        element.textContent = `${target}${suffix}`
        return
      }

      const counter = { value: 0 }
      element.textContent = `0${suffix}`

      gsap.to(counter, {
        value: target,
        duration,
        delay,
        ease: 'power2.out',
        onUpdate: () => {
          element.textContent = `${Math.round(counter.value)}${suffix}`
        },
      })
    },
    { scope: valueRef, dependencies: [target, suffix, duration, delay] }
  )

  return (
    <span ref={valueRef} className="tabular-nums">
      {target}
      {suffix}
    </span>
  )
}
