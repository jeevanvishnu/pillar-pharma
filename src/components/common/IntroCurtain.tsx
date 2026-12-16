import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

const CURTAIN_PANEL_INDICES = [0, 1, 2, 3, 4] as const

const INTRO_EMBLEM = (
  <svg
    width="44"
    height="44"
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className="text-pharma-blue"
  >
    <circle cx="18" cy="18" r="3.2" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="18" cy="7.5" r="2.6" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="18" cy="28.5" r="2.6" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="7.5" cy="18" r="2.6" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="28.5" cy="18" r="2.6" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="10.6" cy="10.6" r="2.3" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="25.4" cy="10.6" r="2.3" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="10.6" cy="25.4" r="2.3" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="25.4" cy="25.4" r="2.3" stroke="currentColor" strokeWidth="1.5" />
    <path
      d="M18 10.1v4.7M18 21.2v4.7M10.1 18h4.7M21.2 18h4.7M12.3 12.3l3.3 3.3M20.4 20.4l3.3 3.3M23.7 12.3l-3.3 3.3M15.6 20.4l-3.3 3.3"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
  </svg>
)

/**
 * Light-blue & clinical-white staggered curtain wipe intro animation
 * powered by GSAP GPU-only transforms.
 */
export function IntroCurtain() {
  const [isComplete, setIsComplete] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  )
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (isComplete) return

      const timeline = gsap.timeline({
        onComplete: () => setIsComplete(true),
      })

      timeline
        .fromTo(
          '.curtain-emblem',
          { opacity: 0, scale: 0.78, rotate: -45 },
          {
            opacity: 1,
            scale: 1,
            rotate: 0,
            duration: 0.45,
            ease: 'power3.out',
          }
        )
        .fromTo(
          '.curtain-wordmark',
          { opacity: 0, x: 10 },
          { opacity: 1, x: 0, duration: 0.35, ease: 'power3.out' },
          '-=0.25'
        )
        .fromTo(
          '.curtain-pulse-ring',
          { scale: 0.8, opacity: 0.55 },
          { scale: 1.7, opacity: 0, duration: 0.55, ease: 'power2.out' },
          '-=0.3'
        )
        .to('.curtain-center', {
          opacity: 0,
          scale: 0.96,
          duration: 0.2,
          ease: 'power2.in',
        })
        .to(
          '.curtain-wipe-panel',
          {
            yPercent: -100,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power4.inOut',
          },
          '-=0.05'
        )
    },
    { scope: containerRef, dependencies: [isComplete] }
  )

  if (isComplete) {
    return null
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-100 flex overflow-hidden"
    >
      {/* 5 Vertical Staggered Wipe Panels */}
      {CURTAIN_PANEL_INDICES.map((index) => (
        <div
          key={index}
          className="curtain-wipe-panel h-full flex-1 border-r border-sky-200/45 bg-linear-to-b from-white via-[#F4F9FF] to-[#E5F0FF] last:border-r-0"
        />
      ))}

      {/* Centered Rotating Molecular Emblem & Wordmark */}
      <div className="curtain-center absolute inset-0 flex items-center justify-center px-6">
        <div className="relative flex items-center gap-3.5">
          <div className="relative flex items-center justify-center">
            <span className="curtain-pulse-ring absolute size-14 rounded-full border border-[#1D7AFC]/45" />
            <div className="curtain-emblem">{INTRO_EMBLEM}</div>
          </div>

          <div className="curtain-wordmark flex flex-col leading-none">
            <span className="font-display text-xl font-semibold tracking-tight text-[#1c2024]">
              Philler
            </span>
            <span className="mt-1 text-[11px] font-semibold tracking-widest text-[#03256C] uppercase">
              Pharmaceutical
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
