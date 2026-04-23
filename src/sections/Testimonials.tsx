import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionLabel } from '../components/SectionLabel'
import { testimonials } from '../data/content'

export function Testimonials() {
  const [i, setI] = useState(0)
  const t = testimonials[i]

  return (
    <section className="relative overflow-hidden bg-jungledeep text-bone py-28 md:py-40">
      {/* Huge italic quote mark */}
      <div
        className="pointer-events-none absolute -left-6 -top-10 font-serif italic leading-none text-terracotta/70 select-none"
        aria-hidden
        style={{ fontSize: 'clamp(18rem, 40vw, 44rem)' }}
      >
        “
      </div>

      <div className="mx-auto max-w-[1440px] px-6 md:px-10 relative">
        <SectionLabel n="(09)" dark>
          Lo que escriben
        </SectionLabel>

        <div className="mt-10 grid grid-cols-12 gap-x-6 md:gap-x-8">
          <div className="col-span-12 lg:col-span-9">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={i}
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif italic text-[clamp(1.8rem,4.2vw,3.8rem)] leading-[1.1] tracking-tight"
              >
                “{t.quote}”
              </motion.blockquote>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.figcaption
                key={t.author}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.15 }}
                className="mt-10 flex items-center gap-4"
              >
                <span className="h-px w-12 bg-bone/40" />
                <span className="caps text-[11px] text-bone/70">
                  {t.author} · <span className="text-bone/70">{t.role}</span>
                </span>
              </motion.figcaption>
            </AnimatePresence>
          </div>

          <div className="col-span-12 mt-14 flex items-end justify-between lg:col-span-3 lg:mt-0 lg:flex-col lg:items-start lg:gap-8">
            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setI(idx)}
                  aria-label={`Testimonio ${idx + 1}`}
                  className="group grid h-11 place-items-center rounded-full px-2"
                  data-cursor="hover"
                >
                  <span
                    className={`block h-2 rounded-full transition-all ${
                      i === idx ? 'w-10 bg-terracotta' : 'w-2 bg-bone/25 group-hover:bg-bone/60'
                    }`}
                  />
                </button>
              ))}
            </div>
            <button
              onClick={() => setI((i + 1) % testimonials.length)}
              className="group inline-flex items-center gap-3 text-[13px] font-medium text-bone/85"
              data-cursor="hover"
            >
              Siguiente
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-bone/30 transition-colors group-hover:bg-bone group-hover:text-ink">
                →
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
