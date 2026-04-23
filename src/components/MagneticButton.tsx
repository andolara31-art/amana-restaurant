import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { useMagnetic } from '../hooks/useMagnetic'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
  variant?: 'dark' | 'light' | 'ghost' | 'gold'
  size?: 'sm' | 'md' | 'lg'
  strength?: number
  as?: 'button' | 'a'
  href?: string
}

const variants: Record<NonNullable<Props['variant']>, string> = {
  dark: 'bg-ink text-bone hover:bg-jungledeep',
  light: 'bg-bone text-ink hover:bg-bonewarm',
  ghost: 'bg-transparent text-ink border border-ink/25 hover:border-ink',
  gold: 'bg-gold text-ink hover:bg-[#a17f4c]',
}

const sizes: Record<NonNullable<Props['size']>, string> = {
  sm: 'h-10 px-5 text-[13px]',
  md: 'h-12 px-6 text-[14px]',
  lg: 'h-14 px-8 text-[15px]',
}

export const MagneticButton = forwardRef<HTMLButtonElement, Props>(function MagneticButton(
  { children, className = '', variant = 'dark', size = 'md', strength = 0.3, as = 'button', href, ...rest },
  _ref
) {
  const innerRef = useMagnetic<HTMLButtonElement>(strength)
  const cls = `relative inline-flex items-center justify-center rounded-full font-medium tracking-tight transition-[background,color,border-color] duration-300 will-change-transform ${variants[variant]} ${sizes[size]} ${className}`

  if (as === 'a') {
    // Use an <a> but keep magnetic feel via ref cast.
    return (
      <a href={href} ref={innerRef as unknown as React.Ref<HTMLAnchorElement>} className={cls} data-cursor="hover">
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </a>
    )
  }

  return (
    <button ref={innerRef} className={cls} data-cursor="hover" {...rest}>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  )
})
