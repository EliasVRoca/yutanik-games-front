import { useState } from 'react'
import Button from '../ui/Button'
import Container from '../ui/Container'
import { games } from '../../data/games'
import { siteInfo } from '../../data/site'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const [firstWord, ...otherWords] = siteInfo.name.split(' ')

export default function Hero() {
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)
  // El carrusel avanza solo hasta que la persona elige un juego.
  const [auto, setAuto] = useState(true)
  const game = games[active]

  const select = (index: number) => {
    setActive(index)
    setAuto(false)
  }

  return (
    <section id="inicio" className="group/hero relative flex min-h-svh flex-col overflow-hidden bg-base">
      <div aria-hidden="true" className="absolute inset-0">
        {games.map((item, index) => (
          <div
            key={item.id}
            className={`absolute inset-0 bg-cover bg-center transition-[opacity,scale] duration-[1400ms] ease-out ${
              index === active ? 'scale-100 opacity-100' : 'scale-110 opacity-0'
            }`}
            style={{ backgroundImage: `url("${item.image}")` }}
          />
        ))}
        <div className="absolute inset-0 bg-linear-to-r from-base via-base/55 to-transparent" />
        <div className="absolute inset-0 bg-linear-to-t from-base via-base/30 to-base/40" />
      </div>

      <Container className="relative flex flex-1 flex-col justify-end gap-10 pt-24 pb-6 sm:pb-10">
        <div className="flex flex-1 flex-col justify-center">
          <h1 className="hero-enter font-display font-black uppercase leading-[0.9] text-white">
            <span className="block text-[clamp(3.25rem,13vw,9.5rem)]">{firstWord}</span>{' '}
            <span className="hero-outline block text-[clamp(2.5rem,10vw,7rem)]">{otherWords.join(' ')}</span>
          </h1>
          <p className="hero-enter mt-6 max-w-md text-lg text-slate-200 [animation-delay:120ms] sm:text-xl">
            {siteInfo.tagline}
          </p>
          <div className="hero-enter mt-8 flex flex-wrap gap-3 [animation-delay:240ms]">
            <Button href="#juegos-insignia">Ver juegos</Button>
            <Button href="#comunidad" variant="ghost" className="bg-base/40 backdrop-blur-sm">
              Explorar comunidad
            </Button>
          </div>
        </div>

        <div className="hero-enter [animation-delay:360ms]">
          <div key={game.id} className="hero-enter mb-4 min-h-18 max-w-lg">
            <p className="font-display text-sm font-bold text-accent">{game.genre}</p>
            <p className="mt-1 text-sm text-slate-300 sm:text-[1rem]">{game.description}</p>
          </div>

          <div role="group" aria-label="Elegir juego destacado" className="grid grid-cols-3 gap-2 sm:gap-3">
            {games.map((item, index) => {
              const selected = index === active
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => select(index)}
                  className={`cut-corners group relative h-24 cursor-pointer overflow-hidden text-left outline-offset-2 transition focus-visible:outline-2 focus-visible:outline-white sm:h-28 ${
                    selected ? 'bg-accent' : 'bg-white/15 hover:bg-white/35'
                  }`}
                >
                  <span className="cut-corners absolute inset-px overflow-hidden bg-surface">
                    <img
                      src={item.image}
                      alt=""
                      className={`h-full w-full object-cover transition duration-500 ${
                        selected ? 'opacity-90' : 'opacity-40 grayscale group-hover:opacity-70 group-hover:grayscale-0'
                      }`}
                    />
                    <span className="absolute inset-0 bg-linear-to-t from-base to-transparent" />
                  </span>
                  <span className="absolute inset-x-2 bottom-3 font-display text-[11px] font-bold uppercase leading-tight text-white sm:inset-x-4 sm:text-[1rem]">
                    {item.title}
                  </span>
                  {selected && auto && !reduced && (
                    <span
                      aria-hidden="true"
                      className="hero-progress absolute inset-x-0 bottom-0 h-1 origin-left bg-accent group-hover/hero:[animation-play-state:paused] group-focus-within/hero:[animation-play-state:paused]"
                      onAnimationEnd={() => setActive((value) => (value + 1) % games.length)}
                    />
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}
