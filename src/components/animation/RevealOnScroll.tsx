import type { ReactNode } from 'react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface RevealOnScrollProps {
  children: ReactNode
  delay?: number
  className?: string
}

export default function RevealOnScroll({ children, delay = 0, className = '' }: RevealOnScrollProps) {
  const { ref, inView } = useInView<HTMLDivElement>()
  const reduced = useReducedMotion()
  const visible = inView || reduced

  return (
    <div
      ref={ref}
      className={className}
      style={{
        animation: visible ? `fade-in-up 0.7s ease-out ${delay}ms both` : undefined,
        opacity: visible ? undefined : 0,
      }}
    >
      {children}
    </div>
  )
}
