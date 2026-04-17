import type { ReactNode } from 'react'

interface HeroBackgroundProps {
  children: ReactNode
}

export function HeroBackground({ children }: HeroBackgroundProps) {
  return (
    <div
      className="absolute inset-0 z-0"
      style={{
        background: `linear-gradient(135deg, var(--gradient-start) 0%, var(--gradient-mid) 50%, var(--gradient-end) 100%)`,
      }}
    >
      {children}
    </div>
  )
}
