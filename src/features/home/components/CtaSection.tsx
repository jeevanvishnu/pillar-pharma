import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { Button } from '../../../components/ui/Button'

gsap.registerPlugin(ScrollTrigger)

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

const MACRO_GLASS_BACKDROP = (
  <svg
    aria-hidden="true"
    viewBox="0 0 1200 620"
    preserveAspectRatio="xMidYMid slice"
    className="pointer-events-none absolute inset-0 h-full w-full"
  >
    <defs>
      <radialGradient id="cta-sphere-clear" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
        <stop offset="60%" stopColor="#EBF4FF" stopOpacity="0.65" />
        <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.4" />
      </radialGradient>
      <radialGradient id="cta-sphere-blue" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#DBEAFE" stopOpacity="0.9" />
        <stop offset="55%" stopColor="#60A5FA" stopOpacity="0.55" />
        <stop offset="100%" stopColor="#1D7AFC" stopOpacity="0.45" />
      </radialGradient>
      <linearGradient id="cta-capsule-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
        <stop offset="50%" stopColor="#93C5FD" stopOpacity="0.5" />
        <stop offset="100%" stopColor="#1D7AFC" stopOpacity="0.65" />
      </linearGradient>
    </defs>

    {/* Large foreground/corner glass spheres */}
    <circle
      cx="145"
      cy="510"
      r="138"
      fill="url(#cta-sphere-clear)"
      stroke="#93C5FD"
      strokeOpacity="0.55"
      strokeWidth="2"
    />
    <path
      d="M58 430 A105 105 0 0 1 182 396"
      stroke="#FFFFFF"
      strokeOpacity="0.85"
      strokeWidth="4"
      strokeLinecap="round"
    />

    <circle
      cx="1095"
      cy="92"
      r="128"
      fill="url(#cta-sphere-clear)"
      stroke="#93C5FD"
      strokeOpacity="0.5"
      strokeWidth="2"
    />
    <circle cx="1110" cy="76" r="28" fill="url(#cta-sphere-blue)" />

    {/* Floating micro-spheres & molecular bubbles */}
    <circle cx="112" cy="148" r="46" fill="url(#cta-sphere-clear)" stroke="#BFDBFE" strokeWidth="1.5" />
    <circle cx="284" cy="112" r="24" fill="url(#cta-sphere-blue)" />
    <circle cx="348" cy="48" r="42" fill="url(#cta-sphere-clear)" stroke="#93C5FD" strokeWidth="1.5" />
    <circle cx="842" cy="84" r="28" fill="url(#cta-sphere-blue)" />
    <circle cx="792" cy="472" r="48" fill="url(#cta-sphere-blue)" stroke="#93C5FD" strokeWidth="1.5" />
    <circle cx="1090" cy="446" r="44" fill="url(#cta-sphere-clear)" stroke="#93C5FD" strokeWidth="1.5" />
    <circle cx="988" cy="542" r="64" fill="url(#cta-sphere-clear)" stroke="#BFDBFE" strokeWidth="1.5" />
    <circle cx="495" cy="545" r="24" fill="url(#cta-sphere-blue)" />
    <circle cx="364" cy="560" r="16" fill="url(#cta-sphere-blue)" />

    {/* Floating translucent glass capsules */}
    <g transform="translate(730 120) rotate(-32)">
      <rect
        x="0"
        y="0"
        width="68"
        height="28"
        rx="14"
        fill="url(#cta-capsule-grad)"
        stroke="#93C5FD"
        strokeWidth="1.5"
      />
      <rect x="34" y="4" width="28" height="20" rx="10" fill="#1D7AFC" fillOpacity="0.35" />
    </g>

    <g transform="translate(115 470) rotate(36)">
      <rect
        x="0"
        y="0"
        width="74"
        height="30"
        rx="15"
        fill="url(#cta-capsule-grad)"
        stroke="#93C5FD"
        strokeWidth="1.5"
      />
      <rect x="6" y="5" width="30" height="20" rx="10" fill="#03256C" fillOpacity="0.28" />
    </g>
  </svg>
)

/**
 * Framed Call-to-Action section featuring a bright microscopic blue-glass
 * backdrop and a centered frosted glassmorphic action card.
 */
export function CtaSection() {
  const containerRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return
      }

      gsap.from('.cta-glass-card', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 78%',
          once: true,
        },
      })
    },
    { scope: containerRef }
  )

  return (
    <section
      id="contact"
      ref={containerRef}
      className="relative z-10 bg-[#0B1F3A] p-4 sm:p-8 lg:p-10"
    >
      <div className="relative mx-auto flex min-h-[440px] max-w-[1440px] items-center justify-center overflow-hidden rounded-2xl bg-linear-to-br from-[#F8FBFF] via-[#EFF6FF] to-[#E2EEFF] px-5 py-16 sm:min-h-[500px] sm:px-10 lg:px-14">
        {MACRO_GLASS_BACKDROP}

        {/* Centered Frosted Glass Card */}
        <div className="cta-glass-card relative z-10 w-full max-w-5xl rounded-xl border border-white/70 bg-[#DCE8F8]/78 p-7 shadow-xl shadow-[#03256C]/10 backdrop-blur-md sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <h2 className="font-display text-2xl font-semibold leading-[1.15] tracking-[-0.025em] text-[#1c2024] sm:text-3xl lg:text-[2.25rem]">
                Advancing sterile care starts with a partnership.
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                Discover how Philler Pharmaceutical&apos;s research, WHO-GMP
                facilities, and global supply teams work together to shape the
                future of patient care.
              </p>

              <div aria-hidden="true" className="mt-5 flex items-center">
                <span className="h-[2px] w-7 bg-[#03256C]" />
                <span className="h-px flex-1 bg-[#03256C]/20" />
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a href="#about">
                  <Button variant="primary" size="md">
                    Explore Our Company
                    {ARROW_RIGHT_ICON}
                  </Button>
                </a>
                <a href="#footer-subscribe">
                  <Button variant="secondary" size="md">
                    Partner With Us
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
