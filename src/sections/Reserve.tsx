import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionLabel } from '../components/SectionLabel'
import { MixedHeadline } from '../components/MixedHeadline'
import { faqs } from '../data/content'

type State = 'idle' | 'submitting' | 'success' | 'error'

export function Reserve() {
  const [state, setState] = useState<State>('idle')
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [message, setMessage] = useState<string>('')

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setState('submitting')
    setMessage('')
    const form = e.currentTarget
    const data = new FormData(form)

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data,
      })
      const json = (await res.json()) as { success?: boolean; message?: string }
      if (json.success) {
        setState('success')
        form.reset()
      } else {
        setState('error')
        setMessage(json.message ?? 'No se pudo enviar. Intenta de nuevo.')
      }
    } catch {
      setState('error')
      setMessage('Fallo de red. Intenta en unos minutos.')
    }
  }

  return (
    <section id="reservar" className="relative bg-bone py-28 md:py-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="mb-14 grid grid-cols-12 gap-x-6 md:gap-x-8">
          <div className="col-span-12 lg:col-span-6">
            <SectionLabel n="(10)">Reservar</SectionLabel>
            <MixedHeadline as="h2"
              className="mt-6"
              size="xl"
              parts={[
                { t: 'Una mesa ', f: 'sans' },
                { t: 'es', f: 'sans' },
                { t: ' tuya.', f: 'serif', c: '#C85A3D' },
              ]}
            />
            <p className="mt-8 max-w-md text-[15px] leading-[1.6] text-ink/70">
              Dos horarios por noche. 28 mesas por servicio. Responderemos la solicitud en menos
              de 12 horas con confirmación y detalles.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <ul className="space-y-2 text-[14px] text-ink/80">
              {faqs.map((f, idx) => (
                <li key={f.q} className="border-t border-ink/15">
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="flex w-full items-center justify-between py-4 text-left"
                    data-cursor="hover"
                  >
                    <span className="font-medium">{f.q}</span>
                    <span className={`h-6 w-6 shrink-0 transition-transform ${openFaq === idx ? 'rotate-45' : ''}`}>
                      <svg viewBox="0 0 24 24" fill="none"><path d="M12 4v16M4 12h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {openFaq === idx && (
                      <motion.p
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden pb-5 text-[13px] text-ink/65"
                      >
                        {f.a}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </li>
              ))}
              <li className="border-t border-ink/15" />
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-x-6 gap-y-8 rounded-3xl border border-ink/10 bg-bonewarm p-6 md:gap-x-10 md:p-12">
          <form onSubmit={onSubmit} className="col-span-12 grid grid-cols-2 gap-4 md:gap-6 lg:col-span-7">
            <input type="hidden" name="access_key" value="57188588-f5f6-4bac-9a8e-075d9af37752" />
            <input type="hidden" name="subject" value="Nueva reserva · amana.cr" />
            <input type="hidden" name="from_name" value="amana · reservas" />
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} />

            <Field label="Nombre" required>
              <input name="name" autoComplete="given-name" required className={inputCls} placeholder="Jane Doe" />
            </Field>
            <Field label="Apellido" required>
              <input name="lastname" autoComplete="family-name" required className={inputCls} placeholder="Herrera" />
            </Field>
            <Field label="Correo" required>
              <input type="email" name="email" autoComplete="email" required className={inputCls} placeholder="jane@doe.com" />
            </Field>
            <Field label="Teléfono" required>
              <input name="phone" autoComplete="tel" required className={inputCls} placeholder="+506 8888 0000" inputMode="tel" />
            </Field>
            <Field label="Fecha" required>
              <input type="date" name="date" required className={inputCls} />
            </Field>
            <Field label="Hora" required>
              <select name="time" required className={inputCls} defaultValue="">
                <option value="" disabled>Selecciona</option>
                <option>19:00</option>
                <option>21:00</option>
                <option>19:30 · Chef's Table</option>
              </select>
            </Field>
            <Field label="Comensales" required>
              <select name="guests" required className={inputCls} defaultValue="">
                <option value="" disabled>Selecciona</option>
                {Array.from({ length: 8 }).map((_, i) => (
                  <option key={i}>{i + 1}</option>
                ))}
                <option>9+</option>
              </select>
            </Field>
            <Field label="Experiencia" required>
              <select name="experience" required className={inputCls} defaultValue="">
                <option value="" disabled>Selecciona</option>
                <option>Menú degustación · 7 tiempos</option>
                <option>Chef's Table · 9 tiempos</option>
                <option>À la carte (si disponible)</option>
              </select>
            </Field>

            <Field className="col-span-2" label="Notas · alergias, aniversarios, restricciones">
              <textarea name="notes" rows={4} className={inputCls} placeholder="Cuéntanos lo que debamos saber." />
            </Field>

            <div className="col-span-2 flex flex-wrap items-center gap-4 pt-2">
              <button
                type="submit"
                disabled={state === 'submitting'}
                data-cursor="hover"
                className="group inline-flex h-14 items-center justify-center gap-3 rounded-full bg-ink px-8 text-[14px] font-medium text-bone transition-all hover:bg-jungledeep disabled:opacity-60"
              >
                {state === 'submitting' ? 'Enviando…' : 'Solicitar reserva'}
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <span className="text-[12px] text-ink/70">
                Te confirmamos por correo en {'<'} 12 h.
              </span>
            </div>

            <AnimatePresence>
              {state === 'success' && (
                <motion.p role="status"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="col-span-2 rounded-2xl bg-jungle px-5 py-4 text-[14px] text-bone"
                >
                  Solicitud recibida. Revisa tu correo en los próximos minutos.
                </motion.p>
              )}
              {state === 'error' && (
                <motion.p role="alert"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="col-span-2 rounded-2xl bg-terracotta/15 border border-terracotta/40 px-5 py-4 text-[14px] text-terracotta2"
                >
                  {message || 'No se pudo enviar.'} Escríbenos a <a className="underline" href="mailto:hola@amana.cr">hola@amana.cr</a>.
                </motion.p>
              )}
            </AnimatePresence>
          </form>

          <aside className="col-span-12 rounded-2xl bg-ink p-8 text-bone lg:col-span-5">
            <div className="caps text-[10px] text-bone/70">Horario</div>
            <ul className="mt-4 space-y-2 text-[14px]">
              <li className="flex items-center justify-between border-b border-bone/10 pb-2">
                <span>Martes – Jueves</span>
                <span className="font-mono text-bone/80">19:00 · 21:00</span>
              </li>
              <li className="flex items-center justify-between border-b border-bone/10 pb-2">
                <span>Viernes – Sábado</span>
                <span className="font-mono text-bone/80">19:00 · 21:00</span>
              </li>
              <li className="flex items-center justify-between border-b border-bone/10 pb-2">
                <span>Chef's Table</span>
                <span className="font-mono text-bone/80">Vie – Sáb · 19:30</span>
              </li>
              <li className="flex items-center justify-between pb-2">
                <span>Domingo – Lunes</span>
                <span className="font-serif italic text-bone/50">Cerrado</span>
              </li>
            </ul>

            <div className="mt-10 caps text-[10px] text-bone/70">Contacto directo</div>
            <ul className="mt-4 space-y-3 text-[14px]">
              <li><a href="tel:+50622210000" className="hover:underline">+506 2221 0000</a></li>
              <li><a href="mailto:hola@amana.cr" className="hover:underline">hola@amana.cr</a></li>
              <li><a href="https://wa.me/50688880000" target="_blank" rel="noreferrer" className="hover:underline">WhatsApp · +506 8888 0000</a></li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}

const inputCls =
  'h-12 w-full rounded-full border border-ink/15 bg-bone px-5 text-[14px] text-ink placeholder:text-ink/40 focus:border-ink focus:outline-none transition-colors'

function Field({
  label,
  required,
  className = '',
  children,
}: {
  label: string
  required?: boolean
  className?: string
  children: React.ReactNode
}) {
  // For textarea, override rounded-full → rounded-2xl via CSS
  return (
    <label className={`block ${className}`}>
      <span className="caps mb-2 block text-[10px] text-ink/70">
        {label} {required && <span className="text-terracotta">*</span>}
      </span>
      <div className="[&>textarea]:h-auto [&>textarea]:min-h-[120px] [&>textarea]:rounded-2xl [&>textarea]:py-4">
        {children}
      </div>
    </label>
  )
}
