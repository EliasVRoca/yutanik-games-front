import { games } from '../../data/games'
import Card from '../ui/Card'
import Badge from '../ui/Badge'
import SectionHeading from '../ui/SectionHeading'
import RevealOnScroll from '../animation/RevealOnScroll'

export default function GamesShowcase() {
  return (
    <section id="juegos-insignia" className="scroll-mt-24">
      <SectionHeading eyebrow="Nuestro catálogo" title="Juegos insignia" />
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {games.map((game, index) => (
          <RevealOnScroll key={game.id} delay={index * 120}>
            <Card className="flex h-full flex-col gap-4">
              <div className="aspect-video overflow-hidden rounded-lg">
                {game.image ? (
                  <img
                    src={game.image}
                    alt={game.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div aria-hidden="true" className="h-full w-full bg-linear-to-br from-accent/30 via-blue-900 to-black" />
                )}
              </div>
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-xl font-bold text-white">{game.title}</h3>
                <Badge>{game.genre}</Badge>
              </div>
              <p className="flex-1 text-sm text-slate-400">{game.description}</p>
              <ul className="flex flex-wrap gap-3">
                {game.stores.map((store) => (
                  <li key={store.name}>
                    <a href={store.url} className="text-xs text-accent hover:underline">
                      {store.name}
                    </a>
                  </li>
                ))}
              </ul>
            </Card>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  )
}
