import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { MixedHeadline } from '../components/MixedHeadline'
import { SectionLabel } from '../components/SectionLabel'

export function Philosophy() {
  const root = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: root, offset: ['start end', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], [60, -80])
  const y2 = useTransform(scrollYProgress, [0, 1], [-30, 60])
  const y3 = useTransform(scrollYProgress, [0, 1], [40, -40])

  return (
    <section id="filosofia" ref={root} className="relative bg-bone py-28 md:py-40">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="grid grid-cols-12 gap-x-6 md:gap-x-8">
          {/* Left — editorial text 40% */}
          <div className="col-span-12 lg:col-span-5">
            <SectionLabel n="(02)">Filosofía</SectionLabel>

            <MixedHeadline as="h2"
              className="mt-8"
              size="xl"
              parts={[
                { t: 'Lo que ', f: 'sans' },
                { t: 'crece cerca', f: 'serif' },
                { t: ',', f: 'sans' },
                { t: ' sabe', f: 'sans' },
                { t: ' mejor.', f: 'serif', c: '#1F3A2E' },
              ]}
            />

            <div className="mt-10 max-w-md space-y-5 text-[16px] leading-[1.6] text-ink/75">
              <p>
                Amana nace de tres convicciones: que la cocina costarricense
                tiene una voz propia, que los ingredientes de nuestros valles ya
                son suficientes, y que la técnica está al servicio del
                ingrediente — nunca al revés.
              </p>
              <p>
                Cada mañana, el chef Kenneth recorre los mercados de
                Tibás y los puestos de Cartago. No compramos por lista. Cocinamos
                lo que la tierra decidió traer ese día.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-4 border-t border-ink/15 pt-8">
              {[
                { n: '41', l: 'productores locales' },
                { n: '0', l: 'importaciones europeas' },
                { n: '100%', l: 'ingredientes nacionales' },
              ].map((s) => (
                <div key={s.l}>
                  <div className="font-display text-[28px] font-bold leading-none tracking-tight">
                    {s.n}
                  </div>
                  <div className="mt-2 caps text-[10px] text-ink/70">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — parallax SVG art 60% */}
          <div className="relative col-span-12 mt-14 lg:col-span-7 lg:mt-0">
            <div className="relative mx-auto grid max-w-[620px] grid-cols-6 grid-rows-6 gap-4 h-[620px]">
              <motion.figure style={{ y: y1 }} className="relative col-span-4 row-span-3 overflow-hidden rounded-2xl bg-jungle">
                <ArtRoots />
                <figcaption className="absolute bottom-4 left-4 caps text-[10px] text-bone/80">01 · Raíces</figcaption>
              </motion.figure>

              <motion.figure style={{ y: y2 }} className="relative col-span-2 row-span-4 overflow-hidden rounded-2xl bg-terracotta">
                <ArtFire />
                <figcaption className="absolute bottom-4 left-4 caps text-[10px] text-bone/90">02 · Fuego</figcaption>
              </motion.figure>

              <motion.figure style={{ y: y3 }} className="relative col-span-4 row-span-3 overflow-hidden rounded-2xl bg-gold">
                <ArtHand />
                <figcaption className="absolute bottom-4 left-4 caps text-[10px] text-ink/80">03 · Mano</figcaption>
              </motion.figure>

              <figure className="relative col-span-2 row-span-2 overflow-hidden rounded-2xl bg-ink">
                <ArtStars />
                <figcaption className="absolute bottom-4 left-4 caps text-[10px] text-bone/80">04 · Memoria</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ArtRoots() {
  return (
    <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full">
      <rect width="400" height="300" fill="#1F3A2E" />
      {Array.from({ length: 14 }).map((_, i) => (
        <path
          key={i}
          d={`M${30 + i * 28} 300 C ${30 + i * 28} 220, ${20 + i * 28} 160, ${40 + i * 28} 80 S ${60 + i * 28} 30, ${50 + i * 28} 0`}
          stroke="#B8955E"
          strokeWidth={1 + (i % 3) * 0.5}
          fill="none"
          opacity={0.5 + (i % 3) * 0.15}
        />
      ))}
      <circle cx="120" cy="150" r="12" fill="#B8955E" opacity="0.5" />
      <circle cx="280" cy="180" r="18" fill="#F7F5EF" opacity="0.2" />
    </svg>
  )
}

function ArtFire() {
  return (
    <svg viewBox="0 0 200 400" className="absolute inset-0 h-full w-full">
      <defs>
        <radialGradient id="fireg" cx="50%" cy="85%" r="70%">
          <stop offset="0%" stopColor="#F2C36B" />
          <stop offset="40%" stopColor="#C85A3D" />
          <stop offset="100%" stopColor="#4a1c10" stopOpacity="0.3" />
        </radialGradient>
      </defs>
      <rect width="200" height="400" fill="#C85A3D" />
      <ellipse cx="100" cy="340" rx="90" ry="120" fill="url(#fireg)" />
      {Array.from({ length: 6 }).map((_, i) => (
        <path
          key={i}
          d={`M${60 + i * 14} 380 Q${80 + i * 14} ${280 + (i % 2) * 40} ${70 + i * 14} ${200 + (i % 3) * 30}`}
          stroke="#F7F5EF"
          strokeWidth="1"
          fill="none"
          opacity="0.35"
        />
      ))}
    </svg>
  )
}

function ArtHand() {
  return (
    <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full">
      <rect width="400" height="300" fill="#B8955E" />
      <path d="M40 270 C 80 180, 160 160, 220 140 C 280 120, 340 150, 350 200 L 350 300 L 40 300 Z" fill="#6B4F2A" opacity="0.75" />
      <circle cx="250" cy="130" r="14" fill="#F7F5EF" opacity="0.9" />
      <circle cx="220" cy="160" r="10" fill="#C85A3D" opacity="0.85" />
      <circle cx="180" cy="180" r="8" fill="#1F3A2E" opacity="0.7" />
      <circle cx="280" cy="160" r="6" fill="#F7F5EF" opacity="0.6" />
    </svg>
  )
}

function ArtStars() {
  return (
    <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
      <rect width="200" height="200" fill="#0A0A0A" />
      {Array.from({ length: 80 }).map((_, i) => {
        const cx = (i * 41) % 200
        const cy = (i * 67) % 200
        return <circle key={i} cx={cx} cy={cy} r={i % 7 === 0 ? 1.5 : 0.6} fill="#F7F5EF" opacity={0.3 + (i % 5) * 0.1} />
      })}
    </svg>
  )
}
