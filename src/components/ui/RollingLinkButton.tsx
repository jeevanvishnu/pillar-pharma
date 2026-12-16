import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

type RollingLinkSize = 'md' | 'lg'

interface RollingLinkButtonProps {
  href: string
  label: string
  icon?: ReactNode
  size?: RollingLinkSize
  className?: string
}

const SIZE_CLASSES: Record<RollingLinkSize, string> = {
  md: 'px-4 py-2 text-xs sm:text-sm',
  lg: 'px-5 py-3 text-xs sm:text-sm',
}

/**
 * Secondary link button with a vertical rolling text-and-icon hover motion.
 */
export function RollingLinkButton({
  href,
  label,
  icon,
  size = 'md',
  className = '',
}: RollingLinkButtonProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.a
      href={href}
      initial="rest"
      whileHover={prefersReducedMotion ? undefined : 'hovered'}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
      className={`inline-flex items-center justify-center overflow-hidden rounded-md border border-slate-300 bg-white/95 font-medium text-[#1c2024] shadow-2xs backdrop-blur-xs transition-colors duration-200 hover:border-[#03256C] hover:bg-[#F4F9FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03256C] ${SIZE_CLASSES[size]} ${className}`.trim()}
    >
      <span className="relative inline-flex h-5 items-center overflow-hidden">
        <motion.span
          variants={{
            rest: { y: '0%' },
            hovered: { y: '-110%' },
          }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2"
        >
          {label}
          {icon}
        </motion.span>
        <motion.span
          aria-hidden="true"
          variants={{
            rest: { y: '110%' },
            hovered: { y: '0%' },
          }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 inline-flex items-center gap-2 text-[#03256C]"
        >
          {label}
          {icon}
        </motion.span>
      </span>
    </motion.a>
  )
}
