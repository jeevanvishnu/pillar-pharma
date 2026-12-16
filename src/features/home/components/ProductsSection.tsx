import { useRef } from 'react'
import type { ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

type ProductIconKey =
  | 'injectables'
  | 'oral'
  | 'cardio'
  | 'antiInfectives'
  | 'pediatric'
  | 'biologics'

interface ProductCategory {
  readonly title: string
  readonly tag: string
  readonly description: string
  readonly dosageForms: string
  readonly icon: ProductIconKey
}

const PRODUCT_CATEGORIES: readonly ProductCategory[] = [
  {
    title: 'Sterile Injectables',
    tag: 'Critical Care',
    description:
      'Aseptic liquid and lyophilized vials formulated for ICU, emergency, and hospital infusion therapy.',
    dosageForms: 'IV Vials • Ampoules',
    icon: 'injectables',
  },
  {
    title: 'Oral Solid Dosages',
    tag: 'Chronic Therapy',
    description:
      'Film-coated tablets and sustained-release capsules engineered for consistent bioavailability and adherence.',
    dosageForms: 'Tablets • Capsules',
    icon: 'oral',
  },
  {
    title: 'Cardiovascular Care',
    tag: 'Cardiology',
    description:
      'Targeted antihypertensive, lipid-lowering, and antiplatelet therapies supporting long-term heart health.',
    dosageForms: 'Modified Release • Oral',
    icon: 'cardio',
  },
  {
    title: 'Anti-Infectives',
    tag: 'Hospital & OPD',
    description:
      'Broad-spectrum antimicrobial and antiviral formulations manufactured under strict sterile controls.',
    dosageForms: 'Dry Syrups • Injections',
    icon: 'antiInfectives',
  },
  {
    title: 'Pediatric Formulations',
    tag: 'Pediatric Care',
    description:
      'Palatable oral suspensions and calibrated drops designed for safe, accurate pediatric dosing.',
    dosageForms: 'Syrups • Oral Drops',
    icon: 'pediatric',
  },
  {
    title: 'Specialty Biologics',
    tag: 'Biotech',
    description:
      'Cold-chain stabilized biosimilars and targeted therapies developed for complex immunological care.',
    dosageForms: 'Pre-filled Syringes',
    icon: 'biologics',
  },
] as const

const PRODUCT_ICONS: Record<ProductIconKey, ReactNode> = {
  injectables: (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 2l4 4M17 7l3-3M19 9L8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5M9 11l4 4M5 19l-3 3" />
    </svg>
  ),
  oral: (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M10.5 20.5 20.5 10.5a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
      <path d="M8.5 8.5l7 7" />
    </svg>
  ),
  cardio: (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      <path d="M7.5 11.5h2l1.5-2.5 2 5 1.5-2.5h2" />
    </svg>
  ),
  antiInfectives: (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M12 8v8M8 12h8" />
    </svg>
  ),
  pediatric: (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 3h6v3l2.5 3.5a2 2 0 0 1 .5 1.3V19a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-8.2a2 2 0 0 1 .5-1.3L9 6V3z" />
      <path d="M9 13h6M12 10v6" />
    </svg>
  ),
  biologics: (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="2.5" />
      <circle cx="5" cy="7" r="2" />
      <circle cx="19" cy="7" r="2" />
      <circle cx="5" cy="17" r="2" />
      <circle cx="19" cy="17" r="2" />
      <path d="M6.8 8.2l3.2 2.4M17.2 8.2L14 10.6M6.8 15.8l3.2-2.4M17.2 15.8L14 13.4" />
    </svg>
  ),
}

/**
 * Light-blue Products section showcasing six core pharmaceutical
 * product lines with domain-matched clinical icons.
 */
export function ProductsSection() {
  const containerRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return
      }

      gsap.from('.product-card', {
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
      id="product"
      ref={containerRef}
      className="border-t border-sky-100 bg-[#EAF3FF] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#03256C] uppercase">
              Our Products
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-semibold leading-[1.15] tracking-[-0.025em] text-[#1c2024] sm:text-4xl lg:text-[2.65rem]">
              Therapeutic Formulations Across Critical Care
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-[15px]">
            WHO-GMP certified product lines engineered for clinical safety,
            dosage precision, and dependable global hospital supply.
          </p>
        </div>

        {/* 6 Product Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCT_CATEGORIES.map((product) => (
            <article
              key={product.title}
              className="product-card group flex flex-col justify-between rounded-2xl border border-sky-100/90 bg-white p-7 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-[#EBF4FF] text-[#03256C] transition-colors duration-300 group-hover:bg-[#03256C] group-hover:text-white">
                    {PRODUCT_ICONS[product.icon]}
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-medium text-slate-600">
                    {product.tag}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-lg font-semibold tracking-tight text-[#1c2024]">
                  {product.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {product.description}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <span className="text-xs font-medium text-[#03256C]">
                  {product.dosageForms}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
