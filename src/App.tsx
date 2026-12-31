import { lazy, Suspense, useEffect, useSyncExternalStore } from 'react'
import type { ReactNode } from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './sections/Hero/Hero'
import About from './sections/About/About'
import Experience from './sections/Experience/Experience'
import Skills from './sections/Skills/Skills'
import Projects from './sections/Projects/Projects'
import Certifications from './sections/Certifications/Certifications'
import Contact from './sections/Contact/Contact'
import { casePath, impactGraphPath, enterpriseRoutes, enterprisePath } from './data/projectRoutes'

// Case study content and its CSS are fetched only when a visitor opens a case.
const AICareerHub = lazy(() => import('./pages/AICareerHub/AICareerHub'))
const ImpactGraph = lazy(() => import('./pages/ImpactGraph/ImpactGraph'))
const EnterpriseCaseStudy = lazy(() => import('./pages/EnterpriseCaseStudy/EnterpriseCaseStudy'))

const getHash = () => window.location.hash

function subscribeToHash(callback: () => void) {
  window.addEventListener('hashchange', callback)
  return () => window.removeEventListener('hashchange', callback)
}

function SkipLink() {
  return <a className="portfolio-skip-link" href="#main-content" onClick={event => {
    const main = document.getElementById('main-content')
    if (!main) return
    event.preventDefault()
    main.focus({ preventScroll: true })
    main.scrollIntoView({ block: 'start', behavior: 'instant' })
  }}>Skip to main content</a>
}

// This component commits only after lazy content is ready, so direct deep links
// can scroll to the actual rendered section rather than the loading fallback.
function RouteViewport({ section, targetId, title, isCase, children }: {
  section: string
  targetId: string
  title: string
  isCase: boolean
  children: ReactNode
}) {
  useEffect(() => {
    document.title = title

    const scrollToRoute = () => {
      const target = section ? document.getElementById(targetId) : null
      if (target) {
        target.scrollIntoView({ block: 'start', behavior: 'instant' })
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
      const heading = target?.querySelector<HTMLElement>('h1, h2')
        ?? (isCase && !section ? document.querySelector<HTMLElement>('main h1') : null)
      if (heading) {
        if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1')
        heading.focus({ preventScroll: true })
      }
    }

    let frame = requestAnimationFrame(scrollToRoute)

    // Re-clicking the currently selected hash does not trigger hashchange.
    // Handle that case without changing browser history.
    const handleSameHash = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      if (!(event.target instanceof Element)) return
      const link = event.target.closest<HTMLAnchorElement>('a[href]')
      if (!link || (link.target && link.target !== '_self')) return
      const href = link.getAttribute('href')
      if (!href?.startsWith('#') || href !== window.location.hash) return
      event.preventDefault()
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(scrollToRoute)
    }

    document.addEventListener('click', handleSameHash)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('click', handleSameHash)
    }
  }, [section, targetId, title, isCase])

  return <>{children}</>
}

function App() {
  const hash = useSyncExternalStore(subscribeToHash, getHash)
  const isCareerHub = hash === casePath || hash.startsWith(casePath + '/')
  const isImpactGraph = hash === impactGraphPath || hash.startsWith(impactGraphPath + '/')
  const enterpriseCase = enterpriseRoutes.find(project => {
    const path = enterprisePath(project.slug)
    return hash === path || hash.startsWith(path + '/')
  })
  const basePath = isCareerHub ? casePath : isImpactGraph ? impactGraphPath : enterpriseCase ? enterprisePath(enterpriseCase.slug) : ''
  const section = basePath ? hash.slice(basePath.length + 1) : hash.slice(1)
  const targetId = isCareerHub ? 'ach-' + section : isImpactGraph ? 'ig-' + section : enterpriseCase ? 'eng-' + section : section
  const title = isCareerHub
    ? 'AI Career Hub | Engineering Case Study | Tarunika V'
    : isImpactGraph
      ? 'ImpactGraph | Engineering Case Study | Tarunika V'
      : enterpriseCase
      ? enterpriseCase.title + ' | Engineering Case Study | Tarunika V'
      : 'Tarunika V | Full-Stack Software Engineer'

  return (
    <>
      <SkipLink />
      <Suspense fallback={<main id="main-content" tabIndex={-1} className="portfolio-loading"><p role="status">Loading engineering case study…</p><a href="#projects">← All projects</a></main>}>
        <RouteViewport section={section} targetId={targetId} title={title} isCase={Boolean(basePath)}>
          {isCareerHub ? <AICareerHub activeSection={section} />
            : isImpactGraph ? <ImpactGraph activeSection={section} />
            : enterpriseCase ? <EnterpriseCaseStudy key={enterpriseCase.slug} slug={enterpriseCase.slug} activeSection={section} />
              : <>
                <Navbar />
                <main id="main-content" tabIndex={-1}>
                  <Hero />
                  <Projects />
                  <About />
                  <Experience />
                  <Skills />
                  <Certifications />
                  <Contact />
                </main>
              </>}
        </RouteViewport>
      </Suspense>
    </>
  )
}

export default App
