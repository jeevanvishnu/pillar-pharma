import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import teamDoctorImage from '../../../assets/team-doctor.webp'

interface TeamMember {
  readonly name: string
  readonly role: string
  readonly specialty: string
}

const TEAM_MEMBERS: readonly TeamMember[] = [
  {
    name: 'Dr. Marcus Chen, MD',
    role: 'Chief Medical Officer',
    specialty:
      '18+ years leading clinical safety, bioequivalence studies, and global medical governance.',
  },
  {
    name: 'Dr. David Alverez, PhD',
    role: 'VP of Formulation R&D',
    specialty:
      'Specializes in sterile parenteral stability, lyophilization, and sustained-release dosages.',
  },
  {
    name: 'Dr. Daniel Foster, PhD',
    role: 'Head of Quality & GMP',
    specialty:
      'Directs WHO-GMP compliance, ICH analytical validation, and batch release assurance.',
  },
  {
    name: 'Dr. Thomas Reid',
    role: 'Director of Sterile Operations',
    specialty:
      'Leads ISO-5 aseptic fill-finish suites and validated global cold-chain distribution.',
  },
] as const

/**
 * Our Team section placed directly below Where We Focus, featuring
 * four clinical leadership cards with directional one-by-one GSAP transitions.
 */
export function TeamSection() {
  const containerRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const grid = gridRef.current
      if (
        !grid ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return
      }

      gsap.set('.team-card', { y: -44, opacity: 0, force3D: true })

      let isShown = false
      let lastScrollY = window.scrollY

      const showCards = () => {
        if (isShown) return
        isShown = true
        gsap.killTweensOf('.team-card')
        gsap.to('.team-card', {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.24,
          ease: 'power3.out',
          force3D: true,
          overwrite: 'auto',
        })
      }

      const hideCards = () => {
        if (!isShown) return
        isShown = false
        gsap.killTweensOf('.team-card')
        gsap.to('.team-card', {
          y: -44,
          opacity: 0,
          duration: 0.45,
          stagger: { each: 0.14, from: 'end' },
          ease: 'power2.in',
          overwrite: 'auto',
        })
      }

      const checkScroll = () => {
        const currentScrollY = window.scrollY
        const scrollingUp = currentScrollY < lastScrollY
        lastScrollY = currentScrollY

        const rect = grid.getBoundingClientRect()
        const vh = window.innerHeight

        if (rect.bottom >= 0 && rect.top <= vh * (scrollingUp ? 0.65 : 0.85)) {
          showCards()
        } else if (scrollingUp && rect.top > vh * 0.68) {
          hideCards()
        }
      }

      const initialRect = grid.getBoundingClientRect()
      if (initialRect.top <= window.innerHeight * 0.85 && initialRect.bottom >= 0) {
        showCards()
      }

      const rafId = requestAnimationFrame(checkScroll)
      window.addEventListener('scroll', checkScroll, { passive: true })

      return () => {
        cancelAnimationFrame(rafId)
        window.removeEventListener('scroll', checkScroll)
      }
    },
    { scope: containerRef }
  )

  return (
    <section
      id="team"
      ref={containerRef}
      className="relative z-10 border-t border-slate-100 bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#03256C] uppercase">
              Our Team
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-semibold leading-[1.15] tracking-[-0.025em] text-[#1c2024] sm:text-4xl lg:text-[2.65rem]">
              Scientific &amp; Clinical Leadership
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-[15px]">
            Guided by experienced pharmaceutical scientists, medical directors,
            and regulatory specialists committed to patient safety.
          </p>
        </div>

        {/* 4 Team Cards */}
        <div
          ref={gridRef}
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.name}
              className="team-card group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xs transition-[border-color,box-shadow] duration-300 will-change-[transform,opacity] hover:border-sky-200 hover:shadow-md"
           >
              <div className="overflow-hidden bg-[#EBF4FF]">
                <img
                  src={teamDoctorImage}
                  alt={`${member.name}, ${member.role}`}
                  decoding="async"
                  className="aspect-square w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-6">
                <h3 className="font-display text-base font-semibold tracking-tight text-[#1c2024]">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#03256C]">
                  {member.role}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-500">
                  {member.specialty}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
