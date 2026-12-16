import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

interface ImpactMetric {
  readonly target: number
  readonly suffix: string
  readonly label: string
  readonly stepOffsetClass: string
}

const IMPACT_METRICS: readonly ImpactMetric[] = [
  {
    target: 30,
    suffix: '+',
    label: 'Markets worldwide',
    stepOffsetClass: 'lg:mt-0',
  },
  {
    target: 150,
    suffix: '+',
    label: 'Clinical Formulations',
    stepOffsetClass: 'lg:mt-20',
  },
  {
    target: 25,
    suffix: '+',
    label: 'Active Research Programs',
    stepOffsetClass: 'lg:mt-36',
  },
  {
    target: 10,
    suffix: 'M+',
    label: 'Patients Reached',
    stepOffsetClass: 'lg:mt-52',
  },
] as const

const GLASS_PETRI_DECOR = (
  <svg
    aria-hidden="true"
    viewBox="0 0 260 260"
    fill="none"
    className="pointer-events-none absolute -bottom-24 -left-16 size-64 sm:-bottom-20 sm:-left-10 sm:size-72"
  >
    <defs>
      <radialGradient id="petri-glass-fill" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
        <stop offset="65%" stopColor="#EFF6FF" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#93C5FD" stopOpacity="0.35" />
      </radialGradient>
      <linearGradient id="petri-rim-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#03256C" stopOpacity="0.65" />
        <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.8" />
      </linearGradient>
    </defs>
    <circle
      cx="130"
      cy="130"
      r="118"
      fill="url(#petri-glass-fill)"
      stroke="url(#petri-rim-grad)"
      strokeWidth="3"
    />
    <circle
      cx="130"
      cy="130"
      r="108"
      stroke="#1D7AFC"
      strokeOpacity="0.2"
      strokeWidth="1.2"
    />
    <path
      d="M52 92 A92 92 0 0 1 168 46"
      stroke="#FFFFFF"
      strokeOpacity="0.75"
      strokeWidth="3"
      strokeLinecap="round"
    />
  </svg>
)

/**
 * Staggered staircase "Our Impact" metrics section in a soft clinical
 * ice-blue palette with scroll-triggered count-up animations.
 */
export function ImpactSection() {
  const containerRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const container = containerRef.current
      if (!container) return

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches

      const valueNodes =
        container.querySelectorAll<HTMLElement>('.impact-counter-value')

      if (prefersReducedMotion) {
        valueNodes.forEach((node, idx) => {
          const metric = IMPACT_METRICS[idx]
          if (metric) {
            node.textContent = `${metric.target}${metric.suffix}`
          }
        })
        return
      }

      gsap.from('.impact-step', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: container,
          start: 'top 76%',
          once: true,
        },
      })

      valueNodes.forEach((node, idx) => {
        const metric = IMPACT_METRICS[idx]
        if (!metric) return

        const state = { value: 0 }
        node.textContent = `0${metric.suffix}`

        gsap.to(state, {
          value: metric.target,
          duration: 2.2,
          delay: idx * 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: container,
            start: 'top 76%',
            once: true,
          },
          onUpdate: () => {
            node.textContent = `${Math.round(state.value)}${metric.suffix}`
          },
        })
      })
    },
    { scope: containerRef }
  )

  return (
    <section
      id="impact"
      ref={containerRef}
      className="relative overflow-hidden border-t border-sky-100 bg-[#E5F0FF] py-20 sm:py-28"
    >
      {GLASS_PETRI_DECOR}

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {/* Top-Right Editorial Header (offset on desktop to match staircase) */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:col-start-7">
            <p className="text-xs font-semibold tracking-wider text-[#03256C] uppercase">
              Our Impact
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-[#1c2024] sm:text-4xl lg:text-[2.65rem]">
              Precision care
              <br />
              at global scale.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              Every formulation and facility milestone reflects our commitment
              to clinical quality and patient access.
            </p>
          </div>
        </div>

        {/* 4 Staggered Descending Metric Blocks */}
        <dl className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:-mt-8 lg:grid-cols-4 lg:gap-8">
          {IMPACT_METRICS.map((metric) => (
            <div
              key={metric.label}
              className={`impact-step ${metric.stepOffsetClass}`}
            >
              <dt className="impact-counter-value font-display text-5xl font-semibold tracking-tight text-[#1c2024] tabular-nums sm:text-6xl">
                {metric.target}
                {metric.suffix}
              </dt>
              <dd className="mt-2.5 text-sm font-medium text-slate-600">
                {metric.label}
              </dd>
              <div
                aria-hidden="true"
                className="mt-3 flex items-center"
              >
                <span className="h-[2px] w-7 bg-[#03256C]" />
                <span className="h-px w-28 bg-[#03256C]/15" />
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
