import { useRef, useEffect, useState } from 'react'
import { MagneticButton } from '../components/MagneticButton'

const links = [
  { href: '#filosofia', label: 'Filosofía' },
  { href: '#menu', label: 'Menú' },
  { href: '#chef', label: 'Chef' },
  { href: '#galeria', label: 'Galería' },
  { href: '#ubicacion', label: 'Visitanos' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    closeButton.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      menuButton.current?.focus()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-[padding,background,border-color,backdrop-filter] duration-500 ${
          scrolled
            ? 'py-3 bg-bone/70 backdrop-blur-xl border-b border-ink/10'
            : 'py-6 bg-transparent border-b border-transparent'
        }`}
      >
        <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-6 md:px-10">
          <a href="#top" className="flex items-center gap-2" aria-label="Amana · Inicio">
            <span className="font-serif italic text-[28px] leading-none tracking-tight">amana</span>
            <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
          </a>

          <ul className="hidden items-center gap-10 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="group relative text-[13px] font-medium text-ink/80 transition-colors hover:text-ink"
                >
                  {l.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-ink transition-all duration-500 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href="tel:+50622210000"
              className="hidden text-[13px] font-medium text-ink/75 transition-colors hover:text-ink lg:inline-flex"
            >
              +506 2221·0000
            </a>
            <MagneticButton as="a" href="#reservar" variant="dark" size="sm">
              Reservar
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </MagneticButton>
            <button
              onClick={() => setOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 md:hidden"
              ref={menuButton}
              aria-expanded={open}
              aria-label="Abrir menú"
            >
              <span className="flex flex-col gap-1.5">
                <span className="h-px w-4 bg-ink" />
                <span className="h-px w-4 bg-ink" />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <div
        ref={(panel) => { panel?.toggleAttribute('inert', !open) }}
        className={`fixed inset-0 z-[60] bg-ink text-bone transition-opacity duration-500 md:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-6">
          <span className="font-serif italic text-[28px]">amana</span>
          <button
            onClick={() => setOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-bone/30"
            ref={closeButton}
            aria-label="Cerrar menú"
          >
            <span className="text-xl">×</span>
          </button>
        </div>
        <ul className="mt-8 flex flex-col gap-6 px-6">
          {links.map((l) => (
            <li key={l.href}>
              <a
                onClick={() => setOpen(false)}
                href={l.href}
                className="font-display text-[40px] font-bold leading-none tracking-tight"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-4">
            <a
              onClick={() => setOpen(false)}
              href="#reservar"
              className="inline-flex h-12 items-center justify-center rounded-full bg-terracotta px-6 font-medium"
            >
              Reservar mesa →
            </a>
          </li>
        </ul>
      </div>
    </>
  )
}
