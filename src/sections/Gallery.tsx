import { SectionLabel } from '../components/SectionLabel'
import { MixedHeadline } from '../components/MixedHeadline'
import { galleryTiles } from '../data/content'
import { GalleryTile } from '../components/GalleryTile'

export function Gallery() {
  return (
    <section id="galeria" className="relative bg-bone py-28 md:py-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-8">
          <div>
            <SectionLabel n="(08)">Galería</SectionLabel>
            <MixedHeadline as="h2"
              className="mt-6"
              size="lg"
              parts={[
                { t: 'Fragmentos ', f: 'sans' },
                { t: 'de', f: 'sans' },
                { t: ' mesa.', f: 'serif', c: '#C85A3D' },
              ]}
            />
          </div>
          <p className="max-w-sm text-[13px] leading-[1.6] text-ink/65">
            Una selección de instantes del servicio, del mercado y del fogón. Todo es amana —
            nada está puesto, todo fue captado.
          </p>
        </div>

        {/* Editorial masonry — 3 col grid with irregular spans */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-6 md:gap-6">
          {galleryTiles.map((t, i) => (
            <div
              key={t.id}
              className={
                t.span === 'tall'
                  ? 'col-span-1 md:col-span-2'
                  : t.span === 'wide'
                  ? 'col-span-2 md:col-span-4'
                  : 'col-span-1 md:col-span-2'
              }
            >
              <GalleryTile id={t.id} kind={t.kind} accent={t.accent} span={t.span} delay={i * 0.05} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
