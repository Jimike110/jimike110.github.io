import type { CSSProperties, ReactNode } from 'react'

interface RevealProps {
  children: ReactNode
  delay?: number
  className?: string
}

export function Reveal({ children, delay = 0, className }: RevealProps) {
  return (
    <div
      // data-reveal
      className={className}
      style={{ '--delay': `${delay}s` } as CSSProperties}
    >
      {children}
    </div>
  )
}
