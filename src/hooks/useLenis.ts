import { useEffect } from 'react'
import Lenis from 'lenis'

/**
 * Initializes smooth scrolling via Lenis at the application layout level,
 * respecting the user's reduced-motion preference.
 */
export function useLenis() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (prefersReducedMotion) return

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    let rafId = 0

    function onFrame(time: number) {
      lenis.raf(time)
      rafId = requestAnimationFrame(onFrame)
    }

    rafId = requestAnimationFrame(onFrame)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])
}
