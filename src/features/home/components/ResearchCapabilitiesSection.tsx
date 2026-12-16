import { useRef } from 'react'
import type { ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { Button } from '../../../components/ui/Button'

gsap.registerPlugin(ScrollTrigger)

type CapabilityArtworkKey = 'helix' | 'disc' | 'capsule' | 'molecule'

interface ResearchCapability {
  readonly title: string
  readonly description: string
  readonly artwork: CapabilityArtworkKey
}

const RESEARCH_CAPABILITIES: readonly ResearchCapability[] = [
  {
    title: 'Sterile Formulation R&D',
    description:
      'Developing stable parenteral, lyophilized, and bioavailable dosage forms for critical hospital care.',
    artwork: 'helix',
  },
  {
    title: 'Analytical Method Validation',
    description:
      'Validating potency, purity, and dissolution profiles under ICH guidelines for global regulatory approval.',
    artwork: 'disc',
  },
  {
    title: 'Solid & Capsule Engineering',
    description:
      'Optimizing sustained-release granules and film-coated oral dosages for consistent therapeutic absorption.',
    artwork: 'capsule',
  },
  {
    title: 'Bioequivalence & Stability',
    description:
      'Accelerating clinical readiness with real-time ICH stability chambers and predictive formulation analytics.',
    artwork: 'molecule',
  },
] as const

const ARROW_RIGHT_ICON = (
  <svg
    width="14"
    height="14"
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

const CAPABILITY_ARTWORKS: Record<CapabilityArtworkKey, ReactNode> = {
  helix: (
    <svg
      viewBox="0 0 220 200"
      fill="none"
      aria-hidden="true"
      className="h-44 w-48 sm:h-48 sm:w-52"
    >
      <defs>
        <linearGradient id="glass-helix-blue" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#DBEAFE" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#03256C" stopOpacity="0.85" />
        </linearGradient>
        <radialGradient id="glass-base-disc" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="70%" stopColor="#EFF6FF" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#BFDBFE" stopOpacity="0.7" />
        </radialGradient>
      </defs>
      {/* Clear glass base disc */}
      <ellipse
        cx="132"
        cy="170"
        rx="82"
        ry="20"
        fill="url(#glass-base-disc)"
        stroke="#93C5FD"
        strokeWidth="1.4"
      />
      <ellipse
        cx="132"
        cy="163"
        rx="82"
        ry="18"
        fill="url(#glass-base-disc)"
        stroke="#BFDBFE"
        strokeWidth="1.2"
      />
      {/* Vertical glass rods */}
      <g stroke="#93C5FD" strokeWidth="3.5" strokeLinecap="round" opacity="0.65">
        <line x1="168" y1="108" x2="168" y2="162" />
        <line x1="178" y1="96" x2="178" y2="160" />
        <line x1="188" y1="114" x2="188" y2="162" />
      </g>
      {/* Translucent blue glass DNA double helix */}
      <path
        d="M96 14 C132 34, 68 58, 114 82 C152 102, 74 126, 118 158"
        stroke="url(#glass-helix-blue)"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M126 14 C86 38, 152 60, 102 84 C64 104, 144 128, 96 158"
        stroke="url(#glass-helix-blue)"
        strokeWidth="7"
        strokeLinecap="round"
      />
      {/* Base-pair glass rungs */}
      <g stroke="#3B82F6" strokeOpacity="0.55" strokeWidth="2.4" strokeLinecap="round">
        <line x1="98" y1="26" x2="122" y2="26" />
        <line x1="94" y1="46" x2="126" y2="46" />
        <line x1="98" y1="68" x2="120" y2="68" />
        <line x1="94" y1="96" x2="126" y2="96" />
        <line x1="92" y1="118" x2="126" y2="118" />
        <line x1="98" y1="142" x2="120" y2="142" />
      </g>
    </svg>
  ),
  disc: (
    <svg
      viewBox="0 0 200 190"
      fill="none"
      aria-hidden="true"
      className="h-44 w-44 sm:h-48 sm:w-48"
    >
      <defs>
        <linearGradient id="vertical-blue-lens" x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#EFF6FF" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#93C5FD" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#1D7AFC" stopOpacity="0.65" />
        </linearGradient>
      </defs>
      {/* Glass pedestal */}
      <ellipse
        cx="118"
        cy="166"
        rx="58"
        ry="14"
        fill="#EFF6FF"
        stroke="#93C5FD"
        strokeWidth="1.4"
      />
      <ellipse
        cx="118"
        cy="158"
        rx="58"
        ry="13"
        fill="#FFFFFF"
        stroke="#BFDBFE"
        strokeWidth="1.2"
      />
      {/* Angled blue glass lens */}
      <ellipse
        cx="120"
        cy="92"
        rx="44"
        ry="62"
        transform="rotate(8 120 92)"
        fill="url(#vertical-blue-lens)"
        stroke="#3B82F6"
        strokeOpacity="0.5"
        strokeWidth="2"
      />
      {/* Analytical calibration pins inside the lens */}
      <g stroke="#03256C" strokeOpacity="0.45" strokeWidth="1.2">
        <line x1="100" y1="148" x2="100" y2="98" />
        <line x1="112" y1="150" x2="112" y2="78" />
        <line x1="124" y1="150" x2="124" y2="88" />
        <line x1="136" y1="148" x2="136" y2="104" />
      </g>
      <g fill="#03256C" fillOpacity="0.6">
        <circle cx="100" cy="98" r="2.2" />
        <circle cx="112" cy="78" r="2.2" />
        <circle cx="124" cy="88" r="2.2" />
        <circle cx="136" cy="104" r="2.2" />
      </g>
    </svg>
  ),
  capsule: (
    <svg
      viewBox="0 0 220 150"
      fill="none"
      aria-hidden="true"
      className="h-36 w-52 sm:h-40 sm:w-56"
    >
      <defs>
        <linearGradient id="capsule-blue-half" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#93C5FD" />
          <stop offset="45%" stopColor="#1D7AFC" />
          <stop offset="100%" stopColor="#03256C" />
        </linearGradient>
        <linearGradient id="capsule-clear-half" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="60%" stopColor="#EFF6FF" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#BFDBFE" stopOpacity="0.85" />
        </linearGradient>
      </defs>
      {/* Soft contact shadow */}
      <ellipse cx="116" cy="128" rx="74" ry="10" fill="#1D7AFC" fillOpacity="0.1" />
      {/* Tilted capsule group */}
      <g transform="rotate(14 114 82)">
        {/* Clear right half */}
        <rect
          x="104"
          y="50"
          width="84"
          height="58"
          rx="29"
          fill="url(#capsule-clear-half)"
          stroke="#93C5FD"
          strokeWidth="1.5"
        />
        {/* Micro-pellets inside clear half */}
        <g fill="#60A5FA" fillOpacity="0.65" stroke="#FFFFFF" strokeWidth="0.6">
          <circle cx="130" cy="74" r="4.5" />
          <circle cx="142" cy="68" r="4" />
          <circle cx="148" cy="80" r="4.5" />
          <circle cx="136" cy="87" r="4.2" />
          <circle cx="158" cy="73" r="3.8" />
          <circle cx="164" cy="84" r="4.2" />
          <circle cx="150" cy="92" r="4" />
          <circle cx="171" cy="76" r="3.8" />
        </g>
        {/* Royal-blue left half */}
        <path
          d="M66 50 H116 V108 H66 A29 29 0 0 1 66 50 Z"
          fill="url(#capsule-blue-half)"
        />
        {/* Specular glass highlight */}
        <path
          d="M52 62 H166"
          stroke="#FFFFFF"
          strokeOpacity="0.55"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </g>
    </svg>
  ),
  molecule: (
    <svg
      viewBox="0 0 210 180"
      fill="none"
      aria-hidden="true"
      className="h-44 w-48 sm:h-48 sm:w-52"
    >
      <defs>
        <radialGradient id="glass-sphere-blue" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#BFDBFE" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#1D7AFC" stopOpacity="0.75" />
        </radialGradient>
        <radialGradient id="glass-sphere-navy" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#93C5FD" />
          <stop offset="55%" stopColor="#1D7AFC" />
          <stop offset="100%" stopColor="#03256C" />
        </radialGradient>
      </defs>
      {/* Molecular bonds */}
      <g stroke="#93C5FD" strokeWidth="5" strokeLinecap="round">
        <line x1="78" y1="88" x2="132" y2="112" />
        <line x1="132" y1="112" x2="162" y2="72" />
        <line x1="132" y1="112" x2="148" y2="152" />
        <line x1="132" y1="112" x2="96" y2="156" />
        <line x1="162" y1="72" x2="192" y2="102" />
      </g>
      {/* Glass spheres */}
      <circle cx="72" cy="86" r="24" fill="url(#glass-sphere-blue)" stroke="#60A5FA" strokeWidth="1.2" />
      <circle cx="132" cy="112" r="14" fill="url(#glass-sphere-navy)" />
      <circle cx="164" cy="70" r="17" fill="url(#glass-sphere-blue)" stroke="#60A5FA" strokeWidth="1.2" />
      <circle cx="148" cy="154" r="15" fill="url(#glass-sphere-blue)" stroke="#60A5FA" strokeWidth="1.2" />
      <circle cx="94" cy="158" r="13" fill="url(#glass-sphere-blue)" stroke="#60A5FA" strokeWidth="1.2" />
      <circle cx="192" cy="102" r="11" fill="url(#glass-sphere-blue)" stroke="#60A5FA" strokeWidth="1.2" />
    </svg>
  ),
}

/**
 * Editorial 2x2 pharmaceutical R&D capabilities grid with translucent
 * blue glass scientific illustrations.
 */
export function ResearchCapabilitiesSection() {
  const containerRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return
      }

      gsap.from('.capability-card', {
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
      ref={containerRef}
      className="relative z-10 border-t border-slate-100 bg-[#F4F8FF] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {/* Top Split Header */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-wider text-[#03256C] uppercase">
              Where We Focus
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-[#1c2024] sm:text-4xl lg:text-[2.75rem]">
              Formulation &amp; Research
              <br />
              Capabilities
            </h2>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              Our scientific teams combine validated analytical methods and
              sterile formulation expertise to deliver reliable therapies.
            </p>

            <div
              aria-hidden="true"
              className="mt-5 flex items-center"
            >
              <span className="h-[2px] w-7 bg-[#03256C]" />
              <span className="h-px flex-1 bg-[#03256C]/15" />
            </div>

            <div className="mt-5">
              <a href="#contact">
                <Button variant="primary" size="md">
                  Partner With Us
                  {ARROW_RIGHT_ICON}
                </Button>
              </a>
            </div>
          </div>
        </div>

        {/* 2x2 Architectural Bento Cards */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
          {RESEARCH_CAPABILITIES.map((item) => (
            <article
              key={item.title}
              className="capability-card group relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-xl border border-sky-100/80 bg-white p-7 transition-all duration-300 hover:border-sky-200 hover:shadow-md sm:min-h-[280px] sm:p-8"
            >
              <div className="relative z-10 max-w-xs">
                <h3 className="font-display text-lg font-semibold tracking-tight text-[#1c2024] sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-500 sm:text-sm">
                  {item.description}
                </p>
              </div>

              <div className="pointer-events-none mt-4 flex justify-end self-end transition-transform duration-500 group-hover:scale-[1.03] sm:absolute sm:right-2 sm:bottom-0 sm:mt-0">
                {CAPABILITY_ARTWORKS[item.artwork]}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
