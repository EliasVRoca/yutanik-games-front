import { siteInfo, socialLinks } from '../../data/site'
import Card from '../ui/Card'
import Button from '../ui/Button'
import SectionHeading from '../ui/SectionHeading'
import RevealOnScroll from '../animation/RevealOnScroll'

export default function Contact() {
  return (
    <section id="contacto" className="scroll-mt-24">
      <SectionHeading eyebrow="Hablemos" title="Contacto" />
      <RevealOnScroll>
        <Card className="grid gap-10 md:grid-cols-2">
          <div className="space-y-6">
            <div>
              <p className="text-xs uppercase tracking-widest text-slate-500">Correo corporativo</p>
              <a href={`mailto:${siteInfo.email}`} className="mt-1 block text-lg text-white hover:text-accent">
                {siteInfo.email}
              </a>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-slate-500">Ubicación</p>
              <p className="mt-1 text-lg text-white">{siteInfo.location}</p>
            </div>
          </div>
          <div>
            <p className="mb-4 text-xs uppercase tracking-widest text-slate-500">Redes sociales</p>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <Button key={social.name} href={social.url} variant="ghost" target="_blank" rel="noreferrer" className="px-4 py-2">
                  {social.name}
                </Button>
              ))}
            </div>
          </div>
        </Card>
      </RevealOnScroll>
    </section>
  )
}
