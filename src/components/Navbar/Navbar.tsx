import { useEffect, useRef, useState } from 'react'
import { useSectionProgress } from '../../hooks/useSectionProgress'
import './Navbar.css'

const navItems = [
  { label: 'Projects', id: 'projects' },
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Skills', id: 'skills' },
  { label: 'Certifications', id: 'certifications' },
  { label: 'Contact', id: 'contact' },
]
const sectionIds = ['home', ...navItems.map(item => item.id)]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { current, progress } = useSectionProgress(sectionIds)
  const menuButton = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!menuOpen) return
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }
    const handleClick = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('keydown', handleKey)
    document.addEventListener('pointerdown', handleClick)
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.removeEventListener('pointerdown', handleClick)
    }
  }, [menuOpen])

  return (
    <header className="navbar" ref={header}>
      <div className="navbar-container">
        <a href="#home" className="navbar-logo" onClick={() => setMenuOpen(false)} aria-label="Tarunika, homepage">Tarunika</a>
        <button
          ref={menuButton}
          type="button"
          className={`menu-button ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(open => !open)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          <span /><span /><span />
        </button>
        <nav id="primary-navigation" aria-label="Main navigation" className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          {navItems.map(item => (
            <a key={item.id} href={'#' + item.id} aria-current={current === item.id ? 'location' : undefined} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
          <a className="navbar-resume" href="/resume/Tarunika_V_Resume.pdf" target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>Resume ↗</a>
        </nav>
      </div>
      <div className="portfolio-progress" aria-hidden="true"><span style={{ width: progress + '%' }} /></div>
    </header>
  )
}

export default Navbar
