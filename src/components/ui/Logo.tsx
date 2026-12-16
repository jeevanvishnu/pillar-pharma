interface LogoProps {
  className?: string
  variant?: 'light' | 'dark'
}

const LOGO_MARK = (
  <svg
    width="32"
    height="32"
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className="shrink-0 text-pharma-blue"
  >
    <circle cx="18" cy="18" r="3.2" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="18" cy="7.5" r="2.6" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="18" cy="28.5" r="2.6" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="7.5" cy="18" r="2.6" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="28.5" cy="18" r="2.6" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="10.6" cy="10.6" r="2.3" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="25.4" cy="10.6" r="2.3" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="10.6" cy="25.4" r="2.3" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="25.4" cy="25.4" r="2.3" stroke="currentColor" strokeWidth="1.5" />
    <path
      d="M18 10.1v4.7M18 21.2v4.7M10.1 18h4.7M21.2 18h4.7M12.3 12.3l3.3 3.3M20.4 20.4l3.3 3.3M23.7 12.3l-3.3 3.3M15.6 20.4l-3.3 3.3"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
  </svg>
)

/**
 * Brand emblem and stacked two-line wordmark for Pillar Pharma.
 */
export function Logo({ className = '', variant = 'light' }: LogoProps) {
  const isDark = variant === 'dark'

  return (
    <a
      href="#home"
      aria-label="Pillar Pharma Home"
      className={`inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 ${isDark ? 'focus-visible:outline-white' : 'focus-visible:outline-[#1c2024]'} ${className}`.trim()}
    >
      <span className={isDark ? 'text-[#60A5FA]' : 'text-pharma-blue'}>
        {LOGO_MARK}
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-base font-semibold tracking-tight ${isDark ? 'text-white' : 'text-[#1c2024]'}`}
        >
          Pillar
        </span>
        <span
          className={`mt-0.5 text-[10px] font-medium tracking-wide ${isDark ? 'text-slate-400' : 'text-slate-500'}`}
        >
          Pharma
        </span>
      </span>
    </a>
  )
}
