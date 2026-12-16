import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { Button } from '../../../components/ui/Button'
import sterileRdImg from '../../../assets/capability-sterile-rd.webp'
import analyticalImg from '../../../assets/capability-analytical.webp'
import solidCapsuleImg from '../../../assets/capability-solid-capsule.webp'
import stabilityImg from '../../../assets/capability-stability.webp'

gsap.registerPlugin(ScrollTrigger)

interface ResearchCapability {
  readonly title: string
  readonly description: string
  readonly image: string
  readonly imageAlt: string
}

const RESEARCH_CAPABILITIES: readonly ResearchCapability[] = [
  {
    title: 'Sterile Formulation R&D',
    description:
      'Developing stable parenteral, lyophilized, and bioavailable dosage forms for critical hospital care.',
    image: sterileRdImg,
    imageAlt:
      'Sterile glass injection vials and precision micropipette in a cleanroom R&D laboratory',
  },
  {
    title: 'Analytical Method Validation',
    description:
      'Validating potency, purity, and dissolution profiles under ICH guidelines for global regulatory approval.',
    image: analyticalImg,
    imageAlt:
      'HPLC analytical sample vials and laboratory glassware for potency and purity testing',
  },
  {
    title: 'Solid & Capsule Engineering',
    description:
      'Optimizing sustained-release granules and film-coated oral dosages for consistent therapeutic absorption.',
    image: solidCapsuleImg,
    imageAlt:
      'Blue-and-white pharmaceutical capsules and white film-coated tablets',
  },
  {
    title: 'Bioequivalence & Stability',
    description:
      'Accelerating clinical readiness with real-time ICH stability chambers and predictive formulation analytics.',
    image: stabilityImg,
    imageAlt:
      'Borosilicate pharmaceutical stability sample bottles and volumetric flasks in clinical lighting',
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

/**
 * Editorial 2x2 pharmaceutical R&D capabilities grid with high-key
 * studio photography matching each capability card.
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

            <div aria-hidden="true" className="mt-5 flex items-center">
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
              <div className="relative z-10 max-w-[290px]">
                <h3 className="font-display text-lg font-semibold tracking-tight text-[#1c2024] sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-500 sm:text-sm">
                  {item.description}
                </p>
              </div>

              <div className="relative mt-5 h-44 w-full overflow-hidden rounded-lg sm:absolute sm:right-0 sm:bottom-0 sm:mt-0 sm:h-full sm:w-[54%] sm:rounded-none">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                />
                {/* Soft fade into the white card body */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 hidden bg-linear-to-r from-white via-white/35 to-transparent sm:block"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-linear-to-b from-white to-transparent sm:hidden"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
