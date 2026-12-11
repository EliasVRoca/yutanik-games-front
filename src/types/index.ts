export interface Store {
  name: string
  url: string
}

export interface Game {
  id: string
  title: string
  genre: string
  description: string
  image: string
  stores: Store[]
  community: string
}

export interface NewsItem {
  id: string
  title: string
  date: string
  tag: 'Lanzamiento' | 'Actualización' | 'Anuncio'
  summary: string
}

export interface CommunityLink {
  gameId: string
  name: string
  platform: string
  url: string
  members: string
}

export interface SupportChannel {
  title: string
  description: string
  action: string
  href: string
}

export interface ClaimStep {
  title: string
  description: string
}

export interface SocialLink {
  name: string
  url: string
}

export interface NavItem {
  label: string
  href: string
}
