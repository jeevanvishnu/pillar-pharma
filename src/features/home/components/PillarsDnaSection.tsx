import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

interface ClinicalPillar {
  readonly title: string
  readonly subtitle: string
  readonly position: 'top' | 'bottom'
  readonly offsetClass: string
  readonly featured?: boolean
  readonly icon: 'formulation' | 'compliance' | 'sterility' | 'reliability'
}

const CLINICAL_PILLARS: readonly ClinicalPillar[] = [
  {
    title: 'Formulation',
    subtitle: 'Molecular stability & bioavailability',
    position: 'top',
    offsetClass: 'lg:left-[8%]',
    featured: true,
    icon: 'formulation',
  },
  {
    title: 'Compliance',
    subtitle: 'WHO-GMP & global regulatory rigor',
    position: 'bottom',
    offsetClass: 'lg:left-[26%]',
    icon: 'compliance',
  },
  {
    title: 'Sterility',
    subtitle: 'Aseptic fill-finish precision',
    position: 'top',
    offsetClass: 'lg:left-[54%]',
    icon: 'sterility',
  },
  {
    title: 'Reliability',
    subtitle: 'Consistent supply in 30+ markets',
    position: 'bottom',
    offsetClass: 'lg:left-[73%]',
    icon: 'reliability',
  },
] as const

const PILLAR_ICONS: Record<ClinicalPillar['icon'], React.ReactNode> = {
  formulation: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 3h6M10 3v5.4L5.2 17.2A2 2 0 0 0 7 20h10a2 2 0 0 0 1.8-2.8L14 8.4V3" />
      <path d="M7.5 15h9" />
    </svg>
  ),
  compliance: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3l7 3v5c0 4.8-3 8.8-7 10-4-1.2-7-5.2-7-10V6l7-3z" />
      <path d="M9.5 12l1.8 1.8 3.4-3.6" />
    </svg>
  ),
  sterility: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 2.5s6 6.7 6 11a6 6 0 1 1-12 0c0-4.3 6-11 6-11z" />
      <path d="M10 14.5a2 2 0 0 0 2 2" />
    </svg>
  ),
  reliability: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 0 0 18M12 3a14 14 0 0 1 0 18" />
    </svg>
  ),
}

interface PillarCardProps {
  pillar: ClinicalPillar
}

function PillarCard({ pillar }: PillarCardProps) {
  return (
    <div className="dna-pillar-card flex items-center gap-3.5">
      <div
        className={`flex size-10 shrink-0 items-center justify-center rounded-full shadow-2xs transition-transform duration-300 ${
          pillar.featured
            ? 'bg-[#03256C] text-white'
            : 'bg-[#EBF4FF] text-[#03256C]'
        }`}
      >
        {PILLAR_ICONS[pillar.icon]}
      </div>
      <div>
        <h3 className="font-display text-sm font-semibold text-[#1c2024] sm:text-base">
          {pillar.title}
        </h3>
        <p className="mt-0.5 text-xs text-slate-500">{pillar.subtitle}</p>
      </div>
    </div>
  )
}

/**
 * Animated horizontal DNA double-helix section showcasing Philler
 * Pharmaceutical's four clinical pillars.
 */
export function PillarsDnaSection() {
  const containerRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useGSAP(
    () => {
      const canvas = canvasRef.current
      if (!canvas) return
      const ctx = canvas.getContext('2d')
      if (!ctx) return

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches

      let width = 0
      let height = 0
      let dpr = 1

      const resizeCanvas = () => {
        const rect = canvas.getBoundingClientRect()
        dpr = Math.min(window.devicePixelRatio || 1, 2)
        width = rect.width
        height = rect.height
        canvas.width = Math.max(1, Math.floor(width * dpr))
        canvas.height = Math.max(1, Math.floor(height * dpr))
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      }

      resizeCanvas()

      const resizeObserver = new ResizeObserver(resizeCanvas)
      resizeObserver.observe(canvas)

      let time = 0

      const drawHelix = () => {
        if (width === 0 || height === 0) return

        ctx.clearRect(0, 0, width, height)

        const centerY = height / 2
        const amplitude = Math.min(height * 0.34, 52)
        const basePairs = width < 640 ? 34 : 58
        const frequency = Math.PI * 3.1

        for (let i = 0; i <= basePairs; i++) {
          const progress = i / basePairs
          const x = progress * width
          const phase = progress * frequency - time

          const yA = centerY + Math.sin(phase) * amplitude
          const yB = centerY + Math.sin(phase + Math.PI) * amplitude

          const depthA = (Math.cos(phase) + 1) / 2
          const depthB = (Math.cos(phase + Math.PI) + 1) / 2

          // Connecting base-pair rung
          ctx.beginPath()
          ctx.moveTo(x, yA)
          ctx.lineTo(x, yB)
          ctx.strokeStyle = 'rgba(3, 37, 108, 0.14)'
          ctx.lineWidth = 1.15
          ctx.stroke()

          // Draw back node first, then front node for true 3D depth
          const firstIsA = depthA < depthB
          const nodes = firstIsA
            ? [
                { y: yA, depth: depthA },
                { y: yB, depth: depthB },
              ]
            : [
                { y: yB, depth: depthB },
                { y: yA, depth: depthA },
              ]

          for (const node of nodes) {
            const radius = 2.1 + node.depth * 1.9
            const alpha = 0.25 + node.depth * 0.75

            ctx.beginPath()
            ctx.arc(x, node.y, radius, 0, Math.PI * 2)
            ctx.fillStyle =
              node.depth > 0.55
                ? `rgba(3, 37, 108, ${alpha.toFixed(2)})`
                : `rgba(29, 122, 252, ${alpha.toFixed(2)})`
            ctx.fill()
          }
        }
      }

      drawHelix()

      const tick = (_t: number, deltaTime: number) => {
        time += deltaTime * 0.0012
        drawHelix()
      }

      if (!prefersReducedMotion) {
        gsap.ticker.add(tick)

        gsap.from('.dna-pillar-card', {
          y: 18,
          opacity: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 76%',
            once: true,
          },
        })
      }

      return () => {
        gsap.ticker.remove(tick)
        resizeObserver.disconnect()
      }
    },
    { scope: containerRef }
  )

  return (
    <section
      ref={containerRef}
      className="overflow-hidden border-t border-slate-100 bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {/* Centered section header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold leading-[1.15] tracking-[-0.025em] text-[#1c2024] sm:text-4xl lg:text-[2.65rem]">
            Engineering sterile precision
            <br />
            from molecule to medicine.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-slate-500 sm:text-[15px]">
            Every Philler Pharmaceutical formulation is built on four clinical
            pillars—combining validated analytical science, GMP compliance, and
            patient-first safety.
          </p>
        </div>

        {/* Desktop alternating pillar + animated DNA helix stage */}
        <div className="relative mt-16 hidden lg:block">
          {/* Top-row pillars */}
          <div className="relative h-20">
            {CLINICAL_PILLARS.filter((p) => p.position === 'top').map(
              (pillar) => (
                <div
                  key={pillar.title}
                  className={`absolute top-0 ${pillar.offsetClass}`}
                >
                  <PillarCard pillar={pillar} />
                </div>
              )
            )}
          </div>

          {/* Animated horizontal DNA double-helix */}
          <div className="-mx-10 my-2 h-40">
            <canvas
              ref={canvasRef}
              aria-label="Animated DNA double-helix illustration"
              className="h-full w-full"
            />
          </div>

          {/* Bottom-row pillars */}
          <div className="relative h-20">
            {CLINICAL_PILLARS.filter((p) => p.position === 'bottom').map(
              (pillar) => (
                <div
                  key={pillar.title}
                  className={`absolute bottom-0 ${pillar.offsetClass}`}
                >
                  <PillarCard pillar={pillar} />
                </div>
              )
            )}
          </div>
        </div>

        {/* Responsive tablet/mobile grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:hidden">
          {CLINICAL_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-xl border border-slate-100 bg-pharma-ice/40 p-5"
            >
              <PillarCard pillar={pillar} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
