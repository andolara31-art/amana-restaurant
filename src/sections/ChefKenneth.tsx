import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { SectionLabel } from '../components/SectionLabel'
import { MixedHeadline } from '../components/MixedHeadline'

export function ChefKenneth() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [40, -80])
  const scale = useTransform(scrollYProgress, [0, 1], [1.06, 1])

  return (
    <section id="chef" ref={ref} className="relative bg-bone py-28 md:py-40 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="grid grid-cols-12 gap-x-6 md:gap-x-8">
          {/* Left — art portrait 70% viewport */}
          <div className="col-span-12 lg:col-span-7">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-jungledeep">
              <motion.div style={{ y, scale }} className="absolute inset-0">
                <ChefPortraitArt />
              </motion.div>
              <div className="absolute left-6 top-6 caps text-[10px] text-bone/80">
                Chef · Kenneth Ruiz Montoya
              </div>
              <div className="absolute bottom-6 right-6 text-right">
                <div className="caps text-[10px] text-bone/70">Desde</div>
                <div className="font-display text-[22px] font-bold text-bone">2023</div>
              </div>
            </div>
          </div>

          {/* Right — editorial copy */}
          <div className="col-span-12 mt-12 lg:col-span-5 lg:mt-0 lg:pl-6">
            <SectionLabel n="(04)">El chef</SectionLabel>

            <MixedHeadline as="h2"
              className="mt-8"
              size="xl"
              parts={[
                { t: 'Kenneth ', f: 'sans' },
                { t: 'Ruiz', f: 'serif', c: '#C85A3D' },
                { t: ' Montoya.', f: 'sans' },
              ]}
            />

            <p className="mt-8 text-[16px] leading-[1.6] text-ink/75">
              Nacido en Pérez Zeledón en 1996. Hijo de caficultor, nieto de
              panadera. Formado en el ICA y en las cocinas de Central (Lima) y
              Maido (Lima) antes de volver a San José a abrir Amana.
            </p>

            <figure className="mt-10 border-l-2 border-terracotta pl-6">
              <blockquote className="font-serif italic text-[clamp(1.6rem,2.6vw,2.4rem)] leading-[1.15] tracking-tight text-ink/90">
                “No quiero cocinar lo que comen en París. Quiero que París venga a
                probar lo que mi abuela cocinaba los domingos.”
              </blockquote>
              <figcaption className="mt-4 caps text-[11px] text-ink/70">
                — Kenneth, entrevista con <span className="italic">La Nación</span>, 2024
              </figcaption>
            </figure>

            <ul className="mt-10 grid grid-cols-1 gap-3 text-[13px] text-ink/75">
              <LiRow y="2024" t="Finalista · San Pellegrino Young Chef (Latam & Caribbean)" />
              <LiRow y="2023" t="Apertura Amana · Barrio Escalante" />
              <LiRow y="2021" t="Sous chef · Maido, Lima" />
              <LiRow y="2019" t="Cocina de fuegos · Central, Lima" />
              <LiRow y="2017" t="Graduación ICA · Cum Laude" />
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function LiRow({ y, t }: { y: string; t: string }) {
  return (
    <li className="flex items-start gap-5 border-b border-ink/10 pb-3">
      <span className="caps w-12 text-[10px] text-ink/70">{y}</span>
      <span>{t}</span>
    </li>
  )
}

function ChefPortraitArt() {
  // Editorial silhouette portrait — abstract but evocative
  return (
    <svg viewBox="0 0 500 625" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="chefBg" cx="50%" cy="40%" r="80%">
          <stop offset="0%" stopColor="#2a4537" />
          <stop offset="100%" stopColor="#0e1a14" />
        </radialGradient>
        <linearGradient id="coat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F2EDE0" />
          <stop offset="100%" stopColor="#C5BBA2" />
        </linearGradient>
      </defs>
      <rect width="500" height="625" fill="url(#chefBg)" />
      {/* soft light wash */}
      <ellipse cx="200" cy="200" rx="260" ry="240" fill="#C85A3D" opacity="0.09" />
      {/* head */}
      <ellipse cx="260" cy="210" rx="62" ry="74" fill="#5a4330" />
      {/* hair */}
      <path d="M200 175 C 220 145, 300 140, 322 170 C 330 185, 324 200, 320 205 C 310 185, 280 170, 260 172 C 235 175, 220 185, 210 200 C 200 190, 200 180, 200 175 Z" fill="#2b1f14" />
      {/* jaw shadow */}
      <path d="M210 250 C 230 275, 290 275, 310 250 L 310 280 L 210 280 Z" fill="#3b2a1c" opacity="0.7" />
      {/* jacket */}
      <path d="M130 300 C 180 275, 220 280, 260 280 C 300 280, 340 275, 390 300 L 420 625 L 100 625 Z" fill="url(#coat)" />
      {/* apron dark */}
      <path d="M210 305 L 310 305 L 340 625 L 180 625 Z" fill="#1b2c3a" />
      {/* collar line */}
      <path d="M220 295 L 260 320 L 300 295" stroke="#d0c5aa" strokeWidth="1" fill="none" />
      {/* buttons */}
      {[340, 380, 420, 460, 500].map((y, i) => (
        <circle key={i} cx="225" cy={y} r="3" fill="#2b2518" />
      ))}
      {/* side rim light */}
      <path d="M198 190 C 192 220, 195 260, 210 285" stroke="#F2C36B" strokeWidth="2" fill="none" opacity="0.3" />
      {/* grain/paper overlay */}
      <rect width="500" height="625" fill="url(#chefBg)" opacity="0" />
    </svg>
  )
}
