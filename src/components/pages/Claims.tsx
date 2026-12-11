import { useState } from 'react'
import type { FormEvent } from 'react'
import { claimSteps, claimTips, claimTypes } from '../../data/claims'
import { siteInfo } from '../../data/site'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'

const fieldClass =
  'w-full rounded-md border border-white/10 bg-base px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30'

const labelClass = 'mb-2 block text-sm font-semibold text-slate-200'

export default function Claims() {
  const [preparedLink, setPreparedLink] = useState<string | null>(null)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const value = (key: string) => String(data.get(key) ?? '').trim()

    const subject = `Reclamo: ${value('subject')}`
    const body = [
      `Nombre: ${value('name')}`,
      `Correo: ${value('email')}`,
      `Teléfono: ${value('phone') || 'No indicado'}`,
      `Tipo de reclamo: ${value('type')}`,
      `Pedido o usuario: ${value('reference') || 'No indicado'}`,
      '',
      'Detalle del reclamo:',
      value('detail'),
    ].join('\n')

    const link = `mailto:${siteInfo.claimsEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setPreparedLink(link)
    form.reset()
    window.location.href = link
  }

  return (
    <div className="pt-28 pb-24">
      <Container>
        <a href="#inicio" className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-accent">
          ← Volver al inicio
        </a>

        <SectionHeading
          title="Reclamos"
          description="Cuéntanos qué ocurrió y revisaremos tu caso. Queremos resolverlo contigo."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            {preparedLink && (
              <div role="status" className="mb-6 rounded-md border border-accent/40 bg-accent/10 p-5 text-sm">
                <p className="font-semibold text-white">Reclamo listo para enviar</p>
                <p className="mt-1 text-slate-300">
                  Abrimos tu aplicación de correo con los datos completados. Si no se abrió,{' '}
                  <a href={preparedLink} className="font-semibold text-accent underline underline-offset-4">
                    abre el correo manualmente
                  </a>
                  .
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="cut-corners space-y-6 bg-surface p-6 sm:p-8">
              <p className="text-sm text-slate-400">
                Los campos marcados con <span className="text-accent">*</span> son obligatorios.
              </p>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="claim-name" className={labelClass}>
                    Nombre y apellido <span className="text-accent">*</span>
                  </label>
                  <input
                    id="claim-name"
                    name="name"
                    type="text"
                    required
                    maxLength={120}
                    autoComplete="name"
                    placeholder="Tu nombre completo"
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label htmlFor="claim-email" className={labelClass}>
                    Correo electrónico <span className="text-accent">*</span>
                  </label>
                  <input
                    id="claim-email"
                    name="email"
                    type="email"
                    required
                    maxLength={160}
                    autoComplete="email"
                    placeholder="tu@correo.com"
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label htmlFor="claim-phone" className={labelClass}>
                    Teléfono <span className="font-normal text-slate-500">(opcional)</span>
                  </label>
                  <input
                    id="claim-phone"
                    name="phone"
                    type="tel"
                    maxLength={40}
                    autoComplete="tel"
                    placeholder="+591 700 00000"
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label htmlFor="claim-type" className={labelClass}>
                    Tipo de reclamo <span className="text-accent">*</span>
                  </label>
                  <select id="claim-type" name="type" required defaultValue="" className={fieldClass}>
                    <option value="" disabled>
                      Selecciona una opción
                    </option>
                    {claimTypes.map((type) => (
                      <option key={type} value={type} className="bg-surface">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="claim-reference" className={labelClass}>
                  Número de pedido o usuario <span className="font-normal text-slate-500">(opcional)</span>
                </label>
                <input
                  id="claim-reference"
                  name="reference"
                  type="text"
                  maxLength={120}
                  placeholder="Ej.: pedido #12345 o nombre de usuario"
                  className={fieldClass}
                />
              </div>

              <div>
                <label htmlFor="claim-subject" className={labelClass}>
                  Asunto <span className="text-accent">*</span>
                </label>
                <input
                  id="claim-subject"
                  name="subject"
                  type="text"
                  required
                  maxLength={140}
                  placeholder="Resumen breve del problema"
                  className={fieldClass}
                />
              </div>

              <div>
                <label htmlFor="claim-detail" className={labelClass}>
                  Detalle del reclamo <span className="text-accent">*</span>
                </label>
                <textarea
                  id="claim-detail"
                  name="detail"
                  required
                  rows={6}
                  maxLength={1500}
                  placeholder="Describe qué ocurrió, cuándo y en qué juego o plataforma."
                  className={`${fieldClass} resize-y`}
                />
              </div>

              <label className="flex items-start gap-3 text-sm text-slate-300">
                <input
                  type="checkbox"
                  required
                  className="mt-0.5 h-4 w-4 shrink-0 accent-accent"
                />
                <span>
                  Declaro que la información proporcionada es veraz y acepto que sea tratada para atender este
                  reclamo. <span className="text-accent">*</span>
                </span>
              </label>

              <div className="flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-slate-500">
                  Al enviar, se abrirá tu aplicación de correo con los datos del reclamo.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-semibold tracking-wide text-base transition-all duration-300 hover:bg-accent-strong hover:shadow-[0_0_24px_rgb(34_211_238/0.45)]"
                >
                  Enviar reclamo
                </button>
              </div>
            </form>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="cut-corners bg-surface p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold uppercase text-white">Cómo funciona</h3>
              <ol className="mt-6 space-y-5">
                {claimSteps.map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-accent/40 font-display text-sm font-bold text-accent">
                      {index + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-white">{step.title}</p>
                      <p className="mt-1 text-sm text-slate-400">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-md border border-accent/20 bg-accent/5 p-6">
              <h3 className="font-display text-lg font-bold text-white">Antes de enviar</h3>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-400">
                {claimTips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </div>

            <p className="text-sm text-slate-400">
              ¿Prefieres escribirnos directamente?{' '}
              <a
                href={`mailto:${siteInfo.claimsEmail}`}
                className="font-semibold text-accent transition hover:underline"
              >
                {siteInfo.claimsEmail}
              </a>
            </p>
          </aside>
        </div>
      </Container>
    </div>
  )
}
