import type { ReactNode } from 'react'

export function SectionLabel({
  n,
  children,
  dark = false,
  className = '',
}: {
  n?: string
  children: ReactNode
  dark?: boolean
  className?: string
}) {
  const color = dark ? 'text-bone/70' : 'text-ink/70'
  const line = dark ? 'bg-bone/30' : 'bg-ink/20'
  return (
    <div className={`flex items-center gap-4 ${color} ${className}`}>
      {n && <span className="caps text-[11px]">{n}</span>}
      <span className={`h-px w-8 ${line}`} aria-hidden />
      <span className="caps text-[11px]">{children}</span>
    </div>
  )
}
