import type { ReactNode } from 'react'
import { useReveal } from '../hooks/useScrollEffects'

export type RevealVariant = 'fade-up' | 'fade-left' | 'fade-right' | 'scale-in'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  variant?: RevealVariant
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  variant = 'fade-up',
}: RevealProps) {
  const { ref, isVisible } = useReveal<HTMLDivElement>()

  return (
    <div
      ref={ref}
      className={`reveal reveal--${variant}${isVisible ? ' is-visible' : ''} ${className}`.trim()}
      style={{ '--reveal-delay': `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </div>
  )
}
