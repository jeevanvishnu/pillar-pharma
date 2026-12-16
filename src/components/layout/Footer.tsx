import { useState } from 'react'
import type { FormEvent } from 'react'
import { Button } from '../ui/Button'
import { Logo } from '../ui/Logo'

interface FooterColumn {
  readonly heading: string
  readonly links: readonly { readonly label: string; readonly href: string }[]
}

const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    heading: 'Company',
    links: [
      { label: 'About Us', href: '#about' },
      { label: 'Quality & GMP', href: '#service' },
      { label: 'Global Presence', href: '#impact' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    heading: 'Science',
    links: [
      { label: 'Formulation R&D', href: '#service' },
      { label: 'Analytical Testing', href: '#service' },
      { label: 'Therapeutic Areas', href: '#product' },
      { label: 'Stability Studies', href: '#service' },
    ],
  },
  {
    heading: 'Solutions',
    links: [
      { label: 'Sterile Injectables', href: '#product' },
      { label: 'Oral Solid Dosages', href: '#product' },
      { label: 'Contract Manufacturing', href: '#service' },
      { label: 'Cold-Chain Supply', href: '#service' },
    ],
  },
  {
    heading: 'Compliance',
    links: [
      { label: 'WHO-GMP Standards', href: '#about' },
      { label: 'Access to Medicine', href: '#impact' },
      { label: 'Ethics & Safety', href: '#about' },
    ],
  },
  {
    heading: 'Social',
    links: [
      { label: 'LinkedIn', href: '#contact' },
      { label: 'Facebook', href: '#contact' },
      { label: 'Twitter / X', href: '#contact' },
      { label: 'Instagram', href: '#contact' },
    ],
  },
] as const

const ARROW_RIGHT_ICON = (
  <svg
    width="13"
    height="13"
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
 * Clean white pharmaceutical footer matching the 5-column directory
 * and left-aligned Partner With Us subscribe bar.
 */
export function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer
      id="footer-subscribe"
      className="relative z-10 border-t border-slate-200/80 bg-white text-[#1c2024]"
    >
      <div className="mx-auto max-w-[1440px] px-5 pt-16 pb-10 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Logo + Partner With Us Subscribe Bar */}
          <div className="lg:col-span-4">
            <Logo />

            <form
              onSubmit={handleSubscribe}
              className="mt-7 flex max-w-[290px] items-center justify-between gap-2 rounded-md border border-slate-300 bg-white p-1.5 pl-3 transition-colors focus-within:border-[#03256C]"
            >
              <label htmlFor="footer-email" className="sr-only">
                Partner email address
              </label>
              <input
                id="footer-email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (subscribed) setSubscribed(false)
                }}
                placeholder={subscribed ? 'Subscribed!' : 'Partner With Us'}
                className="min-w-0 flex-1 bg-transparent text-xs text-[#1c2024] placeholder:text-slate-600 focus:outline-none"
              />
              <Button type="submit" variant="primary" size="md">
                {subscribed ? 'Joined' : 'Subscribe'}
                {ARROW_RIGHT_ICON}
              </Button>
            </form>
          </div>

          {/* Right 5 Directory Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-5 lg:col-span-8">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.heading}>
                <h3 className="font-display text-sm font-semibold text-[#1c2024]">
                  {column.heading}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-xs text-slate-500 transition-colors hover:text-[#03256C]"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-slate-200/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Philler Pharmaceutical.</p>

          <div className="flex flex-wrap items-center gap-3">
            <a href="#about" className="transition-colors hover:text-[#03256C]">
              Privacy
            </a>
            <span aria-hidden="true" className="text-slate-300">
              |
            </span>
            <a href="#about" className="transition-colors hover:text-[#03256C]">
              Terms
            </a>
            <span aria-hidden="true" className="text-slate-300">
              |
            </span>
            <a href="#about" className="transition-colors hover:text-[#03256C]">
              Accessibility
            </a>
            <span aria-hidden="true" className="text-slate-300">
              |
            </span>
            <a href="#about" className="transition-colors hover:text-[#03256C]">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

