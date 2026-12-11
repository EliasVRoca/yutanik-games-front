import { useState } from 'react'
import Container from '../ui/Container'
import { navItems, siteInfo } from '../../data/site'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-base/70 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        <a href="#inicio" className="font-display text-lg font-bold tracking-wider text-white">
          YUTANIK<span className="text-accent">.</span>
        </a>

        <nav className="hidden gap-8 md:flex" aria-label="Principal">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-sm text-slate-300 transition hover:text-accent">
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-md border border-white/10 text-slate-200 md:hidden"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="text-xl">{open ? '✕' : '☰'}</span>
        </button>
      </Container>

      {open && (
        <nav className="border-t border-white/5 bg-base/95 md:hidden" aria-label={`Menú ${siteInfo.name}`}>
          <Container className="flex flex-col py-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3 text-slate-300 transition hover:text-accent"
              >
                {item.label}
              </a>
            ))}
          </Container>
        </nav>
      )}
    </header>
  )
}
