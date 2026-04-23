import type { ReactNode } from 'react'

export function Marquee({
  children,
  speed = 40,
  className = '',
  reverse = false,
}: {
  children: ReactNode
  speed?: number
  className?: string
  reverse?: boolean
}) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <div
        className="flex w-max whitespace-nowrap"
        style={{
          animation: `marquee ${speed}s linear infinite`,
          animationDirection: reverse ? 'reverse' : 'normal',
          willChange: 'transform',
        }}
      >
        <div className="flex items-center">{children}</div>
        <div className="flex items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  )
}
