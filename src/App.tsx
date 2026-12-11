import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import GamesShowcase from './components/sections/GamesShowcase'
import News from './components/sections/News'
import Community from './components/sections/Community'
import Support from './components/sections/Support'
import Contact from './components/sections/Contact'
import Container from './components/ui/Container'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Container className="space-y-32 py-24">
          <GamesShowcase />
          <News />
          <Community />
          <Support />
          <Contact />
        </Container>
      </main>
      <Footer />
    </>
  )
}
