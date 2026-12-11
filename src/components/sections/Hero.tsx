import FrameLoop from '../animation/FrameLoop'
import RevealOnScroll from '../animation/RevealOnScroll'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import Container from '../ui/Container'
import nebulaRojo from '../../assets/nebula-rojo.jpg'
import dosNebulosas from '../../assets/dos-nebulosas.jpg'
import nebulosaPacman from '../../assets/nebulosa-pacman.jpg'
import lanzamientoNocturno from '../../assets/lanzamiento-nocturno.jpg'
import { siteInfo } from '../../data/site'

const SPACE_FRAMES: string[] = [nebulaRojo, dosNebulosas, nebulosaPacman, lanzamientoNocturno]

export default function Hero() {
  return (
    <section id="inicio" className="relative flex min-h-svh items-center overflow-hidden bg-base">
      <div className="absolute inset-0">
        <FrameLoop frames={SPACE_FRAMES} />
      </div>
      <div className="absolute inset-0 bg-linear-to-t from-base via-base/60 to-base/20" />
      <div className="absolute inset-0 bg-linear-to-r from-base/80 via-base/40 to-transparent" />
      <Container className="relative z-10 pt-24">
        <div className="max-w-3xl">
          <RevealOnScroll>
            <Badge>Nuevo lanzamiento</Badge>
          </RevealOnScroll>
          <RevealOnScroll delay={150}>
            <h1 className="mt-6 font-display text-4xl font-black uppercase leading-tight text-white sm:text-5xl md:text-7xl">
              {siteInfo.name}
            </h1>
          </RevealOnScroll>
          <RevealOnScroll delay={300}>
            <p className="mt-6 max-w-xl text-lg text-slate-300">{siteInfo.tagline}</p>
          </RevealOnScroll>
          <RevealOnScroll delay={450}>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="#juegos-insignia">Ver juegos</Button>
              <Button href="#comunidad" variant="ghost">Explorar comunidad</Button>
            </div>
          </RevealOnScroll>
        </div>
      </Container>
    </section>
  )
}
