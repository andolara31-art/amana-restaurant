export function WhatsAppFab() {
  const msg = encodeURIComponent(
    'Hola Amana, me gustaría consultar por una reserva del menú degustación.'
  )
  return (
    <a
      href={`https://wa.me/50688880000?text=${msg}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Abrir WhatsApp de Amana"
      className="group fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-ink shadow-[0_20px_40px_-12px_rgba(184,149,94,0.7)] transition-transform hover:scale-110"
      data-cursor="hover"
    >
      <span
        className="pointer-events-none absolute inset-0 rounded-full bg-gold/50 animate-pulse-ring"
        aria-hidden
      />
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path
          d="M21 12.2a9 9 0 10-3.1 6.8L21 21l-1.9-3.1A8.9 8.9 0 0021 12.2z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
          fill="#F7F5EF"
          fillOpacity=".12"
        />
        <path
          d="M8 10c0-1 .8-2 1.8-2L11 10c0 1-1 1.5-1 1.5s.8 2.5 3 3.5c0 0 .5-1 1.5-1l2 1.2c0 1-1 1.8-2 1.8-3 0-6.5-3.5-6.5-7z"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  )
}
