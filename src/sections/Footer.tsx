import { useReveal } from '../hooks/useReveal'

export function Footer() {
  const giantRef = useReveal<HTMLDivElement>({ threshold: 0.3 })

  return (
    <footer className="relative overflow-hidden bg-ink text-bone">
      <div className="mx-auto max-w-[1440px] px-6 pt-24 md:px-10">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10 md:gap-x-8">
          <div className="col-span-12 md:col-span-4">
            <div className="flex items-center gap-2">
              <span className="font-serif italic text-[36px] leading-none">amana</span>
              <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
            </div>
            <p className="mt-6 max-w-xs text-[14px] leading-[1.6] text-bone/65">
              Cocina costarricense contemporánea. Siete tiempos. Una historia. Desde 2023.
            </p>
            <div className="mt-6 caps text-[10px] text-bone/65">Chef Kenneth Ruiz Montoya</div>
          </div>

          <div className="col-span-6 md:col-span-2">
            <div className="caps text-[10px] text-bone/65">Explorar</div>
            <ul className="mt-5 space-y-3 text-[13px]">
              <li><a className="hover:underline" href="#filosofia">Filosofía</a></li>
              <li><a className="hover:underline" href="#menu">Menú</a></li>
              <li><a className="hover:underline" href="#chef">Chef</a></li>
              <li><a className="hover:underline" href="#galeria">Galería</a></li>
            </ul>
          </div>

          <div className="col-span-6 md:col-span-3">
            <div className="caps text-[10px] text-bone/65">Visita</div>
            <ul className="mt-5 space-y-3 text-[13px]">
              <li>Calle 33 · Barrio Escalante</li>
              <li>San José · Costa Rica</li>
              <li>Mar – Sáb · 19h / 21h</li>
              <li><a className="hover:underline" href="tel:+50622210000">+506 2221 0000</a></li>
              <li><a className="hover:underline" href="mailto:hola@amana.cr">hola@amana.cr</a></li>
            </ul>
          </div>

          <div className="col-span-12 md:col-span-3">
            <div className="caps text-[10px] text-bone/65">Newsletter</div>
            <p className="mt-5 text-[13px] text-bone/65">
              Una carta al mes. Temporada, productores, noches especiales.
            </p>
            <form
              className="mt-4 flex items-center overflow-hidden rounded-full border border-bone/20 focus-within:border-bone/50"
              onSubmit={(e) => {
                e.preventDefault()
                const i = (e.currentTarget.elements.namedItem('news') as HTMLInputElement)
                alert(`Gracias — te enviaremos el próximo número a ${i.value}`)
                ;(e.currentTarget as HTMLFormElement).reset()
              }}
            >
              <input
                type="email"
                required
                name="news"
                placeholder="tu@correo.com"
                className="h-11 flex-1 bg-transparent px-4 text-[13px] text-bone placeholder:text-bone/40 focus:outline-none"
              />
              <button className="h-11 bg-bone px-4 text-[12px] font-medium text-ink hover:bg-bonewarm transition" data-cursor="hover">
                Suscribir
              </button>
            </form>

            <div className="mt-6 flex gap-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Amana en Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-bone/20 hover:border-bone"
              >
                <IG />
              </a>
              <a
                href="https://wa.me/50688880000"
                target="_blank"
                rel="noreferrer"
                aria-label="Amana en WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-bone/20 hover:border-bone"
              >
                <WA />
              </a>
            </div>
          </div>
        </div>

        {/* Giant AMANA with clip-path reveal */}
        <div
          ref={giantRef}
          className="clip-reveal mt-24 pointer-events-none select-none"
          aria-hidden
        >
          <div className="font-display font-bold tracking-[-0.05em] leading-[0.8] text-bone"
               style={{ fontSize: 'clamp(6rem, 22vw, 22rem)' }}>
            <span className="inline-block">a</span>
            <span className="font-serif italic font-normal text-terracotta">m</span>
            <span>a</span>
            <span className="font-serif italic font-normal text-terracotta">n</span>
            <span>a</span>
            <span className="text-terracotta">.</span>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t border-bone/10 px-6 py-8 text-[11px] text-bone/60 md:px-10">
        <span>© {new Date().getFullYear()} Amana · Restaurant · Costa Rica</span>
        <span>Crafted in San José · Diseño por Nuvro Engineer</span>
        <a href="#top" className="group inline-flex items-center gap-2 hover:text-bone">
          Volver arriba
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-bone/30 transition-colors group-hover:bg-bone group-hover:text-ink">↑</span>
        </a>
      </div>
    </footer>
  )
}

function IG() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.6" /><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
  )
}
function WA() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M21 12.2a9 9 0 10-3.1 6.8L21 21l-1.9-3.1A8.9 8.9 0 0021 12.2z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M8 10c0-1 .8-2 1.8-2L11 10c0 1-1 1.5-1 1.5s.8 2.5 3 3.5c0 0 .5-1 1.5-1l2 1.2c0 1-1 1.8-2 1.8-3 0-6.5-3.5-6.5-7z" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinejoin="round"/></svg>
  )
}
