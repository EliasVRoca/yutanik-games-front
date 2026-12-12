import type { Game } from '../types'
import nebulosaPacman from '../assets/nebulosa-pacman.jpg'
import coheteNocturno from '../assets/cohete-nocturno.jpg'
import astronautaEva from '../assets/astronauta-eva.jpg'

// Datos de ejemplo: reemplazar cuando exista un backend.
export const games: Game[] = [
  {
    id: 'nova-strike',
    title: 'Nova Strike',
    genre: 'Lucha espacial',
    description: 'Combates aéreos a alta velocidad entre naves de élite en órbita terrestre.',
    image: coheteNocturno,
    stores: [
      { name: 'Steam', url: '#' },
      { name: 'PlayStation Store', url: '#' },
    ],
    community: 'Discord de Nova Strike',
  },
  {
    id: 'vortex-arena',
    title: 'Vortex Arena',
    genre: 'Acción multijugador',
    description: 'Arenas gravitacionales donde cada partida cambia la forma del campo de batalla.',
    image: nebulosaPacman,
    stores: [
      { name: 'Steam', url: '#' },
      { name: 'Xbox Store', url: '#' },
    ],
    community: 'Foro de Vortex Arena',
  },
  {
    id: 'starfall-legacy',
    title: 'Starfall Legacy',
    genre: 'Aventura de ciencia ficción',
    description: 'Una campaña épica por un sistema solar en guerra, con decisiones que importan.',
    image: astronautaEva,
    stores: [{ name: 'Steam', url: '#reclamos' }],
    community: 'Comunidad Starfall en Reddit',
  },
]
