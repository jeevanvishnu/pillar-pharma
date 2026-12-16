import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'
type ButtonSize = 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  children: ReactNode
  ref?: Ref<HTMLButtonElement>
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#03256C] text-white shadow-xs hover:bg-[#053594] active:scale-[0.98]',
  secondary:
    'border border-slate-200/90 bg-white/90 text-[#1c2024] shadow-2xs backdrop-blur-xs hover:border-slate-300 hover:bg-white active:scale-[0.98]',
  ghost:
    'text-slate-700 hover:bg-black/5 hover:text-[#1c2024]',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: 'px-4 py-2 text-xs sm:text-sm',
  lg: 'px-5 py-3 text-xs sm:text-sm',
}

/**
 * Domain-agnostic button primitive styled with crisp architectural corners.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ref,
  ...props
}: ButtonProps) {
  return (
    <button
      ref={ref}
      type={props.type ?? 'button'}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-md font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03256C] disabled:pointer-events-none disabled:opacity-50 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  )
}
