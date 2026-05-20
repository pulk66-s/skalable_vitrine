import Logo from '../ui/Logo'

const handleNavClick = (e, href) => {
  e.preventDefault()
  const id = href.replace('#', '')
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

const FOOTER_COLUMNS = [
  {
    title: 'Entreprises',
    links: [
      { label: 'Offres entreprise', href: '#entreprise' },
      { label: 'Tarifs entreprise', href: '#tarifs-entreprise' },
    ],
  },
  {
    title: 'Particuliers',
    links: [
      { label: 'Offres particulier', href: '#particulier' },
      { label: 'Tarifs particulier', href: '#tarifs-particulier' },
    ],
  },
  {
    title: 'Général',
    links: [
      { label: 'À propos', href: '#apropos' },
      { label: 'Contact', href: '#contact' },
      { label: 'Mentions légales', href: '#' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-brand-border bg-brand-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div className="max-w-xs">
            <a href="#accueil" onClick={(e) => handleNavClick(e, '#accueil')} className="flex items-center gap-2.5 mb-3">
              <Logo size={28} />
              <span className="font-semibold text-lg text-white">Skalable</span>
            </a>
            <p className="text-brand-subtle text-sm leading-relaxed">
              Services tech pour PME françaises — Automatisation, Dev, Cybersécurité, Data.
            </p>
            <p className="text-brand-blue text-sm font-medium mt-2">On forme. Vous scalez.</p>
          </div>

          <div className="grid grid-cols-3 gap-8">
            {FOOTER_COLUMNS.map(({ title, links }) => (
              <div key={title}>
                <p className="text-xs font-medium tracking-widest uppercase text-brand-subtle mb-4">
                  {title}
                </p>
                <ul className="flex flex-col gap-2">
                  {links.map(({ label, href }) => (
                    <li key={label}>
                      <a
                        href={href}
                        onClick={(e) => handleNavClick(e, href)}
                        className="text-brand-muted text-sm hover:text-white transition-colors duration-200"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-brand-border flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-brand-subtle text-xs">
            © 2025 Skalable. Tous droits réservés.
          </p>
          <div className="flex items-center gap-4 text-brand-subtle text-xs">
            <span>France — Données hébergées en Europe</span>
            <a
              href="https://www.linkedin.com/company/skalable-formation"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
