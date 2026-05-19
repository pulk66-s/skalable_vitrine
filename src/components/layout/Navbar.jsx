import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import Logo from '../ui/Logo'
import { useScrollSpy } from '../../hooks/useScrollSpy'

const NAV_LINKS = [
  { label: 'Entreprises', href: '#entreprise' },
  { label: 'Particuliers', href: '#particulier' },
  { label: 'À propos', href: '#apropos' },
  { label: 'Contact', href: '#contact' },
]

const SECTION_IDS = [
  'accueil', 'entreprise', 'tarifs-entreprise',
  'particulier', 'tarifs-particulier', 'pourquoi', 'apropos', 'contact',
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const activeId = useScrollSpy(SECTION_IDS)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setMobileOpen(false)
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-brand-bg/95 backdrop-blur-sm border-b border-brand-border'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a
          href="#accueil"
          onClick={(e) => handleNavClick(e, '#accueil')}
          className="flex items-center gap-2.5 font-semibold text-lg text-white hover:text-brand-blue-light transition-colors"
        >
          <Logo size={28} />
          <span>Skalable</span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ label, href }) => {
            const id = href.replace('#', '')
            const isActive = activeId === id
            return (
              <li key={href}>
                <a
                  href={href}
                  onClick={(e) => handleNavClick(e, href)}
                  className={`text-sm font-medium transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-brand-muted hover:text-white'
                  }`}
                >
                  {label}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="hidden md:flex items-center gap-2">
          <a
            href="#entreprise"
            onClick={(e) => handleNavClick(e, '#entreprise')}
            className="px-4 py-2 border border-brand-border text-brand-muted text-sm font-medium rounded-lg hover:border-brand-blue hover:text-brand-blue transition-colors duration-200"
          >
            Je suis une entreprise
          </a>
          <a
            href="#particulier"
            onClick={(e) => handleNavClick(e, '#particulier')}
            className="px-4 py-2 bg-brand-blue text-white text-sm font-medium rounded-lg hover:bg-brand-blue-light transition-colors duration-200"
          >
            Je suis un particulier
          </a>
        </div>

        <button
          className="md:hidden p-2 text-brand-muted hover:text-white transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="md:hidden bg-brand-bg/98 backdrop-blur-sm border-b border-brand-border">
          <ul className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-1">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={(e) => handleNavClick(e, href)}
                  className="block py-2.5 px-3 text-brand-muted hover:text-white hover:bg-brand-surface rounded-lg transition-colors duration-200"
                >
                  {label}
                </a>
              </li>
            ))}
            <li className="pt-2 flex flex-col gap-2">
              <a
                href="#entreprise"
                onClick={(e) => handleNavClick(e, '#entreprise')}
                className="block w-full text-center py-2.5 border border-brand-border text-brand-muted text-sm font-medium rounded-lg hover:border-brand-blue hover:text-brand-blue transition-colors duration-200"
              >
                Je suis une entreprise
              </a>
              <a
                href="#particulier"
                onClick={(e) => handleNavClick(e, '#particulier')}
                className="block w-full text-center py-2.5 bg-brand-blue text-white text-sm font-medium rounded-lg hover:bg-brand-blue-light transition-colors duration-200"
              >
                Je suis un particulier
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
