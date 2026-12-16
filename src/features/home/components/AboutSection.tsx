import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import aboutUsImage from '../../../assets/about-us.jpg'
import { Button } from '../../../components/ui/Button'

gsap.registerPlugin(ScrollTrigger)

const ABOUT_SENTENCES: readonly string[] = [
  'At Philler Pharmaceutical, we combine clinical expertise with precision sterile manufacturing to deliver safe, reliable medicines.',
  'Our WHO-GMP certified laboratories uphold strict analytical quality control at every stage from formulation development to final release.',
  'Guided by integrity and scientific rigor, we partner with hospitals and healthcare providers across 30+ countries to improve patient outcomes.',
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
 * Editorial About Us section with a blue studio sculpture on the left
 * and scroll-linked sentence reveal typography on the right.
 */
export function AboutSection() {
  const containerRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return
      }

      gsap.from('.about-media', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          once: true,
        },
      })

      gsap.fromTo(
        '.about-scroll-word',
        { opacity: 0.2 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-scroll-copy',
            start: 'top 84%',
            end: 'top 36%',
            scrub: 0.6,
          },
        }
      )
    },
    { scope: containerRef }
  )

  return (
    <section
      id="about"
      ref={containerRef}
      className="bg-white py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Left studio image */}
        <div className="about-media lg:col-span-5">
          <div className="overflow-hidden rounded-2xl bg-pharma-ice shadow-xs">
            <img
              src={aboutUsImage}
              alt="Philler Pharmaceutical sterile laboratory with glass vials and researcher inspecting a formulation sample"
              className="aspect-square w-full object-cover object-center"
              loading="lazy"
            />
          </div>
        </div>

        {/* Right editorial copy with scroll-visible motion */}
        <div className="lg:col-span-7 lg:pl-4">
          <p className="text-xs font-semibold tracking-wider text-[#03256C] uppercase">
            About Us
          </p>

          <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-[#1c2024] sm:text-4xl lg:text-[2.75rem]">
            Dedicated to precision formulations and global patient trust.
          </h2>

          <div className="about-scroll-copy mt-6 max-w-xl space-y-3 text-sm leading-relaxed text-[#1c2024] sm:text-base">
            {ABOUT_SENTENCES.map((sentence, sentenceIndex) => (
              <p key={sentenceIndex}>
                {sentence.split(' ').map((word, wordIndex) => (
                  <span
                    key={`${sentenceIndex}-${wordIndex}`}
                    className="about-scroll-word inline-block"
                  >
                    {word}&nbsp;
                  </span>
                ))}
              </p>
            ))}
          </div>

          <div className="mt-8">
            <a href="#service">
              <Button
                variant="secondary"
                size="md"
                className="border-slate-300 hover:border-[#03256C] hover:text-[#03256C]"
              >
                About Our Company
                {ARROW_RIGHT_ICON}
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
