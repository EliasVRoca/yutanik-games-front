import { news } from '../../data/news'
import SectionHeading from '../ui/SectionHeading'

const dateFormatter = new Intl.DateTimeFormat('es-BO', { day: 'numeric', month: 'long', year: 'numeric' })

export default function News() {
  return (
    <section id="noticias" className="scroll-mt-24">
      <SectionHeading title="Noticias" />
      <ol className="divide-y divide-white/10">
        {news.map((item) => (
          <li key={item.id} className="grid gap-2 py-7 first:pt-0 md:grid-cols-12 md:gap-8">
            <div className="flex gap-4 text-sm md:col-span-3 md:flex-col md:gap-1">
              <time dateTime={item.date} className="text-slate-400">
                {dateFormatter.format(new Date(`${item.date}T00:00:00`))}
              </time>
              <span className="font-semibold text-accent">{item.tag}</span>
            </div>
            <div className="md:col-span-9">
              <h3 className="font-display text-xl font-bold leading-snug text-white sm:text-2xl">{item.title}</h3>
              <p className="mt-2 max-w-2xl text-slate-400">{item.summary}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
