import { CustomCursor } from './components/CustomCursor'
import { HeadlampAccent } from './components/HeadlampAccent'
import { Nav } from './components/Nav'
import { SpaceBackground } from './components/SpaceBackground'
import { useScrollReveal } from './hooks/useScrollReveal'
import { About } from './sections/About'
import { Achievements } from './sections/Achievements'
import { Certificates } from './sections/Certificates'
import { Experience } from './sections/Experience'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Research } from './sections/Research'
import { Skills } from './sections/Skills'

export default function App() {
  useScrollReveal()

  return (
    <>
      <SpaceBackground />
      <HeadlampAccent />
      <CustomCursor />

      <a className="skip-link" href="#about">
        Skip to content
      </a>

      <div id="top" />
      <Nav />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Research />
        <Achievements />
        <Certificates />
      </main>

      <Footer />
    </>
  )
}
