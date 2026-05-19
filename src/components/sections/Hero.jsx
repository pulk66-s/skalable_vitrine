import { motion } from 'framer-motion'
import { ArrowRight, Building2, User } from 'lucide-react'

const STATS = [
  { value: '50+', label: 'Entreprises accompagnées' },
  { value: '200+', label: 'Particuliers formés' },
  { value: '4', label: "Domaines d'expertise" },
  { value: '100%', label: 'Applicable dès le lendemain' },
]

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: 'easeOut', delay },
})

function HeroIllustration() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="relative w-full max-w-sm mx-auto lg:max-w-none"
    >
      <svg viewBox="0 0 400 360" fill="none" className="w-full h-auto" aria-hidden="true">
        <circle cx="200" cy="180" r="60" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.3" />
        <circle cx="200" cy="180" r="110" stroke="#334155" strokeWidth="1" opacity="0.4" />

        {[
          { cx: 200, cy: 80 },
          { cx: 310, cy: 180 },
          { cx: 200, cy: 280 },
          { cx: 90, cy: 180 },
        ].map((line, i) => (
          <line key={`radial-${i}`} x1="200" y1="180" x2={line.cx} y2={line.cy} stroke="#334155" strokeWidth="1" />
        ))}

        <circle cx="200" cy="180" r="36" fill="#1E293B" stroke="#2563EB" strokeWidth="1.5" />
        <text x="200" y="175" textAnchor="middle" fill="#3B82F6" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">AI</text>
        <text x="200" y="189" textAnchor="middle" fill="#64748B" fontSize="8" fontFamily="Inter, sans-serif">CORE</text>

        {[
          { cx: 200, cy: 80, label: 'DEV', sub: 'Code' },
          { cx: 310, cy: 180, label: 'AUTO', sub: 'Workflows' },
          { cx: 200, cy: 280, label: 'CYBER', sub: 'Sécurité' },
          { cx: 90, cy: 180, label: 'FORM', sub: 'Formation' },
        ].map(({ cx, cy, label, sub }) => (
          <g key={label}>
            <circle cx={cx} cy={cy} r="28" fill="#1E293B" stroke="#334155" strokeWidth="1.5" />
            <text x={cx} y={cy - 4} textAnchor="middle" fill="#94A3B8" fontSize="9" fontWeight="600" fontFamily="Inter, sans-serif">{label}</text>
            <text x={cx} y={cy + 9} textAnchor="middle" fill="#64748B" fontSize="7" fontFamily="Inter, sans-serif">{sub}</text>
          </g>
        ))}

        {[
          { x1: 250, y1: 20, x2: 200, y2: 80 },
          { x1: 340, y1: 130, x2: 310, y2: 180 },
          { x1: 60, y1: 130, x2: 90, y2: 180 },
        ].map((line, i) => (
          <line key={i} {...line} stroke="#2563EB" strokeWidth="1" opacity="0.3" strokeDasharray="3 3" />
        ))}

        <rect x="2" y="310" width="9" height="40" rx="1.5" fill="#2563EB" opacity="0.35" />
        <rect x="14" y="295" width="9" height="55" rx="1.5" fill="#2563EB" opacity="0.55" />
        <rect x="26" y="275" width="9" height="75" rx="1.5" fill="#2563EB" opacity="0.75" />
        <rect x="38" y="255" width="9" height="95" rx="1.5" fill="#2563EB" />
        <rect x="50" y="245" width="9" height="105" rx="1.5" fill="#3B82F6" />
      </svg>
    </motion.div>
  )
}

export default function Hero() {
  const handleScroll = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      <div
        className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:32px_32px] opacity-20 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-blue/5 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <motion.div {...fadeUp(0)}>
              <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-brand-border text-brand-muted text-sm mb-8">
                Automatisation · Dev · Cybersécurité · Data
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.1)}
              className="text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.05] mb-6"
            >
              On forme.
              <br />
              <span className="text-brand-blue">Vous scalez.</span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.2)}
              className="text-lg text-brand-muted leading-relaxed mb-8 max-w-lg"
            >
              Des formations tech concrètes pour les entreprises qui veulent transformer leurs équipes et les particuliers qui veulent faire évoluer leur carrière.
            </motion.p>

            <motion.div {...fadeUp(0.3)} className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => handleScroll('entreprise')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand-blue text-white font-medium rounded-lg hover:bg-brand-blue-light transition-colors duration-200"
              >
                Voir nos formations
                <ArrowRight size={16} />
              </button>
              <button
                onClick={() => handleScroll('contact')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-brand-border text-white font-medium rounded-lg hover:border-brand-blue hover:text-brand-blue transition-colors duration-200"
              >
                Prendre RDV gratuit
              </button>
            </motion.div>

            <motion.div {...fadeUp(0.4)} className="grid grid-cols-2 gap-4 mt-8">
              <button
                onClick={() => handleScroll('entreprise')}
                className="relative p-5 bg-brand-surface border border-brand-border hover:border-brand-blue rounded-xl text-left transition-all duration-200 group"
              >
                <ArrowRight size={14} className="absolute top-4 right-4 text-brand-muted group-hover:text-brand-blue transition-colors" />
                <Building2 size={24} className="text-brand-blue mb-3" />
                <p className="text-white font-semibold text-sm mb-1">Vous êtes une entreprise</p>
                <p className="text-brand-muted text-xs leading-relaxed mb-3">
                  Formez vos équipes, automatisez vos processus, transformez votre PME.
                </p>
                <span className="inline-flex items-center text-xs text-brand-blue/80 border border-brand-blue/30 rounded-full px-2.5 py-0.5">
                  Tarifs par groupe
                </span>
              </button>

              <button
                onClick={() => handleScroll('particulier')}
                className="relative p-5 bg-brand-blue hover:bg-brand-blue-light rounded-xl text-left transition-all duration-200 group"
              >
                <ArrowRight size={14} className="absolute top-4 right-4 text-white/60 group-hover:text-white transition-colors" />
                <User size={24} className="text-white mb-3" />
                <p className="text-white font-semibold text-sm mb-1">Vous êtes un particulier</p>
                <p className="text-blue-100 text-xs leading-relaxed mb-3">
                  Montez en compétences, boostez votre carrière, maîtrisez les outils tech.
                </p>
                <span className="inline-flex items-center text-xs text-white border border-white/30 rounded-full px-2.5 py-0.5">
                  Présentiel ou distanciel
                </span>
              </button>
            </motion.div>
          </div>

          <div className="hidden lg:block">
            <HeroIllustration />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 lg:mt-20 pt-8 border-t border-brand-border"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map(({ value, label }) => (
              <div key={label}>
                <p className="text-3xl md:text-4xl font-semibold text-white">{value}</p>
                <p className="text-sm text-brand-muted mt-1 leading-snug">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
