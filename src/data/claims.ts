import type { ClaimStep } from '../types'

export const claimTypes = [
  'Problema con una compra',
  'Cuenta o acceso',
  'Error técnico en un juego',
  'Conducta en la comunidad',
  'Consulta o sugerencia',
  'Otro',
] as const

export const claimSteps: ClaimStep[] = [
  {
    title: 'Completa el formulario',
    description: 'Cuéntanos qué ocurrió con el mayor detalle posible: juego, plataforma y fecha del problema.',
  },
  {
    title: 'Envía el correo',
    description: 'Se abrirá tu aplicación de correo con los datos. Revisa el mensaje y envíalo para registrar el reclamo.',
  },
  {
    title: 'Respuesta',
    description: 'Revisaremos el caso y te responderemos en un plazo máximo de 5 días hábiles.',
  },
]

export const claimTips = [
  'Adjunta capturas de pantalla o el comprobante de compra en tu correo.',
  'Indica el correo o usuario asociado a tu cuenta cuando corresponda.',
  'No compartas contraseñas ni datos de pago en el detalle del reclamo.',
]
