import type { AnchorHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'ghost'

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant
  children: ReactNode
}

const variants: Record<Variant, string> = {
  primary:
    'bg-accent text-base font-semibold hover:bg-accent-strong hover:shadow-[0_0_24px_rgb(34_211_238/0.45)]',
  ghost: 'border border-accent/40 text-accent hover:bg-accent/10',
}

export default function Button({ variant = 'primary', className = '', children, ...rest }: ButtonProps) {
  return (
    <a
      className={`inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-sm tracking-wide transition-all duration-300 ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </a>
  )
}
