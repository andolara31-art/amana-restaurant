import { useEffect, useRef } from 'react'
import { tastingMenu } from '../data/menu'
import { PlateArt } from '../components/PlateArt'
import { SectionLabel } from '../components/SectionLabel'
import { MixedHeadline } from '../components/MixedHeadline'
import { MagneticButton } from '../components/MagneticButton'

export function TastingMenu() {
  const pinRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return
    if (window.innerWidth < 900) return

    let cleanup: (() => void) | undefined
    let cancelled = false
    let io: IntersectionObserver | null = null

    const setup = async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ])
      if (cancelled) return
      gsap.registerPlugin(ScrollTrigger)
      const track = trackRef.current
      const pin = pinRef.current
      if (!track || !pin) return
      const distance = track.scrollWidth - window.innerWidth + 120
      const tween = gsap.to(track, {
        x: -distance,
        ease: 'none',
        scrollTrigger: {
          trigger: pin,
          start: 'top top',
          end: () => `+=${distance + window.innerHeight * 0.5}`,
          scrub: 0.6,
          pin: true,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      })
      cleanup = () => {
        tween.scrollTrigger?.kill()
        tween.kill()
      }
    }

    // Defer GSAP import until the pinned section is close to the viewport
    const target = pinRef.current
    if (target && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            io?.disconnect()
            setup()
          }
        },
        { rootMargin: '800px 0px' }
      )
      io.observe(target)
    } else {
      setup()
    }

    return () => {
      cancelled = true
      io?.disconnect()
      cleanup?.()
    }
  }, [])

  return (
    <section id="menu" className="relative bg-ink text-bone">
      {/* Intro */}
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-x-6 px-6 py-24 md:gap-x-8 md:px-10 md:py-32">
        <div className="col-span-12 lg:col-span-5">
          <SectionLabel n="(03)" dark>
            Menú degustación
          </SectionLabel>
          <MixedHeadline as="h2"
            className="mt-8 text-bone"
            size="xl"
            parts={[
              { t: 'Siete ', f: 'sans' },
              { t: 'tiempos', f: 'serif' },
              { t: ',', f: 'sans' },
              { t: ' una', f: 'sans' },
              { t: ' historia.', f: 'serif', c: '#C85A3D' },
            ]}
          />
        </div>
        <div className="col-span-12 lg:col-span-5 lg:col-start-8">
          <p className="max-w-md text-[16px] leading-[1.65] text-bone/75">
            Un recorrido de dos horas y cuarto por la geografía de Costa Rica: del
            amanecer en la huerta de Cartago al fuego lento del Pacífico Norte.
            Narrado por el chef Kenneth en la mesa. Sin sobras. Sin turismo.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-bone/15 pt-6 text-[13px]">
            <Row k="Duración" v="2 h 15 min" />
            <Row k="Comensales" v="28 por servicio" />
            <Row k="Menú degustación" v="₡ 62.000 / pp" />
            <Row k="Maridaje de autor" v="+ ₡ 38.000 / pp" />
            <Row k="Sin alcohol" v="+ ₡ 22.000 / pp" />
            <Row k="Chef’s Table" v="Bajo solicitud" />
          </div>
        </div>
      </div>

      {/* Horizontal pinned track */}
      <div ref={pinRef} className="relative hidden md:block overflow-hidden">
        <div ref={trackRef} className="flex gap-8 px-10 pb-24 pt-4 will-change-transform">
          {tastingMenu.map((c, i) => (
            <CourseCard key={c.n} course={c} i={i} />
          ))}
          <div className="flex min-w-[620px] flex-col items-start justify-end border-l border-bone/10 px-10 py-10">
            <SectionLabel dark>Final</SectionLabel>
            <h3 className="font-display text-[44px] font-bold leading-[0.95] tracking-tight mt-4 max-w-md">
              Y una ultima <em className="font-serif italic text-terracotta">sorpresa</em> que
              cambia cada semana.
            </h3>
            <p className="mt-6 max-w-sm text-[14px] text-bone/75">
              El chef Kenneth termina cada servicio con un tiempo no listado. Lo
              improvisa con el producto que sobró del día.
            </p>
            <div className="mt-8">
              <MagneticButton as="a" href="#reservar" variant="light" size="lg">
                Reservar
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile — vertical stack */}
      <div className="block md:hidden space-y-6 px-6 pb-20">
        {tastingMenu.map((c, i) => (
          <MobileCard key={c.n} course={c} i={i} />
        ))}
      </div>
    </section>
  )
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between border-b border-bone/10 pb-3">
      <span className="caps text-[10px] text-bone/70">{k}</span>
      <span className="font-medium text-bone/90">{v}</span>
    </div>
  )
}

function CourseCard({ course, i }: { course: typeof tastingMenu[number]; i: number }) {
  return (
    <article
      className="relative flex min-w-[520px] shrink-0 flex-col justify-between rounded-[28px] border border-bone/10 bg-gradient-to-br from-[#141414] to-[#0c0c0d] p-8"
      style={{ marginTop: i % 2 === 0 ? 0 : 60 }}
    >
      <header className="flex items-center justify-between">
        <span className="caps text-[11px] text-bone/70">Tiempo</span>
        <span className="font-display text-[60px] font-bold leading-none tracking-tight text-bone/95">
          {course.n}
        </span>
      </header>

      <div className="mx-auto my-8 aspect-square w-full max-w-[380px]">
        <PlateArt index={i} accent={course.accent} />
      </div>

      <div>
        <h3 className="font-display text-[36px] font-bold leading-[0.98] tracking-tight">
          {course.name}
          {course.nameItalic && (
            <span className="font-serif italic font-normal text-terracotta"> {course.nameItalic}</span>
          )}
        </h3>
        <p className="mt-4 max-w-md text-[14px] leading-[1.6] text-bone/70">{course.description}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {course.ingredients.map((ing) => (
            <li
              key={ing}
              className="rounded-full border border-bone/15 px-3 py-1 text-[11px] text-bone/75"
            >
              {ing}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

function MobileCard({ course, i }: { course: typeof tastingMenu[number]; i: number }) {
  return (
    <article className="rounded-2xl border border-bone/10 bg-[#111112] p-6">
      <div className="flex items-center justify-between">
        <span className="caps text-[11px] text-bone/70">Tiempo {course.n}</span>
        <span className="font-display text-[32px] font-bold text-bone/90">{course.n}</span>
      </div>
      <div className="my-4 aspect-square mx-auto w-full max-w-[240px]">
        <PlateArt index={i} accent={course.accent} />
      </div>
      <h3 className="font-display text-[26px] font-bold leading-tight tracking-tight">
        {course.name}
        {course.nameItalic && <span className="font-serif italic text-terracotta"> {course.nameItalic}</span>}
      </h3>
      <p className="mt-3 text-[14px] text-bone/70">{course.description}</p>
    </article>
  )
}
