import { supportChannels } from '../../data/support'
import Button from '../ui/Button'
import SectionHeading from '../ui/SectionHeading'

export default function Support() {
  return (
    <section id="soporte" className="scroll-mt-24">
      <SectionHeading title="Soporte" description="Estamos para ayudarte a jugar sin interrupciones." />
      <div className="cut-corners grid divide-y divide-white/10 bg-surface md:grid-cols-3 md:divide-x md:divide-y-0">
        {supportChannels.map((channel) => (
          <div key={channel.title} className="flex flex-col items-start gap-4 p-7 sm:p-9">
            <h3 className="font-display text-lg font-bold text-white">{channel.title}</h3>
            <p className="flex-1 text-slate-400">{channel.description}</p>
            <Button href={channel.href} variant="ghost">
              {channel.action}
            </Button>
          </div>
        ))}
      </div>
    </section>
  )
}
