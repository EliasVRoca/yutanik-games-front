import Container from '../ui/Container'
import { navItems, siteInfo } from '../../data/site'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-surface py-10 text-sm text-slate-400">
      <Container className="flex flex-col gap-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <p className="font-display text-xl font-black uppercase text-white">{siteInfo.name}</p>
          <nav aria-label="Pie de página" className="flex flex-wrap gap-x-6 gap-y-2">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-accent">
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <p>
          © {new Date().getFullYear()} {siteInfo.name}. Todos los derechos reservados.
        </p>
      </Container>
    </footer>
  )
}
