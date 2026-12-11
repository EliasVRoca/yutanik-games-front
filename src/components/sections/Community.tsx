import { games } from '../../data/games'
import { communities } from '../../data/community'
import Card from '../ui/Card'
import SectionHeading from '../ui/SectionHeading'
import RevealOnScroll from '../animation/RevealOnScroll'

export default function Community() {
  return (
    <section id="comunidad" className="scroll-mt-24">
      <SectionHeading
        eyebrow="Únete"
        title="Comunidades"
        description="Cada juego tiene su propio espacio para jugar, compartir y pedir ayuda."
      />
      <div className="grid gap-10">
        {games.map((game) => {
          const links = communities.filter((link) => link.gameId === game.id)
          if (links.length === 0) return null
          return (
            <div key={game.id}>
              <h3 className="mb-4 font-display text-xl font-bold text-white">{game.title}</h3>
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {links.map((link, index) => (
                  <RevealOnScroll key={`${link.url}-${link.name}`} delay={index * 120}>
                    <a href={link.url} target="_blank" rel="noreferrer" className="block h-full">
                      <Card className="h-full">
                        <p className="text-xs uppercase tracking-widest text-accent">{link.platform}</p>
                        <h4 className="mt-2 text-lg font-semibold text-white">{link.name}</h4>
                        <p className="mt-1 text-sm text-slate-400">{link.members}</p>
                      </Card>
                    </a>
                  </RevealOnScroll>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
