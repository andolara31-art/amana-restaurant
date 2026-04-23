import { lazy, Suspense } from 'react'
const SmoothScroll = lazy(() =>
  import('./components/SmoothScroll').then((m) => ({ default: m.SmoothScroll }))
)
const CustomCursor = lazy(() =>
  import('./components/CustomCursor').then((m) => ({ default: m.CustomCursor }))
)
import { Navbar } from './sections/Navbar'
import { Hero } from './sections/Hero'
import { TrustMarquee } from './sections/TrustMarquee'
import { Philosophy } from './sections/Philosophy'
import { TastingMenu } from './sections/TastingMenu'
import { ChefKenneth } from './sections/ChefKenneth'
import { ChefsTable } from './sections/ChefsTable'
import { Ingredients } from './sections/Ingredients'
import { Press } from './sections/Press'
import { Gallery } from './sections/Gallery'
import { Testimonials } from './sections/Testimonials'
import { Reserve } from './sections/Reserve'
import { Location } from './sections/Location'
import { Footer } from './sections/Footer'
import { WhatsAppFab } from './sections/WhatsAppFab'

export default function App() {
  return (
    <>
      <Suspense fallback={null}>
        <SmoothScroll />
        <CustomCursor />
      </Suspense>
      <Navbar />
      <main>
        <Hero />
        <TrustMarquee />
        <Philosophy />
        <TastingMenu />
        <ChefKenneth />
        <ChefsTable />
        <Ingredients />
        <Press />
        <Gallery />
        <Testimonials />
        <Reserve />
        <Location />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  )
}
