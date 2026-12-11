import { useEffect, useState } from 'react'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import GamesShowcase from './components/sections/GamesShowcase'
import News from './components/sections/News'
import Community from './components/sections/Community'
import Support from './components/sections/Support'
import Contact from './components/sections/Contact'
import Claims from './components/pages/Claims'
import Container from './components/ui/Container'
import { siteInfo } from './data/site'

function useHash() {
  const [hash, setHash] = useState(() => window.location.hash)

  useEffect(() => {
    const update = () => setHash(window.location.hash)
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  return hash
}

export default function App() {
  const hash = useHash()
  const isClaimsPage = hash === '#reclamos'

  useEffect(() => {
    document.title = isClaimsPage ? `Reclamos — ${siteInfo.name}` : siteInfo.name

    if (isClaimsPage) {
      window.scrollTo({ top: 0, behavior: 'auto' })
      return
    }

    if (hash === '#inicio') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    if (hash) {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const frame = window.requestAnimationFrame(() => {
        document
          .getElementById(hash.slice(1))
          ?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
      })
      return () => window.cancelAnimationFrame(frame)
    }
  }, [hash, isClaimsPage])

  return (
    <>
      <Navbar />
      <main>
        {isClaimsPage ? (
          <Claims />
        ) : (
          <>
            <Hero />
            <Container className="space-y-32 py-24">
              <GamesShowcase />
              <News />
              <Community />
              <Support />
              <Contact />
            </Container>
          </>
        )}
      </main>
      <Footer />
    </>
  )
}
