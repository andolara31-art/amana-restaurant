import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

type Kind =
  | 'plate'
  | 'texture'
  | 'pour'
  | 'hand'
  | 'herb'
  | 'stone'
  | 'flame'
  | 'citrus'
  | 'linen'

/**
 * Abstract editorial art tile. Each tile renders a unique SVG composition
 * tinted with the course accent — reads as curated editorial photography
 * without relying on stock images.
 */
export function GalleryTile({
  id,
  kind,
  accent,
  span,
  delay = 0,
}: {
  id: number
  kind: Kind
  accent: string
  span: 'tall' | 'square' | 'wide'
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const yOffsets = [-30, 20, -50, 40, -25, 55, -35, 15, -45]
  const y = useTransform(scrollYProgress, [0, 1], [0, yOffsets[id % yOffsets.length]])

  const aspectCls =
    span === 'tall' ? 'aspect-[3/4]' : span === 'wide' ? 'aspect-[5/3]' : 'aspect-square'

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      className={`relative ${aspectCls} overflow-hidden bg-ink group`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <Art kind={kind} accent={accent} />
      <div className="absolute inset-0 mix-blend-overlay opacity-40" style={{ background: accent }} />
      <div
        className="absolute inset-0 opacity-[0.28] pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.08 0 0 0 0 0.08 0 0 0 0 0.08 0 0 0 0.9 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
          mixBlendMode: 'multiply',
        }}
      />
      <div className="absolute left-4 top-4 caps text-[10px] text-bone/75">№ {String(id).padStart(2, '0')}</div>
      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
        <span className="caps text-[10px] text-bone/70">{kind}</span>
        <span className="font-serif italic text-bone/85 text-lg">amana</span>
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink/50 pointer-events-none" />
    </motion.div>
  )
}

function Art({ kind, accent }: { kind: Kind; accent: string }) {
  switch (kind) {
    case 'plate':
      return (
        <svg viewBox="0 0 400 533" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
          <rect width="400" height="533" fill="#0e0e0f" />
          <circle cx="200" cy="270" r="150" fill={accent} opacity="0.55" />
          <circle cx="200" cy="270" r="150" fill="none" stroke="rgba(247,245,239,0.15)" />
          <path d="M130 300 Q200 220 270 300" stroke="rgba(247,245,239,0.75)" strokeWidth="2" fill="none" />
        </svg>
      )
    case 'texture':
      return (
        <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
          <rect width="400" height="400" fill="#111311" />
          {Array.from({ length: 60 }).map((_, i) => (
            <line
              key={i}
              x1={i * 8}
              y1={0}
              x2={i * 8 + 30}
              y2={400}
              stroke={accent}
              strokeWidth="0.8"
              opacity={0.25 + (i % 5) * 0.05}
            />
          ))}
        </svg>
      )
    case 'pour':
      return (
        <svg viewBox="0 0 500 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
          <rect width="500" height="300" fill="#0e0e0f" />
          <path
            d="M0 60 C120 80 180 180 250 170 C320 160 380 40 500 60 L500 300 L0 300 Z"
            fill={accent}
            opacity="0.85"
          />
          <path
            d="M0 60 C120 80 180 180 250 170 C320 160 380 40 500 60"
            stroke="rgba(247,245,239,0.5)"
            strokeWidth="1"
            fill="none"
          />
        </svg>
      )
    case 'hand':
      return (
        <svg viewBox="0 0 400 533" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
          <rect width="400" height="533" fill="#0b0b0c" />
          <path
            d="M60 500 C 100 300, 180 280, 240 260 C 280 250, 330 270, 340 310 L 340 500 Z"
            fill={accent}
            opacity="0.7"
          />
          <circle cx="280" cy="240" r="12" fill="rgba(247,245,239,0.9)" />
        </svg>
      )
    case 'herb':
      return (
        <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
          <rect width="400" height="400" fill="#101210" />
          {Array.from({ length: 14 }).map((_, i) => (
            <path
              key={i}
              d={`M${40 + i * 26} 380 Q${50 + i * 26} ${100 + (i % 4) * 60} ${60 + i * 26} 20`}
              stroke={accent}
              strokeWidth="2"
              fill="none"
              opacity={0.35 + (i % 3) * 0.15}
            />
          ))}
        </svg>
      )
    case 'stone':
      return (
        <svg viewBox="0 0 500 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
          <rect width="500" height="300" fill="#13120f" />
          {Array.from({ length: 22 }).map((_, i) => {
            const cx = (i * 73) % 500
            const cy = (i * 37) % 300
            const r = 6 + (i % 5) * 8
            return <circle key={i} cx={cx} cy={cy} r={r} fill={accent} opacity={0.15 + (i % 4) * 0.05} />
          })}
        </svg>
      )
    case 'flame':
      return (
        <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
          <defs>
            <radialGradient id="flame" cx="50%" cy="70%" r="60%">
              <stop offset="0%" stopColor={accent} />
              <stop offset="60%" stopColor={accent} stopOpacity="0.6" />
              <stop offset="100%" stopColor="#0b0b0c" />
            </radialGradient>
          </defs>
          <rect width="400" height="400" fill="#0b0b0c" />
          <rect width="400" height="400" fill="url(#flame)" />
        </svg>
      )
    case 'citrus':
      return (
        <svg viewBox="0 0 400 533" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
          <rect width="400" height="533" fill="#0e0f0e" />
          <circle cx="200" cy="266" r="150" fill={accent} opacity="0.85" />
          {Array.from({ length: 10 }).map((_, i) => {
            const a = (i / 10) * Math.PI * 2
            return (
              <line
                key={i}
                x1={200}
                y1={266}
                x2={200 + Math.cos(a) * 150}
                y2={266 + Math.sin(a) * 150}
                stroke="rgba(247,245,239,0.45)"
                strokeWidth="1"
              />
            )
          })}
          <circle cx="200" cy="266" r="150" stroke="rgba(247,245,239,0.25)" fill="none" strokeWidth="1" />
        </svg>
      )
    case 'linen':
      return (
        <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
          <rect width="400" height="400" fill="#e8e2d4" />
          {Array.from({ length: 100 }).map((_, i) => (
            <line
              key={i}
              x1={0}
              y1={i * 4}
              x2={400}
              y2={i * 4 + (i % 5)}
              stroke="#d1c9b6"
              strokeWidth="0.6"
              opacity={0.7}
            />
          ))}
          <circle cx="200" cy="200" r="90" fill={accent} opacity="0.12" />
        </svg>
      )
  }
}
