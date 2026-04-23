import { SectionLabel } from '../components/SectionLabel'
import { motion } from 'framer-motion'

export function Location() {
  return (
    <section id="ubicacion" className="relative bg-ink text-bone py-28 md:py-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10 md:gap-x-8">
          <div className="col-span-12 lg:col-span-5">
            <SectionLabel n="(11)" dark>
              Dónde encontrarnos
            </SectionLabel>
            <h2 className="mt-6 font-display text-[clamp(2.2rem,4.2vw,4rem)] font-bold leading-[0.95] tracking-tight">
              Calle 33, <span className="font-serif italic text-terracotta">Escalante.</span>
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-[1.6] text-bone/70">
              En el corazón gastronómico de San José. A tres cuadras del Parque Francia, dos del
              Distrito San José. Plaza de parqueo de valet incluido con la reserva del Chef's Table.
            </p>

            <ul className="mt-8 space-y-3 text-[14px]">
              <li className="flex items-start gap-3">
                <span className="caps mt-1 w-16 text-[10px] text-bone/70">Dir.</span>
                <span>Calle 33, 150m Norte de Ciclo Sin Gluten, Barrio Escalante, San José 10101</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="caps mt-1 w-16 text-[10px] text-bone/70">Coord.</span>
                <span className="font-mono text-bone/80">9.93527°N · -84.06778°W</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="caps mt-1 w-16 text-[10px] text-bone/70">Parqueo</span>
                <span>Valet · incluido con Chef's Table · ₡ 4.000 resto</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="caps mt-1 w-16 text-[10px] text-bone/70">Uber</span>
                <span>Plaza Rohrmoser ↔ Barrio Escalante ≈ ₡ 2.500</span>
              </li>
            </ul>

            <div className="mt-10 flex gap-3">
              <a
                href="https://maps.google.com/?q=Barrio+Escalante+San+Jose+Costa+Rica"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-bone px-6 text-[13px] font-medium text-ink transition hover:bg-bonewarm"
                data-cursor="hover"
              >
                Cómo llegar
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
              </a>
              <a
                href="https://wa.me/50688880000"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-bone/25 px-6 text-[13px] font-medium text-bone hover:border-bone"
                data-cursor="hover"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-bone/10 bg-[#111112]">
              {/* Stylized dark "map" */}
              <MapArt />
              {/* Pin */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4, type: 'spring' }}
                className="absolute left-[46%] top-[48%] -translate-x-1/2 -translate-y-full"
              >
                <div className="relative flex flex-col items-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-terracotta text-bone text-[12px] font-medium shadow-[0_10px_30px_-8px_rgba(200,90,61,0.9)]">
                    A
                  </div>
                  <div className="h-8 w-px bg-terracotta" />
                  <span className="absolute inset-0 m-auto h-4 w-4 rounded-full bg-terracotta animate-pulse-ring" aria-hidden />
                </div>
              </motion.div>

              <div className="absolute bottom-4 left-4 rounded-xl bg-bone/10 px-4 py-2 backdrop-blur">
                <div className="caps text-[10px] text-bone/70">Amana</div>
                <div className="text-[13px] font-medium">Calle 33 · Barrio Escalante</div>
              </div>
            </div>

            {/* 3 neighborhood tiles */}
            <div className="mt-4 grid grid-cols-3 gap-3">
              <NeighborTile
                accent="#1F3A2E"
                label="01 · Parque Francia"
                svg={<NeighborArt1 />}
              />
              <NeighborTile
                accent="#C85A3D"
                label="02 · Calle 33"
                svg={<NeighborArt2 />}
              />
              <NeighborTile
                accent="#B8955E"
                label="03 · Distrito San José"
                svg={<NeighborArt3 />}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function NeighborTile({ accent, label, svg }: { accent: string; label: string; svg: React.ReactNode }) {
  return (
    <div className="relative aspect-square overflow-hidden rounded-xl border border-bone/10">
      {svg}
      <div className="absolute inset-0 mix-blend-multiply opacity-45" style={{ background: accent }} />
      <div className="absolute bottom-3 left-3 caps text-[10px] text-bone/85">{label}</div>
    </div>
  )
}

function MapArt() {
  return (
    <svg viewBox="0 0 800 600" className="absolute inset-0 h-full w-full">
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0 L0 0 0 40" fill="none" stroke="rgba(247,245,239,0.04)" strokeWidth="0.6" />
        </pattern>
        <radialGradient id="glow" cx="46%" cy="46%" r="40%">
          <stop offset="0%" stopColor="rgba(200,90,61,0.22)" />
          <stop offset="100%" stopColor="rgba(200,90,61,0)" />
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill="#0c0d0e" />
      <rect width="800" height="600" fill="url(#grid)" />
      <rect width="800" height="600" fill="url(#glow)" />
      {/* Streets */}
      <path d="M40 280 L760 300" stroke="rgba(247,245,239,0.22)" strokeWidth="1.2" />
      <path d="M120 40 L140 560" stroke="rgba(247,245,239,0.16)" strokeWidth="1" />
      <path d="M300 60 L320 560" stroke="rgba(247,245,239,0.25)" strokeWidth="1.4" />
      <path d="M540 40 L560 560" stroke="rgba(247,245,239,0.18)" strokeWidth="1" />
      <path d="M40 160 L760 180" stroke="rgba(247,245,239,0.12)" strokeWidth="0.9" />
      <path d="M40 420 L760 440" stroke="rgba(247,245,239,0.18)" strokeWidth="1.1" />
      <path d="M40 520 L760 540" stroke="rgba(247,245,239,0.08)" strokeWidth="0.8" />
      {/* Park */}
      <rect x="330" y="220" width="100" height="80" fill="rgba(31,58,46,0.6)" rx="4" />
      <text x="336" y="266" fill="rgba(247,245,239,0.5)" fontSize="10" fontFamily="Space Grotesk, monospace" letterSpacing="1">P. FRANCIA</text>
      {/* labels */}
      <text x="600" y="420" fill="rgba(247,245,239,0.35)" fontSize="9" fontFamily="Space Grotesk, monospace" letterSpacing="1.5">DISTRITO SJ</text>
      <text x="60" y="200" fill="rgba(247,245,239,0.3)" fontSize="9" fontFamily="Space Grotesk, monospace" letterSpacing="1.5">ESCALANTE</text>
    </svg>
  )
}

function NeighborArt1() {
  return (
    <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
      <rect width="200" height="200" fill="#0f1a14" />
      <circle cx="100" cy="110" r="60" fill="#1F3A2E" />
      <path d="M100 60 L100 160" stroke="#B8955E" strokeWidth="2" />
      <path d="M60 110 Q100 80 140 110 Q100 140 60 110 Z" fill="#B8955E" opacity="0.25" />
    </svg>
  )
}
function NeighborArt2() {
  return (
    <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
      <rect width="200" height="200" fill="#150a07" />
      <path d="M40 160 L80 40 L120 80 L160 40 L180 160" stroke="#F7F5EF" strokeWidth="1.2" fill="none" opacity="0.4" />
      <rect x="60" y="90" width="80" height="60" fill="#C85A3D" opacity="0.8" />
      <rect x="80" y="105" width="10" height="45" fill="#F7F5EF" opacity="0.4" />
      <rect x="100" y="105" width="10" height="45" fill="#F7F5EF" opacity="0.4" />
      <rect x="120" y="105" width="10" height="45" fill="#F7F5EF" opacity="0.4" />
    </svg>
  )
}
function NeighborArt3() {
  return (
    <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
      <rect width="200" height="200" fill="#14120a" />
      {Array.from({ length: 12 }).map((_, i) => (
        <rect
          key={i}
          x={15 + i * 14}
          y={200 - (i % 2 === 0 ? 60 + (i % 4) * 20 : 100 + (i % 3) * 12)}
          width="10"
          height={i % 2 === 0 ? 60 + (i % 4) * 20 : 100 + (i % 3) * 12}
          fill="#B8955E"
          opacity={0.6 + (i % 3) * 0.1}
        />
      ))}
    </svg>
  )
}
