import { useEffect, useSyncExternalStore } from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './sections/Hero/Hero'
import About from './sections/About/About'
import Experience from './sections/Experience/Experience'
import Skills from './sections/Skills/Skills'
import Projects from './sections/Projects/Projects'
import Certifications from './sections/Certifications/Certifications'
import Contact from './sections/Contact/Contact'
import AICareerHub from './pages/AICareerHub/AICareerHub'
import { casePath } from './data/aiCareerHub'

const getHash = () => window.location.hash

function subscribeToHash(callback: () => void) {
  window.addEventListener('hashchange', callback)
  return () => window.removeEventListener('hashchange', callback)
}

function App() {
  const hash = useSyncExternalStore(subscribeToHash, getHash)

  const isCaseStudy =
    hash === casePath || hash.startsWith(casePath + '/')

  const section = isCaseStudy
    ? hash.slice(casePath.length + 1)
    : hash.slice(1)

  useEffect(() => {
    document.title = isCaseStudy
      ? 'AI Career Hub | Engineering Case Study | Tarunika V'
      : 'Tarunika V | Full-Stack Software Engineer'

    const frame = requestAnimationFrame(() => {
      const target = section
        ? document.getElementById(
            isCaseStudy ? 'ach-' + section : section
          )
        : null

      if (target) {
        target.scrollIntoView({ block: 'start' })
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
    })

    return () => cancelAnimationFrame(frame)
  }, [isCaseStudy, section])

  if (isCaseStudy) {
    return <AICareerHub activeSection={section} />
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <About />
        <Experience />
        <Skills />
        <Certifications />
        <Contact />
      </main>
    </>
  )
}

export default App