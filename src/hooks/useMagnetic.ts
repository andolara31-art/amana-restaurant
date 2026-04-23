import { useEffect, useRef } from 'react'

export function useMagnetic<T extends HTMLElement = HTMLButtonElement>(strength = 0.35) {
  const ref = useRef<T | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let raf = 0
    let tx = 0
    let ty = 0

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2
      tx = x * strength
      ty = y * strength
      if (!raf) {
        raf = requestAnimationFrame(apply)
      }
    }

    const apply = () => {
      el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`
      raf = 0
    }

    const onLeave = () => {
      tx = 0
      ty = 0
      el.style.transform = 'translate3d(0,0,0)'
    }

    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [strength])

  return ref
}
