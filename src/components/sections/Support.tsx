import { supportChannels } from '../../data/support'
import Card from '../ui/Card'
import Button from '../ui/Button'
import SectionHeading from '../ui/SectionHeading'
import RevealOnScroll from '../animation/RevealOnScroll'

export default function Support() {
  return (
    <section id="soporte" className="scroll-mt-24">
      <SectionHeading eyebrow="Ayuda" title="Soporte" description="Estamos para ayudarte a jugar sin interrupciones." />
      <div className="grid gap-6 md:grid-cols-3">
        {supportChannels.map((channel, index) => (
          <RevealOnScroll key={channel.title} delay={index * 120}>
            <Card className="flex h-full flex-col gap-4">
              <h3 className="font-display text-lg font-bold text-white">{channel.title}</h3>
              <p className="flex-1 text-sm text-slate-400">{channel.description}</p>
              <Button href={channel.href} variant="ghost" className="self-start">
                {channel.action}
              </Button>
            </Card>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  )
}
