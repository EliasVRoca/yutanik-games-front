import { games } from '../../data/games'
import { communities } from '../../data/community'
import SectionHeading from '../ui/SectionHeading'

export default function Community() {
  return (
    <section id="comunidad" className="scroll-mt-24">
      <SectionHeading
        title="Comunidades"
        description="Cada juego tiene su propio espacio para jugar, compartir y pedir ayuda."
      />
      <ul className="grid gap-4 md:grid-cols-3">
        {communities.map((link) => {
          const game = games.find((item) => item.id === link.gameId)
          return (
            <li key={`${link.gameId}-${link.name}`}>
              <a
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="group block bg-white/15 p-px outline-offset-2 transition hover:bg-accent focus-visible:outline-2 focus-visible:outline-white cut-corners"
              >
                <span className="cut-corners relative flex min-h-72 flex-col justify-end overflow-hidden bg-surface p-6">
                  {game && (
                    <img
                      src={game.image}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover opacity-45 transition duration-500 group-hover:opacity-70"
                    />
                  )}
                  <span className="absolute inset-0 bg-linear-to-t from-surface via-surface/60 to-transparent" />
                  <span className="relative">
                    <span className="block font-display text-2xl font-black uppercase leading-tight text-white">
                      {game?.title}
                    </span>
                    <span className="mt-3 block font-semibold text-accent">{link.name}</span>
                    <span className="block text-sm text-slate-300">{link.members}</span>
                  </span>
                </span>
              </a>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
