import type { SupportChannel } from '../types'

export const supportChannels: SupportChannel[] = [
  {
    title: 'Correo de soporte',
    description: 'Escríbenos con tu usuario y el problema. Respondemos en menos de 48 horas.',
    action: 'Enviar correo',
    href: 'mailto:soporte@yutanik-games.example',
  },
  {
    title: 'Preguntas frecuentes',
    description: 'Soluciones rápidas para instalación, cuentas, pagos y rendimiento.',
    action: 'Ver preguntas',
    href: '#',
  },
  {
    title: 'Comunidad de ayuda',
    description: 'Consulta con otros jugadores y con el equipo en nuestro Discord.',
    action: 'Unirme al Discord',
    href: '#',
  },
]
