import { siteInfo, socialLinks } from '../../data/site'
import Button from '../ui/Button'
import SectionHeading from '../ui/SectionHeading'

export default function Contact() {
  return (
    <section id="contacto" className="scroll-mt-24">
      <SectionHeading title="Contacto" />
      <a
        href={`mailto:${siteInfo.email}`}
        className="block font-display text-[clamp(1.1rem,4.2vw,3rem)] font-bold break-words text-white transition hover:text-accent"
      >
        {siteInfo.email}
      </a>
      <p className="mt-3 text-slate-400">{siteInfo.location}</p>
      <ul className="mt-8 flex flex-wrap gap-3" aria-label="Redes sociales">
        {socialLinks.map((social) => (
          <li key={social.name}>
            <Button href={social.url} variant="ghost" target="_blank" rel="noreferrer" className="px-4 py-2">
              {social.name}
            </Button>
          </li>
        ))}
      </ul>
    </section>
  )
}
