import { useEffect, useRef, useState } from 'react'
import { LuFileText, LuMenu, LuTerminal, LuX } from 'react-icons/lu'

const sections = [
  ['projects', 'Projects'],
  ['education', 'Education'],
  ['experience', 'Experience'],
  ['contact', 'Contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  const header = useRef(null)

  useEffect(() => {
    if (!open) return

    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }

    function closeOutside(event) {
      if (!header.current?.contains(event.target)) setOpen(false)
    }

    const desktop = window.matchMedia('(min-width: 761px)')
    function closeOnDesktop() {
      if (desktop.matches) setOpen(false)
    }

    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    desktop.addEventListener('change', closeOnDesktop)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
      desktop.removeEventListener('change', closeOnDesktop)
    }
  }, [open])

  return (
    <header className="site-header" ref={header}>
      <div className="container header-inner">
        <a className="wordmark" href="#home" aria-label="Emmanuel Okoye, home" onClick={() => setOpen(false)}>
          <span className="brand-icon"><LuTerminal aria-hidden="true" /></span>
          <span>emmanuel<span className="wordmark-ext">.dev</span></span>
        </a>
        <nav className={'site-nav' + (open ? ' is-open' : '')} id="portfolio-nav" aria-label="Portfolio">
          {sections.map(([id, label]) => (
            <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="resume-link" href="/resume.pdf" target="_blank" rel="noreferrer">
            <LuFileText aria-hidden="true" /> Résumé
          </a>
          <button className="menu-toggle" type="button" ref={toggle} aria-controls="portfolio-nav"
            aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open}
            onClick={() => setOpen(value => !value)}>
            {open ? <LuX aria-hidden="true" /> : <LuMenu aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  )
}
