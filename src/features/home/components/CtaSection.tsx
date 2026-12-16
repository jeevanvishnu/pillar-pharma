import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { Button } from '../../../components/ui/Button'

gsap.registerPlugin(ScrollTrigger)

const PARTNER_BENEFITS: readonly string[] = [
  'WHO-GMP certified sterile manufacturing and analytical quality control.',
  'Dedicated regulatory dossier, stability data, and COA documentation support.',
  'Reliable global cold-chain supply for hospitals across 30+ countries.',
] as const

const CHECK_CIRCLE_ICON = (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="mt-0.5 shrink-0 text-[#1D7AFC]"
  >
    <circle cx="12" cy="12" r="9.5" />
    <path d="m8.5 12.2 2.3 2.3 4.7-4.8" />
  </svg>
)

/**
 * Overlapping Call-to-Action card with clinical partnership highlights
 * and an inquiry form straddling the light-to-dark footer transition.
 */
export function CtaSection() {
  const containerRef = useRef<HTMLElement>(null)
  const [fullName, setFullName] = useState('')
  const [company, setCompany] = useState('')
  const [email, setEmail] = useState('')
  const [inquiry, setInquiry] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return
      }

      gsap.from('.cta-overlap-card', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          once: true,
        },
      })
    },
    { scope: containerRef }
  )

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!fullName.trim() || !email.trim()) return
    setSubmitted(true)
    setFullName('')
    setCompany('')
    setEmail('')
    setInquiry('')
  }

  return (
    <section
      id="contact"
      ref={containerRef}
      className="relative z-20 bg-white pt-14 sm:pt-20"
    >
      {/* Bottom half dark backdrop so the card overlaps seamlessly into the Footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[#0B1F3A]"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div
          className="cta-overlap-card relative overflow-hidden rounded-2xl border border-slate-200/80 shadow-2xl shadow-[#03256C]/15"
          style={{
            background:
              'linear-gradient(110deg, #FFFFFF 0%, #F8FBFF 46%, #E3EEFF 74%, #60A5FA 100%)',
          }}
        >
          {/* Subtle dotted pattern over the right blue gradient */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-35"
            style={{
              backgroundImage:
                'radial-gradient(rgba(255, 255, 255, 0.7) 1px, transparent 1px)',
              backgroundSize: '18px 18px',
            }}
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
            {/* Left Copy & Checklist */}
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#1D7AFC] uppercase">
                Partner With Us
              </p>

              <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-[#1c2024] sm:text-4xl lg:text-[2.6rem]">
                Advancing sterile care starts with a partnership.
              </h2>

              <ul className="mt-8 space-y-4">
                {PARTNER_BENEFITS.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-3 text-sm leading-relaxed text-slate-600"
                  >
                    {CHECK_CIRCLE_ICON}
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Elevated Form Card */}
            <div className="lg:col-span-6">
              <div className="rounded-xl border border-white/90 bg-white p-6 shadow-xl shadow-[#03256C]/12 sm:p-8">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="cta-full-name"
                        className="block text-xs font-medium text-[#1c2024]"
                      >
                        Full Name
                      </label>
                      <input
                        id="cta-full-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value)
                          if (submitted) setSubmitted(false)
                        }}
                        placeholder="Enter your name"
                        className="mt-1.5 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-[#1c2024] placeholder:text-slate-400 transition-colors focus:border-[#03256C] focus:outline-none sm:text-sm"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="cta-company"
                        className="block text-xs font-medium text-[#1c2024]"
                      >
                        Company (optional)
                      </label>
                      <input
                        id="cta-company"
                        type="text"
                        value={company}
                        onChange={(e) => {
                          setCompany(e.target.value)
                          if (submitted) setSubmitted(false)
                        }}
                        placeholder="Enter company name"
                        className="mt-1.5 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-[#1c2024] placeholder:text-slate-400 transition-colors focus:border-[#03256C] focus:outline-none sm:text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="cta-email"
                      className="block text-xs font-medium text-[#1c2024]"
                    >
                      Email
                    </label>
                    <input
                      id="cta-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value)
                        if (submitted) setSubmitted(false)
                      }}
                      placeholder="Enter your email"
                      className="mt-1.5 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-[#1c2024] placeholder:text-slate-400 transition-colors focus:border-[#03256C] focus:outline-none sm:text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cta-inquiry"
                      className="block text-xs font-medium text-[#1c2024]"
                    >
                      Describe Your Inquiry
                    </label>
                    <textarea
                      id="cta-inquiry"
                      rows={4}
                      value={inquiry}
                      onChange={(e) => {
                        setInquiry(e.target.value)
                        if (submitted) setSubmitted(false)
                      }}
                      placeholder="How can we help you?"
                      className="mt-1.5 w-full resize-none rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-[#1c2024] placeholder:text-slate-400 transition-colors focus:border-[#03256C] focus:outline-none sm:text-sm"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full rounded-full"
                  >
                    {submitted ? 'Inquiry Received' : 'Contact Us'}
                  </Button>

                  {submitted && (
                    <p
                      role="status"
                      className="text-center text-xs font-medium text-[#03256C]"
                    >
                      Thank you — our clinical partnerships team will reach out shortly.
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
