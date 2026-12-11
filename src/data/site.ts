import type { NavItem, SocialLink } from '../types'

export const siteInfo = {
  name: 'Yutanik Games',
  tagline: 'Desarrollamos mundos de combate espacial.',
  location: 'Santa Cruz de la Sierra, Santa Cruz, Bolivia',
  email: 'contacto@yutanik-games.example',
  claimsEmail: 'reclamos@yutanik-games.example',
}

export const navItems: NavItem[] = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Noticias', href: '#noticias' },
  { label: 'Comunidad', href: '#comunidad' },
  { label: 'Soporte', href: '#soporte' },
  { label: 'Reclamos', href: '#reclamos' },
  { label: 'Contacto', href: '#contacto' },
]

export const socialLinks: SocialLink[] = [
  { name: 'YouTube', url: '#' },
  { name: 'Twitch', url: '#' },
  { name: 'X', url: '#' },
  { name: 'Discord', url: '#' },
]
