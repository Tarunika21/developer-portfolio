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
import EnterpriseCaseStudy from './pages/EnterpriseCaseStudy/EnterpriseCaseStudy'
import { casePath } from './data/aiCareerHub'
import { enterpriseCases, enterprisePath } from './data/enterpriseCases'

const getHash = () => window.location.hash

function subscribeToHash(callback: () => void) {
  window.addEventListener('hashchange', callback)
  return () => window.removeEventListener('hashchange', callback)
}

function App() {
  const hash = useSyncExternalStore(subscribeToHash, getHash)
  const isCareerHub = hash === casePath || hash.startsWith(casePath + '/')
  const enterpriseCase = enterpriseCases.find(project => {
    const path = enterprisePath(project.slug)
    return hash === path || hash.startsWith(path + '/')
  })
  const basePath = isCareerHub ? casePath : enterpriseCase ? enterprisePath(enterpriseCase.slug) : ''
  const section = basePath ? hash.slice(basePath.length + 1) : hash.slice(1)
  const targetId = isCareerHub ? 'ach-' + section : enterpriseCase ? 'eng-' + section : section
  const title = isCareerHub
    ? 'AI Career Hub | Engineering Case Study | Tarunika V'
    : enterpriseCase
      ? enterpriseCase.title + ' | Engineering Case Study | Tarunika V'
      : 'Tarunika V | Full-Stack Software Engineer'

  useEffect(() => {
    document.title = title
    const frame = requestAnimationFrame(() => {
      const target = section ? document.getElementById(targetId) : null
      if (target) target.scrollIntoView({ block: 'start' })
      else window.scrollTo({ top: 0, behavior: 'instant' })
    })
    return () => cancelAnimationFrame(frame)
  }, [section, targetId, title])

  if (isCareerHub) return <AICareerHub activeSection={section} />
  if (enterpriseCase) {
    return <EnterpriseCaseStudy key={enterpriseCase.slug} project={enterpriseCase} activeSection={section} />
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
