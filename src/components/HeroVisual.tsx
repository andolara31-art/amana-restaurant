import { useEffect, useRef } from 'react'

/**
 * Cinematic hero composition. Pure SVG + parallax on pointer — zero-cost
 * alternative to a WebGL scene while still feeling three-dimensional.
 */
export function HeroVisual() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    let raf = 0
    let tx = 0
    let ty = 0
    let rx = 0
    let ry = 0
    let t = 0

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      tx = (e.clientX - rect.left) / rect.width - 0.5
      ty = (e.clientY - rect.top) / rect.height - 0.5
    }
    el.addEventListener('pointermove', onMove)

    const tick = () => {
      rx += (tx - rx) * 0.08
      ry += (ty - ry) * 0.08
      t += 0.006
      el.style.setProperty('--rx', `${rx}`)
      el.style.setProperty('--ry', `${ry}`)
      el.style.setProperty('--t', `${t}`)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <div ref={root} className="absolute inset-0" style={{ perspective: 900 }}>
      <style>{`
        .hv-scene { transform-style: preserve-3d; transform: rotateX(calc(var(--ry,0) * -8deg)) rotateY(calc(var(--rx,0) * 8deg)); transition: transform 0.1s linear; }
        .hv-layer { position: absolute; inset: 0; }
        .hv-plate { transform: translateZ(0px); animation: hv-spin 36s linear infinite; }
        .hv-foam { transform: translate3d(calc(var(--rx,0) * 14px), calc(var(--ry,0) * 14px), 40px); animation: hv-bob 5.2s ease-in-out infinite; }
        .hv-ring { transform: translateZ(22px); animation: hv-spin-rev 22s linear infinite; }
        .hv-orb { transform: translate3d(calc(var(--rx,0) * 20px), calc(var(--ry,0) * 20px), 60px); animation: hv-bob 4.4s ease-in-out infinite reverse; }
        .hv-dots { transform: translateZ(30px); }
        @keyframes hv-spin { to { transform: translateZ(0) rotate(360deg); } }
        @keyframes hv-spin-rev { to { transform: translateZ(22px) rotate(-360deg); } }
        @keyframes hv-bob { 0%,100% { transform: translate3d(calc(var(--rx,0) * 14px), calc(var(--ry,0) * 14px - 6px), 40px); } 50% { transform: translate3d(calc(var(--rx,0) * 14px), calc(var(--ry,0) * 14px + 6px), 40px); } }
        @media (prefers-reduced-motion: reduce) { .hv-plate, .hv-ring, .hv-foam, .hv-orb { animation: none !important; } }
      `}</style>
      <div className="hv-scene absolute inset-0">
        {/* Background gradient */}
        <svg viewBox="0 0 500 625" className="hv-layer" preserveAspectRatio="xMidYMid slice" aria-hidden>
          <defs>
            <radialGradient id="hv-bg" cx="40%" cy="35%" r="80%">
              <stop offset="0%" stopColor="#1f1a18" />
              <stop offset="60%" stopColor="#0e0e10" />
              <stop offset="100%" stopColor="#040405" />
            </radialGradient>
          </defs>
          <rect width="500" height="625" fill="url(#hv-bg)" />
          <ellipse cx="150" cy="120" rx="260" ry="200" fill="#C85A3D" opacity="0.1" />
        </svg>

        {/* Plate (slow rotation) */}
        <div className="hv-plate hv-layer grid place-items-center">
          <svg viewBox="-200 -200 400 400" className="h-[78%] w-[78%]" aria-hidden>
            <defs>
              <radialGradient id="hv-plate-g" cx="-20%" cy="-30%" r="120%">
                <stop offset="0%" stopColor="#3a322d" />
                <stop offset="55%" stopColor="#14110f" />
                <stop offset="100%" stopColor="#050403" />
              </radialGradient>
            </defs>
            <ellipse cx="0" cy="140" rx="220" ry="26" fill="#05050a" opacity="0.45" />
            <circle r="190" fill="url(#hv-plate-g)" />
            <circle r="190" fill="none" stroke="#3a322c" strokeWidth="1" />
            <circle r="150" fill="none" stroke="#2a2521" strokeWidth="1" opacity="0.8" />
            <circle r="120" fill="none" stroke="#2a2521" strokeWidth="1" opacity="0.4" />
          </svg>
        </div>

        {/* Gold ring (reverse spin) */}
        <div className="hv-ring hv-layer grid place-items-center">
          <svg viewBox="-200 -200 400 400" className="h-[70%] w-[70%]" aria-hidden>
            <defs>
              <linearGradient id="hv-ring-g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#e6c98a" />
                <stop offset="100%" stopColor="#74581c" />
              </linearGradient>
            </defs>
            <ellipse cx="-20" cy="-10" rx="124" ry="30" fill="none" stroke="url(#hv-ring-g)" strokeWidth="3" opacity="0.85" transform="rotate(-14)" />
          </svg>
        </div>

        {/* Foam (parallax depth) */}
        <div className="hv-foam absolute left-[20%] top-[44%] h-[22%] w-[22%]">
          <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden>
            <defs>
              <radialGradient id="hv-foam-g" cx="40%" cy="35%" r="70%">
                <stop offset="0%" stopColor="#faf6ea" />
                <stop offset="80%" stopColor="#d6cdb6" />
                <stop offset="100%" stopColor="#7a705d" />
              </radialGradient>
            </defs>
            <circle cx="50" cy="50" r="44" fill="url(#hv-foam-g)" />
            <circle cx="46" cy="44" r="12" fill="#ece3cc" opacity="0.7" />
          </svg>
        </div>

        {/* Orb (deepest parallax) */}
        <div className="hv-orb absolute left-[54%] top-[42%] h-[14%] w-[14%]">
          <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden>
            <defs>
              <radialGradient id="hv-orb-g" cx="35%" cy="35%" r="70%">
                <stop offset="0%" stopColor="#f3b68d" />
                <stop offset="60%" stopColor="#C85A3D" />
                <stop offset="100%" stopColor="#5b1c0e" />
              </radialGradient>
            </defs>
            <circle cx="50" cy="50" r="44" fill="url(#hv-orb-g)" />
            <circle cx="38" cy="36" r="7" fill="#ffe5c9" opacity="0.85" />
          </svg>
        </div>

        {/* Micro details (static) */}
        <svg
          viewBox="0 0 500 625"
          className="hv-dots absolute inset-0"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden
        >
          <circle cx="290" cy="360" r="3" fill="#C85A3D" />
          <circle cx="310" cy="350" r="2" fill="#C85A3D" opacity="0.8" />
          <circle cx="270" cy="375" r="2.4" fill="#C85A3D" opacity="0.9" />
          <circle cx="245" cy="315" r="1.4" fill="#6a7f4a" />
          <circle cx="250" cy="322" r="1.4" fill="#6a7f4a" />
          <circle cx="260" cy="312" r="1.4" fill="#6a7f4a" />
          <circle cx="275" cy="328" r="1.4" fill="#6a7f4a" />
        </svg>
      </div>
    </div>
  )
}
