import { games } from '../../data/games'
import Button from '../ui/Button'
import SectionHeading from '../ui/SectionHeading'
import RevealOnScroll from '../animation/RevealOnScroll'

export default function GamesShowcase() {
  return (
    <section id="juegos-insignia" className="scroll-mt-24">
      <SectionHeading title="Juegos insignia" />
      <div className="space-y-16 md:space-y-24">
        {games.map((game, index) => (
          <RevealOnScroll key={game.id}>
            <article className="group grid items-center gap-6 md:grid-cols-12 md:gap-10">
              <div className={`cut-corners aspect-video overflow-hidden bg-surface md:col-span-7 ${index % 2 ? 'md:order-last' : ''}`}>
                <img
                  src={game.image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="md:col-span-5">
                <p className="font-display text-sm font-bold text-accent">{game.genre}</p>
                <h3 className="mt-2 font-display text-3xl font-black uppercase leading-tight text-white lg:text-4xl">
                  {game.title}
                </h3>
                <p className="mt-4 text-lg text-slate-400">{game.description}</p>
                <ul className="mt-6 flex flex-wrap gap-3">
                  {game.stores.map((store) => (
                    <li key={store.name}>
                      <Button href={store.url} variant="ghost" className="px-4 py-2">
                        {store.name}
                      </Button>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  )
}
