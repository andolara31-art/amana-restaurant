import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { SectionLabel } from '../components/SectionLabel'
import { Marquee } from '../components/Marquee'
import { press, pressStats } from '../data/content'

function Counter({ to }: { to: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  const [val, setVal] = useState<string>('0')
  useEffect(() => {
    if (!inView) return
    const end = parseFloat(to)
    if (isNaN(end)) {
      setVal(to)
      return
    }
    const decimals = to.includes('.') ? 1 : 0
    const duration = 1500
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      const v = end * eased
      setVal(decimals ? v.toFixed(decimals) : Math.round(v).toString())
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, to])
  return <span ref={ref}>{val}</span>
}

export function Press() {
  return (
    <section className="relative bg-bone py-24 md:py-28 border-y border-ink/10">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <SectionLabel n="(07)">Prensa & reconocimientos</SectionLabel>
          <p className="max-w-sm text-[13px] text-ink/70">
            Lo que se ha escrito sobre nuestra cocina en los últimos 18 meses.
          </p>
        </div>
      </div>

      <Marquee speed={55}>
        {press.map((p, i) => (
          <span
            key={i}
            className="flex items-center gap-6 border-r border-ink/15 px-10 text-[28px] md:text-[36px]"
          >
            <span className="font-display font-bold tracking-tight">{p.name}</span>
            <span className="font-serif italic text-ink/70">{p.detail}</span>
          </span>
        ))}
      </Marquee>

      <div className="mx-auto mt-16 grid max-w-[1440px] grid-cols-2 gap-6 px-6 md:grid-cols-4 md:px-10">
        {pressStats.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.08 }}
            className="border-t border-ink/15 pt-6"
          >
            <div className="font-display text-[clamp(3rem,5.4vw,5.6rem)] font-bold leading-[0.9] tracking-tight">
              <Counter to={s.figure} />
              {s.figure.includes('.') ? '' : ''}
            </div>
            <div className="mt-3 max-w-[10rem] text-[12px] text-ink/65">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
