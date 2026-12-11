import Container from '../ui/Container'
import { siteInfo } from '../../data/site'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 text-sm text-slate-500">
      <Container className="flex flex-col items-center justify-between gap-2 sm:flex-row">
        <p>© {new Date().getFullYear()} {siteInfo.name}. Todos los derechos reservados.</p>
        <p>{siteInfo.location}</p>
      </Container>
    </footer>
  )
}
