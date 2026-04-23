import { Marquee } from '../components/Marquee'

const items: { text: string; italic?: string }[] = [
  { text: 'Finalistas', italic: 'San Pellegrino YC 2024' },
  { text: 'Presentados en', italic: 'La Nación' },
  { text: '50 Best', italic: 'Discovery 2025' },
  { text: 'Cocina', italic: 'costarricense contemporánea' },
  { text: 'Reservado para', italic: '28 comensales por noche' },
  { text: 'Condé Nast', italic: 'Traveler Latam' },
]

export function TrustMarquee() {
  return (
    <section className="bg-ink text-bone py-8 border-y border-bone/10">
      <Marquee speed={45}>
        {items.map((it, i) => (
          <span
            key={i}
            className="flex items-center gap-5 px-10 text-[32px] md:text-[44px] leading-none tracking-tight"
          >
            <span className="font-display font-bold">{it.text}</span>
            {it.italic && <span className="font-serif italic text-terracotta">{it.italic}</span>}
            <span className="mx-3 h-1.5 w-1.5 rounded-full bg-bone/40" />
          </span>
        ))}
      </Marquee>
    </section>
  )
}
