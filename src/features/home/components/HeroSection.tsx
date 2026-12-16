import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import heroBanner from '../../../assets/hero-banner.webp'
import { AnimatedCounter } from '../../../components/ui/AnimatedCounter'
import { Button } from '../../../components/ui/Button'
import { RollingLinkButton } from '../../../components/ui/RollingLinkButton'

interface TrustMetric {
  readonly target: number
  readonly suffix: string
  readonly label: string
}

const TRUST_METRICS: readonly TrustMetric[] = [
  { target: 30, suffix: '+', label: 'Markets worldwide' },
  { target: 25, suffix: '+', label: 'Research programs' },
  { target: 10, suffix: 'M+', label: 'Patients reached' },
] as const

const ARROW_RIGHT_ICON = (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12h14M13 5l7 7-7 7" />
  </svg>
)

/**
 * Full-bleed pharmaceutical hero section featuring left-aligned editorial
 * typography, dual action buttons, and clinical reach metrics.
 */
export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return
      }

      gsap.from('.hero-stagger', {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })
    },
    { scope: containerRef }
  )

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex min-h-svh w-full items-center overflow-hidden bg-white pt-16"
    >
      {/* Full-bleed hero background image anchored to top-right so headroom stays clear of the navbar */}
      <img
        src={heroBanner}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[80%_top] sm:object-top-right"
      />

      {/* Directional readability scrim preserving right-side laboratory imagery */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-r from-white/95 via-white/75 to-white/10 md:from-white/88 md:via-white/45 md:to-transparent"
      />

      {/* Left-aligned hero content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="max-w-lg">
          <h1 className="hero-stagger font-display text-4xl font-semibold tracking-[-0.03em] text-[#1c2024] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            Advancing
            <br />
            medicine.
            <br />
            Improving lives.
          </h1>

          <p className="hero-stagger mt-5 max-w-md text-sm leading-relaxed text-slate-600 sm:text-[15px]">
            We develop innovative medicines that address serious health
            challenges and help people live healthier, longer lives.
          </p>

          <div className="hero-stagger mt-7 flex flex-wrap items-center gap-3">
            <a href="#service">
              <Button variant="primary" size="lg">
                Explore Our Services
                {ARROW_RIGHT_ICON}
              </Button>
            </a>
            <RollingLinkButton
              href="#about"
              label="Discover Our Company"
              size="lg"
            />
          </div>

          {/* Clinical reach metrics */}
          <dl className="hero-stagger mt-14 grid max-w-md grid-cols-3 gap-6 sm:mt-16 sm:gap-8">
            {TRUST_METRICS.map((metric) => (
              <div key={metric.label}>
                <dt className="font-display text-2xl font-semibold tracking-tight text-[#1c2024] sm:text-3xl">
                  <AnimatedCounter
                    target={metric.target}
                    suffix={metric.suffix}
                  />
                </dt>
                <dd className="mt-1 text-xs text-slate-500">
                  {metric.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
