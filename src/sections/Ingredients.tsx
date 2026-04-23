import { useState } from 'react'
import { motion } from 'framer-motion'
import { SectionLabel } from '../components/SectionLabel'
import { MixedHeadline } from '../components/MixedHeadline'
import { ingredients } from '../data/content'

export function Ingredients() {
  const [active, setActive] = useState(0)

  return (
    <section className="relative bg-bonewarm py-28 md:py-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel n="(06)">Ingredientes</SectionLabel>
            <MixedHeadline as="h2"
              className="mt-6"
              size="lg"
              parts={[
                { t: 'Ocho ', f: 'sans' },
                { t: 'tesoros', f: 'serif' },
                { t: ' de', f: 'sans' },
                { t: ' tierra caliente.', f: 'serif', c: '#1F3A2E' },
              ]}
            />
          </div>
          <p className="max-w-sm text-[14px] leading-[1.6] text-ink/70">
            Cada ingrediente tiene su propio productor, su propio suelo y su
            propia historia. Trabajamos 41 fincas distribuidas de Zarcero a
            Talamanca.
          </p>
        </div>

        <div className="grid grid-cols-12 gap-x-4 gap-y-4 md:gap-x-6">
          {/* Mosaic — 8 interactive tiles */}
          <ul className="col-span-12 grid grid-cols-2 gap-3 md:grid-cols-4 lg:col-span-7 lg:grid-cols-4">
            {ingredients.map((ing, i) => {
              const isActive = i === active
              return (
                <li key={ing.name}>
                  <button
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className={`group relative flex aspect-square w-full flex-col justify-between overflow-hidden rounded-2xl border p-5 text-left transition-all duration-500 ${
                      isActive
                        ? 'border-ink bg-ink text-bone'
                        : 'border-ink/15 bg-bone text-ink hover:border-ink/40'
                    }`}
                    data-cursor="hover"
                  >
                    <span className="caps text-[10px] opacity-70">№ 0{i + 1}</span>
                    <div>
                      <span className="block font-display text-[22px] font-bold leading-none tracking-tight">
                        {ing.name}
                      </span>
                      <span className="mt-1 block text-[11px] opacity-70">{ing.origin}</span>
                    </div>
                    <motion.span
                      className="absolute inset-0 -z-0 opacity-0 transition-opacity group-hover:opacity-100"
                      style={{ mixBlendMode: 'overlay', background: 'radial-gradient(circle at 70% 30%, #C85A3D 0%, transparent 60%)' }}
                    />
                  </button>
                </li>
              )
            })}
          </ul>

          {/* Active detail */}
          <aside className="col-span-12 lg:col-span-5">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="relative flex h-full flex-col justify-between rounded-3xl bg-ink p-8 text-bone md:p-12"
            >
              <div>
                <div className="caps text-[10px] text-bone/75">Selección actual</div>
                <h3 className="mt-6 font-display text-[clamp(2.4rem,3.6vw,3.6rem)] font-bold leading-[0.95] tracking-tight">
                  {ingredients[active].name}
                </h3>
                <p className="mt-3 font-serif italic text-[20px] text-terracotta">
                  {ingredients[active].origin}
                </p>
                <p className="mt-8 max-w-sm text-[15px] leading-[1.6] text-bone/75">
                  {ingredients[active].note}. Utilizado en tiempos {((active % 7) + 1)} y {((active + 2) % 7) + 1} del
                  menú de temporada. Se cosecha a mano por familias del cantón.
                </p>
              </div>

              <div className="mt-10 flex items-end justify-between border-t border-bone/15 pt-6">
                <span className="caps text-[10px] text-bone/70">{active + 1} / 8</span>
                <button
                  onClick={() => setActive((active + 1) % ingredients.length)}
                  className="group flex items-center gap-3 text-[13px] font-medium text-bone/90"
                  data-cursor="hover"
                >
                  Siguiente ingrediente
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-bone/30 transition-colors group-hover:bg-bone group-hover:text-ink">
                    →
                  </span>
                </button>
              </div>
            </motion.div>
          </aside>
        </div>
      </div>
    </section>
  )
}
