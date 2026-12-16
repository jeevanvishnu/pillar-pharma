import { useEffect, useState } from 'react'
import { PRIMARY_NAV_ITEMS } from '../../constants/navigation'
import { Button } from '../ui/Button'
import { Logo } from '../ui/Logo'

const MENU_ICON = (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
)

const CLOSE_ICON = (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M6 6l12 12M18 6l-12 12" />
  </svg>
)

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
 * Top navigation bar with left-aligned brand logo, centered frosted
 * navigation pill (Home, About, Service, Product, Contact), and right-aligned CTA.
 */
export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-slate-200/75 bg-white/95 backdrop-blur-md transition-all duration-300 ${
        isScrolled ? 'shadow-sm shadow-slate-900/5' : ''
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8 md:grid md:grid-cols-[1fr_auto_1fr] lg:px-10">
        {/* Left: Brand Logo */}
        <div className="justify-self-start">
          <Logo />
        </div>

        {/* Center: Clean Centered Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden justify-self-center md:block"
        >
          <ul className="flex items-center gap-1 lg:gap-1.5">
            {PRIMARY_NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex items-center rounded-full px-3.5 py-1.5 text-sm font-medium text-[#1c2024]/85 transition-all duration-200 hover:bg-[#EFF6FF] hover:text-[#03256C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03256C] lg:px-4 lg:text-[15px]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right: Primary CTA (Desktop) & Menu Toggle (Mobile) */}
        <div className="flex items-center justify-self-end">
          <a href="#contact" className="hidden md:inline-flex">
            <Button variant="primary" size="md">
              Connect Us
              {ARROW_RIGHT_ICON}
            </Button>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex size-10 cursor-pointer items-center justify-center rounded-md text-[#1c2024] transition-colors hover:bg-black/5 md:hidden"
          >
            {mobileMenuOpen ? CLOSE_ICON : MENU_ICON}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-slate-200/80 bg-white/95 px-6 py-4 backdrop-blur-md md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {PRIMARY_NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-md px-3 py-2.5 text-base font-medium text-[#1c2024] transition-colors hover:bg-pharma-ice hover:text-pharma-blue"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block"
              >
                <Button variant="primary" size="md" className="w-full">
                  Connect Us
                  {ARROW_RIGHT_ICON}
                </Button>
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  )
}
