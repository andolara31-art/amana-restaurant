import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { MagneticButton } from '../components/MagneticButton'
import { SectionLabel } from '../components/SectionLabel'

export function ChefsTable() {
  const cardRef = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], ['8deg', '-8deg']), { stiffness: 150, damping: 14 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], ['-8deg', '8deg']), { stiffness: 150, damping: 14 })

  const onMove = (e: React.PointerEvent) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    mx.set((e.clientX - rect.left) / rect.width - 0.5)
    my.set((e.clientY - rect.top) / rect.height - 0.5)
  }
  const onLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <section className="relative bg-bone py-24 md:py-32 overflow-hidden">
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-x-6 px-6 md:gap-x-8 md:px-10 items-center">
        <div className="col-span-12 lg:col-span-5">
          <SectionLabel n="(05)">Experiencia</SectionLabel>
          <h2 className="mt-8 font-display text-[clamp(2.2rem,4.8vw,4.2rem)] font-bold leading-[0.95] tracking-tight">
            Chef's Table <span className="font-serif italic text-terracotta">para 8.</span>
          </h2>
          <p className="mt-6 max-w-md text-[16px] leading-[1.6] text-ink/75">
            Una mesa comunal frente a la cocina abierta, con el chef Kenneth narrando cada tiempo
            en vivo y variaciones que no están en el menú del comedor.
          </p>

          <ul className="mt-10 space-y-3 text-[14px] text-ink/80">
            <Bullet>9 tiempos — 2 extra sobre el menú regular</Bullet>
            <Bullet>Maridaje obligatorio — copas preparadas por Diana Rojas</Bullet>
            <Bullet>Duración: ~3 horas · 19:30 inicio único</Bullet>
            <Bullet>Disponibilidad: viernes y sábado únicamente</Bullet>
          </ul>

          <div className="mt-10">
            <MagneticButton as="a" href="#reservar" size="lg" variant="dark">
              Reservar Chef's Table
            </MagneticButton>
          </div>
        </div>

        <div className="relative col-span-12 mt-14 lg:col-span-6 lg:col-start-7 lg:mt-0" style={{ perspective: 1600 }}>
          <motion.div
            ref={cardRef}
            onPointerMove={onMove}
            onPointerLeave={onLeave}
            style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
            className="relative mx-auto aspect-[4/5] w-full max-w-[440px] rounded-[32px] border border-ink/10 bg-gradient-to-br from-[#141414] to-[#201a14] p-8 text-bone shadow-[0_40px_80px_-30px_rgba(0,0,0,0.5)]"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="caps text-[10px] text-bone/75">Evento</div>
                <div className="mt-1 font-serif italic text-[36px] leading-none">Chef's Table</div>
              </div>
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-bone/20">
                <span className="caps text-[10px] text-bone/70">08</span>
              </div>
            </div>

            <div className="mt-16 aspect-square w-full">
              <svg viewBox="0 0 400 400" className="h-full w-full">
                <defs>
                  <radialGradient id="plateGold" cx="50%" cy="40%" r="60%">
                    <stop offset="0%" stopColor="#f3d48b" />
                    <stop offset="80%" stopColor="#B8955E" />
                    <stop offset="100%" stopColor="#3a2d15" />
                  </radialGradient>
                </defs>
                {/* Table oval */}
                <ellipse cx="200" cy="220" rx="160" ry="44" fill="#2a211a" />
                <ellipse cx="200" cy="210" rx="160" ry="44" fill="url(#plateGold)" opacity="0.25" />
                {/* 8 plates around */}
                {Array.from({ length: 8 }).map((_, i) => {
                  const a = (i / 8) * Math.PI * 2 + Math.PI / 8
                  const cx = 200 + Math.cos(a) * 120
                  const cy = 210 + Math.sin(a) * 30
                  return (
                    <g key={i}>
                      <ellipse cx={cx} cy={cy} rx="28" ry="9" fill="#F7F5EF" opacity="0.85" />
                      <ellipse cx={cx} cy={cy - 1} rx="22" ry="6" fill="#C85A3D" opacity="0.7" />
                    </g>
                  )
                })}
                {/* candle */}
                <rect x="196" y="175" width="8" height="30" fill="#eadfc1" />
                <ellipse cx="200" cy="172" rx="4" ry="6" fill="#F2C36B" opacity="0.9" />
                <ellipse cx="200" cy="170" rx="2" ry="3" fill="#F7F5EF" />
              </svg>
            </div>

            <div className="mt-8 flex items-end justify-between border-t border-bone/15 pt-4">
              <div>
                <div className="caps text-[10px] text-bone/70">Precio</div>
                <div className="font-display text-[22px] font-bold tracking-tight">₡ 145.000</div>
              </div>
              <div className="text-right">
                <div className="caps text-[10px] text-bone/70">Por comensal</div>
                <div className="font-serif italic text-bone/85">incluye maridaje</div>
              </div>
            </div>
          </motion.div>

          <div className="pointer-events-none absolute -right-6 top-0 hidden h-32 w-32 rotate-12 rounded-full border border-ink/15 md:block" aria-hidden />
        </div>
      </div>
    </section>
  )
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-2 h-px w-4 shrink-0 bg-terracotta" />
      <span>{children}</span>
    </li>
  )
}
