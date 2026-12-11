import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
}

export default function Card({ children, className = '' }: CardProps) {
  return (
    <div
      className={`group rounded-xl border border-white/10 bg-surface/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_0_30px_rgb(34_211_238/0.15)] ${className}`}
    >
      {children}
    </div>
  )
}
