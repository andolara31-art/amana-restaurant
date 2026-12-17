import { motion } from 'framer-motion'
import { MagneticButton } from '../components/MagneticButton'
import { MixedHeadline } from '../components/MixedHeadline'
import { SectionLabel } from '../components/SectionLabel'
import { HeroVisual } from '../components/HeroVisual'

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-bone pt-28 md:pt-36">
      {/* Editorial frame label */}
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 pb-6 md:px-10">
        <SectionLabel n="(01)">Temporada 02 · lluvias</SectionLabel>
        <span className="caps hidden text-[11px] text-ink/70 md:inline">
          San José · 9°55′N 84°04′W · 24°C
        </span>
      </div>

      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-x-6 px-6 md:gap-x-8 md:px-10">
        {/* Left — headline + meta */}
        <div className="col-span-12 lg:col-span-7 lg:pr-8">
          <MixedHeadline
            className="text-balance"
            parts={[
              { t: 'Cocina ', f: 'sans' },
              { t: 'honesta,', f: 'serif', c: '#C85A3D' },
              { t: ' raíces ', f: 'sans' },
              { t: 'vivas.', f: 'serif' },
            ]}
          />

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 max-w-[34rem] text-[17px] leading-[1.55] text-ink/75"
          >
            Del fogón a la mesa larga. Un menú degustación de siete tiempos que cuenta la geografía
            de Costa Rica con la precisión de un atelier y la memoria de una abuela campesina.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.9 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton as="a" href="#reservar" size="lg" variant="dark">
              Reservar mesa
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </MagneticButton>
            <MagneticButton as="a" href="#menu" size="lg" variant="ghost">
              Ver el menú
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="mt-16 grid max-w-xl grid-cols-3 gap-6 border-t border-ink/15 pt-8"
          >
            <div>
              <div className="caps text-[10px] text-ink/70">Chef</div>
              <div className="mt-1 font-display text-[15px] font-semibold tracking-tight">Kenneth R. Montoya</div>
              <div className="text-[12px] text-ink/70">San Pellegrino YC · 2024 Finalist</div>
            </div>
            <div>
              <div className="caps text-[10px] text-ink/70">Formato</div>
              <div className="mt-1 font-display text-[15px] font-semibold tracking-tight">Degustación 7T</div>
              <div className="text-[12px] text-ink/70">Mar – Sáb · 19h / 21h</div>
            </div>
            <div>
              <div className="caps text-[10px] text-ink/70">Ubicación</div>
              <div className="mt-1 font-display text-[15px] font-semibold tracking-tight">Barrio Escalante</div>
              <div className="text-[12px] text-ink/70">Calle 33 · San José</div>
            </div>
          </motion.div>
        </div>

        {/* Right — 3D sculpture + floating pills */}
        <div className="relative col-span-12 mt-10 lg:col-span-5 lg:mt-0">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[520px] overflow-hidden rounded-[24px] bg-gradient-to-br from-[#161616] via-[#0f0f10] to-[#1b1411]">
            <HeroVisual />
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.25]"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.95' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.9 0 0 0 0 0.88 0 0 0 0 0.82 0 0 0 0.4 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
                mixBlendMode: 'screen',
              }}
            />
            <span className="caps absolute left-5 top-5 text-[10px] text-bone/70">№ 004 · Pejibaye cocido a rescoldo</span>
            <span className="font-serif italic absolute bottom-5 right-5 text-2xl text-bone/80">amana</span>
          </div>

          {/* Floating pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.8 }}
            className="absolute -left-2 top-8 hidden items-center gap-2 rounded-full border border-ink/12 bg-bone/70 px-4 py-2 backdrop-blur-xl md:flex"
          >
            <span className="h-2 w-2 rounded-full bg-terracotta animate-pulse" />
            <span className="caps text-[10px] text-ink/75">En servicio</span>
            <span className="text-[12px] font-medium text-ink/85">Mar – Sáb</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.15, duration: 0.8 }}
            className="absolute -right-4 bottom-16 hidden w-52 rounded-2xl border border-ink/10 bg-bone/80 p-4 backdrop-blur-xl md:block"
          >
            <div className="caps text-[10px] text-ink/70">Chef</div>
            <div className="mt-1 text-[13px] font-medium text-ink/90">Kenneth Ruiz Montoya</div>
            <div className="mt-3 flex items-center gap-2 text-[11px] text-ink/70">
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.4" /></svg>
              San Pellegrino YC ’24
            </div>
          </motion.div>

          <motion.a
            href="#filosofia"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.3, duration: 0.8 }}
            className="absolute -left-5 bottom-10 hidden h-24 w-24 items-center justify-center rounded-full bg-ink text-bone md:flex"
            aria-label="Ver filosofía"
          >
            <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full animate-[spin_14s_linear_infinite]">
              <defs>
                <path id="c" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
              </defs>
              <text fill="currentColor" fontSize="10" letterSpacing="2" fontFamily="Space Grotesk, monospace">
                <textPath href="#c">
                  KITCHEN · FARM · FIRE · STORY · KITCHEN · FARM · FIRE · STORY ·
                </textPath>
              </text>
            </svg>
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none"><path d="M8 3v10M4 9l4 4 4-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg>
          </motion.a>
        </div>
      </div>

      {/* Footer strip */}
      <div className="mx-auto mt-20 flex max-w-[1440px] items-center justify-between border-t border-ink/10 px-6 py-6 text-[11px] text-ink/70 md:px-10">
        <span className="caps">Scroll ↓ · press / to search</span>
        <span className="caps hidden md:inline">Est. 2023 · San José · CR</span>
      </div>
    </section>
  )
}
