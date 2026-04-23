/**
 * Minimal sculpted SVG "plate" artwork per tasting course.
 * Each composition is unique to reinforce individuality of the course.
 */
export function PlateArt({ index, accent }: { index: number; accent: string }) {
  const variants = [Plate1, Plate2, Plate3, Plate4, Plate5, Plate6, Plate7]
  const Cmp = variants[index % variants.length]
  return <Cmp accent={accent} />
}

const plateBase = (
  <>
    <defs>
      <radialGradient id="plateSheen" cx="40%" cy="35%" r="70%">
        <stop offset="0%" stopColor="rgba(255,255,255,0.08)" />
        <stop offset="50%" stopColor="rgba(255,255,255,0.02)" />
        <stop offset="100%" stopColor="rgba(0,0,0,0.25)" />
      </radialGradient>
      <radialGradient id="plateRim" cx="50%" cy="50%" r="50%">
        <stop offset="95%" stopColor="rgba(247,245,239,0)" />
        <stop offset="100%" stopColor="rgba(247,245,239,0.18)" />
      </radialGradient>
    </defs>
    <circle cx="200" cy="200" r="188" fill="url(#plateSheen)" />
    <circle cx="200" cy="200" r="188" fill="none" stroke="rgba(247,245,239,0.12)" strokeWidth="1" />
    <circle cx="200" cy="200" r="150" fill="none" stroke="rgba(247,245,239,0.06)" strokeWidth="1" />
  </>
)

function Plate1({ accent }: { accent: string }) {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full">
      {plateBase}
      <path d="M120 260 Q200 160 280 260" stroke={accent} strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.8" />
      <circle cx="180" cy="200" r="5" fill={accent} />
      <circle cx="210" cy="190" r="3" fill={accent} opacity="0.7" />
      <circle cx="225" cy="205" r="4" fill={accent} opacity="0.9" />
      <ellipse cx="200" cy="240" rx="36" ry="5" fill="rgba(247,245,239,0.75)" />
    </svg>
  )
}

function Plate2({ accent }: { accent: string }) {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full">
      {plateBase}
      <g transform="translate(200 205)">
        {Array.from({ length: 18 }).map((_, i) => {
          const a = (i / 18) * Math.PI * 2
          const r = 42 + (i % 3) * 12
          return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r} r={i % 4 === 0 ? 4 : 2} fill={accent} opacity={0.7 + (i % 3) * 0.1} />
        })}
        <circle r="8" fill="rgba(247,245,239,0.9)" />
      </g>
    </svg>
  )
}

function Plate3({ accent }: { accent: string }) {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full">
      {plateBase}
      <path d="M140 200 Q200 140 260 200 T380 200" stroke="rgba(247,245,239,0.7)" strokeWidth="2" fill="none" opacity="0.55" />
      <ellipse cx="200" cy="215" rx="62" ry="10" fill={accent} opacity="0.9" />
      <ellipse cx="200" cy="212" rx="62" ry="3" fill="rgba(247,245,239,0.3)" />
      <circle cx="255" cy="185" r="4" fill="rgba(247,245,239,0.9)" />
      <circle cx="155" cy="190" r="3" fill="rgba(247,245,239,0.7)" />
    </svg>
  )
}

function Plate4({ accent }: { accent: string }) {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full">
      {plateBase}
      <path d="M160 230 Q180 160 220 170 Q260 180 250 230 Z" fill={accent} opacity="0.9" />
      <path d="M160 230 Q180 160 220 170 Q260 180 250 230 Z" fill="none" stroke="rgba(10,10,10,0.25)" strokeWidth="1" />
      <circle cx="210" cy="195" r="2.5" fill="rgba(247,245,239,0.95)" />
      <circle cx="200" cy="210" r="2" fill="rgba(247,245,239,0.8)" />
    </svg>
  )
}

function Plate5({ accent }: { accent: string }) {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full">
      {plateBase}
      <circle cx="200" cy="200" r="34" fill="rgba(247,245,239,0.92)" />
      <circle cx="200" cy="200" r="34" fill="none" stroke={accent} strokeWidth="1" opacity="0.5" />
      <path d="M195 200 l8 -18 l2 18 z" fill={accent} opacity="0.8" />
    </svg>
  )
}

function Plate6({ accent }: { accent: string }) {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full">
      {plateBase}
      <path d="M140 230 C180 130, 220 130, 260 230" stroke={accent} strokeWidth="2.5" fill="none" opacity="0.85" />
      <circle cx="170" cy="200" r="8" fill={accent} opacity="0.8" />
      <circle cx="200" cy="178" r="10" fill={accent} />
      <circle cx="230" cy="205" r="7" fill={accent} opacity="0.7" />
      <ellipse cx="200" cy="240" rx="40" ry="4" fill="rgba(247,245,239,0.4)" />
    </svg>
  )
}

function Plate7({ accent }: { accent: string }) {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full">
      {plateBase}
      <g transform="translate(200 200)">
        {Array.from({ length: 6 }).map((_, i) => {
          const a = (i / 6) * Math.PI * 2
          return (
            <circle
              key={i}
              cx={Math.cos(a) * 35}
              cy={Math.sin(a) * 35}
              r="8"
              fill={accent}
              opacity={0.9 - i * 0.08}
            />
          )
        })}
        <circle r="5" fill="rgba(247,245,239,0.95)" />
      </g>
    </svg>
  )
}
