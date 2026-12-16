import { useRef } from 'react'
import type { ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import servicesBg from '../../../assets/services-bg.webp'

gsap.registerPlugin(ScrollTrigger)

type ServiceIconKey =
  | 'formulation'
  | 'sterile'
  | 'analytical'
  | 'regulatory'
  | 'quality'
  | 'logistics'

interface ServiceItem {
  readonly code: string
  readonly title: string
  readonly description: string
  readonly scope: string
  readonly icon: ServiceIconKey
}

const SERVICE_ITEMS: readonly ServiceItem[] = [
  {
    code: '01',
    title: 'Contract Formulation (CDMO)',
    description:
      'Custom R&D, excipient optimization, and scalable pilot-to-commercial batch development for global partners.',
    scope: 'R&D • Scale-Up',
    icon: 'formulation',
  },
  {
    code: '02',
    title: 'Sterile Fill-Finish',
    description:
      'Aseptic vial, ampoule, and pre-filled syringe filling executed inside ISO-5 isolator cleanroom suites.',
    scope: 'Aseptic • ISO-5',
    icon: 'sterile',
  },
  {
    code: '03',
    title: 'Analytical & Stability Testing',
    description:
      'ICH-compliant method validation, impurity profiling, and real-time stability studies across climate zones.',
    scope: 'ICH Q1A • HPLC',
    icon: 'analytical',
  },
  {
    code: '04',
    title: 'Regulatory Dossier Support',
    description:
      'Complete CTD and eCTD technical documentation, bioequivalence filings, and global inspection readiness.',
    scope: 'eCTD • Global Filings',
    icon: 'regulatory',
  },
  {
    code: '05',
    title: 'Quality Assurance & GMP',
    description:
      'End-to-end batch release testing, environmental monitoring, and strict WHO-GMP compliance oversight.',
    scope: 'WHO-GMP • QA',
    icon: 'quality',
  },
  {
    code: '06',
    title: 'Global Cold-Chain Logistics',
    description:
      'Validated temperature-controlled packaging and monitored distribution across 30+ international markets.',
    scope: '2°C–8°C • Worldwide',
    icon: 'logistics',
  },
] as const

const SERVICE_ICONS: Record<ServiceIconKey, ReactNode> = {
  formulation: (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 3h6M10 3v5.4L5.2 17.2A2 2 0 0 0 7 20h10a2 2 0 0 0 1.8-2.8L14 8.4V3" />
      <path d="M7.5 15h9" />
    </svg>
  ),
  sterile: (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 2.5s6 6.7 6 11a6 6 0 1 1-12 0c0-4.3 6-11 6-11z" />
      <path d="M10 14.5a2 2 0 0 0 2 2" />
    </svg>
  ),
  analytical: (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 18h8M3 22h18M14 22a7 7 0 1 0 0-14h-1M9 14h2M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2ZM12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" />
    </svg>
  ),
  regulatory: (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6M9 15l2 2 4-4" />
    </svg>
  ),
  quality: (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3l7 3v5c0 4.8-3 8.8-7 10-4-1.2-7-5.2-7-10V6l7-3z" />
      <path d="M9.5 12l1.8 1.8 3.4-3.6" />
    </svg>
  ),
  logistics: (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 0 0 18M12 3a14 14 0 0 1 0 18" />
    </svg>
  ),
}

/**
 * Services section with a full-bleed blue cleanroom background image
 * and six high-contrast service cards layered on top.
 */
export function ServicesSection() {
  const containerRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return
      }

      gsap.from('.service-card', {
        y: 14,
        opacity: 0,
        duration: 0.35,
        stagger: 0.03,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 90%',
          once: true,
        },
      })
    },
    { scope: containerRef }
  )

  return (
    <section
      id="service"
      ref={containerRef}
      className="relative py-20 [clip-path:inset(0)] sm:py-28"
    >
      {/* Fixed cleanroom background clipped to this section while scrolling */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
      >
        <img
          src={servicesBg}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-linear-to-br from-[#03256C]/58 via-[#072E7A]/50 to-[#0B1F3A]/62" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-sky-200 uppercase">
              Our Services
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-semibold leading-[1.15] tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.65rem]">
              End-to-End Formulation &amp; Contract Manufacturing
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-sky-100/90 sm:text-[15px]">
            From analytical method development to sterile fill-finish and global
            regulatory release, we support every phase of pharmaceutical supply.
          </p>
        </div>

        {/* 6 Crisp Service Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_ITEMS.map((service) => (
            <article
              key={service.code}
              className="service-card group flex flex-col justify-between rounded-2xl border border-white/70 bg-white/95 p-7 shadow-xl shadow-[#03256C]/20 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-[#EBF4FF] text-[#03256C] transition-colors duration-300 group-hover:bg-[#03256C] group-hover:text-white">
                    {SERVICE_ICONS[service.icon]}
                  </div>
                  <span className="font-display text-xs font-semibold tracking-wider text-slate-400">
                    {service.code}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-lg font-semibold tracking-tight text-[#1c2024]">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <span className="text-xs font-medium text-[#03256C]">
                  {service.scope}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
