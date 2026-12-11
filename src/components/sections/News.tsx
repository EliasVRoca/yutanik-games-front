import { news } from '../../data/news'
import Card from '../ui/Card'
import Badge from '../ui/Badge'
import SectionHeading from '../ui/SectionHeading'
import RevealOnScroll from '../animation/RevealOnScroll'

const dateFormatter = new Intl.DateTimeFormat('es-BO', { day: 'numeric', month: 'long', year: 'numeric' })

export default function News() {
  return (
    <section id="noticias" className="scroll-mt-24">
      <SectionHeading eyebrow="Últimos lanzamientos" title="Noticias" />
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {news.map((item, index) => (
          <RevealOnScroll key={item.id} delay={index * 120}>
            <Card className="flex h-full flex-col gap-3">
              <div className="flex items-center justify-between gap-3">
                <Badge>{item.tag}</Badge>
                <time dateTime={item.date} className="text-xs text-slate-500">
                  {dateFormatter.format(new Date(`${item.date}T00:00:00`))}
                </time>
              </div>
              <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
              <p className="text-sm text-slate-400">{item.summary}</p>
            </Card>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  )
}
