import type { ReactNode, CSSProperties } from 'react'
import { useReveal } from '../hooks/useReveal'

/**
 * Renders a mixed-font headline with animated reveal per word.
 * Usage: <MixedHeadline parts={[{t:'Cocina ', f:'sans'},{t:'honesta', f:'serif', c:'terracotta'},{t:' con raíces', f:'sans'}]} />
 */
export type Part = {
  t: string
  f?: 'sans' | 'serif'
  c?: string
  className?: string
}

export function MixedHeadline({
  parts,
  as: Tag = 'h1',
  className = '',
  size = 'display',
  style,
}: {
  parts: Part[]
  as?: 'h1' | 'h2' | 'h3'
  className?: string
  size?: 'display' | 'xl' | 'lg' | 'md'
  style?: CSSProperties
}) {
  const ref = useReveal<HTMLHeadingElement>()

  const sizeCls: Record<string, string> = {
    display:
      'text-[clamp(3rem,8.4vw,9.4rem)] leading-[0.9] tracking-[-0.04em]',
    xl: 'text-[clamp(2.4rem,6.2vw,6.4rem)] leading-[0.92] tracking-[-0.035em]',
    lg: 'text-[clamp(1.8rem,4.4vw,4rem)] leading-[0.96] tracking-[-0.03em]',
    md: 'text-[clamp(1.4rem,2.8vw,2.6rem)] leading-[1.05] tracking-[-0.025em]',
  }

  return (
    <Tag
      ref={ref as React.Ref<HTMLHeadingElement>}
      className={`mh ${sizeCls[size]} ${className}`}
      style={style}
    >
      {parts.map((p, i) => {
        const words = p.t.split(/(\s+)/)
        return (
          <span key={i} className="inline">
            {words.map((w, j) => {
              if (/^\s+$/.test(w)) return <span key={j}>{w}</span>
              const isSerif = p.f === 'serif'
              const color = p.c ? { color: p.c } : undefined
              return (
                <span
                  key={j}
                  className={`mh-word inline-block translate-y-[1.05em] opacity-0 ${
                    isSerif ? 'font-serif italic font-normal' : 'font-display font-bold'
                  } ${p.className ?? ''}`}
                  style={{
                    ...color,
                    transitionDelay: `${(i * 6 + j) * 55}ms`,
                  }}
                >
                  {w}
                </span>
              )
            })}
          </span>
        )
      })}
      <style>{`
        .mh .mh-word {
          transition: transform 900ms cubic-bezier(0.2,0.7,0.15,1), opacity 900ms cubic-bezier(0.2,0.7,0.15,1);
        }
        .mh.is-visible .mh-word {
          transform: translate3d(0,0,0);
          opacity: 1;
        }
      `}</style>
    </Tag>
  )
}
