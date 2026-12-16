import { Logo } from '../ui/Logo'

interface FooterColumn {
  readonly heading: string
  readonly links: readonly { readonly label: string; readonly href: string }[]
}

const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    heading: 'Contact Us',
    links: [
      { label: 'info@pillarpharma.com', href: 'mailto:info@pillarpharma.com' },
      { label: 'LinkedIn', href: '#contact' },
      { label: 'Partner Inquiry', href: '#contact' },
    ],
  },
  {
    heading: 'Solutions',
    links: [
      { label: 'About Us', href: '#about' },
      { label: 'Sterile Injectables', href: '#product' },
      { label: 'Quality & WHO-GMP', href: '#service' },
      { label: 'Global Presence', href: '#impact' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Terms of Service', href: '#about' },
      { label: 'Privacy Policy', href: '#about' },
      { label: 'Compliance & Licensing', href: '#about' },
    ],
  },
] as const

/**
 * Dark pharmaceutical footer paired below the overlapping CTA inquiry card.
 */
export function Footer() {
  return (
    <footer
      id="footer-subscribe"
      className="relative z-10 bg-[#0B1F3A] text-white"
    >
      <div className="mx-auto max-w-[1440px] px-5 pt-16 pb-10 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Logo + Brand Summary */}
          <div className="lg:col-span-5">
            <Logo variant="dark" />
            <p className="mt-5 max-w-xs text-xs leading-relaxed text-slate-400 sm:text-sm">
              Precision sterile formulations and WHO-GMP pharmaceutical
              manufacturing — engineered so clinical teams stay focused on
              patient care.
            </p>
          </div>

          {/* Right Directory Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.heading}>
                <h3 className="text-[11px] font-semibold tracking-[0.14em] text-slate-400 uppercase">
                  {column.heading}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-xs text-slate-200 transition-colors hover:text-[#60A5FA] sm:text-sm"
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
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} Pillar Pharma. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a href="#about" className="transition-colors hover:text-white">
              Privacy
            </a>
            <span aria-hidden="true" className="text-white/20">
              |
            </span>
            <a href="#about" className="transition-colors hover:text-white">
              Terms
            </a>
            <span aria-hidden="true" className="text-white/20">
              |
            </span>
            <a href="#about" className="transition-colors hover:text-white">
              Compliance
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
