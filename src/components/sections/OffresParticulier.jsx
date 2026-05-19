import { motion } from 'framer-motion'
import { Monitor, User, GraduationCap, Check, MapPin } from 'lucide-react'
import SectionHeader from '../ui/SectionHeader'
import { OFFRES_PARTICULIER } from '../../data/offres-particulier'

const ICON_MAP = { Monitor, User, GraduationCap }

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

function OffreCard({ offre }) {
  const Icon = ICON_MAP[offre.icon] || User

  const handleScroll = () => {
    const el = document.getElementById('contact')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.div
      variants={item}
      className={`relative rounded-2xl p-8 flex flex-col transition-all duration-300 group ${
        offre.featured
          ? 'bg-brand-surface border-2 border-brand-blue glow-blue'
          : 'bg-brand-surface border border-brand-border hover:border-brand-blue/50'
      }`}
    >
      {offre.badge && (
        <span className="absolute -top-3 left-6 px-3 py-1 bg-brand-blue text-white text-xs font-medium rounded-full">
          {offre.badge}
        </span>
      )}

      <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-6 ${
        offre.featured ? 'bg-brand-blue/20' : 'bg-brand-border/50'
      }`}>
        <Icon size={20} className={offre.featured ? 'text-brand-blue' : 'text-brand-muted'} />
      </div>

      <h3 className="text-xl font-semibold text-white mb-3">{offre.titre}</h3>
      <p className="text-brand-muted text-sm leading-relaxed mb-6">{offre.description}</p>

      <ul className="flex flex-col gap-2.5 mb-6 flex-grow">
        {offre.points.map((point) => (
          <li key={point} className="flex items-start gap-3">
            <Check size={16} className="text-brand-blue mt-0.5 flex-shrink-0" />
            <span className="text-brand-muted text-sm">{point}</span>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-2 mb-6 text-brand-subtle text-xs">
        <MapPin size={13} />
        <span>{offre.format}</span>
      </div>

      <button
        onClick={handleScroll}
        className={`w-full py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 ${
          offre.featured
            ? 'bg-brand-blue text-white hover:bg-brand-blue-light'
            : 'border border-brand-border text-brand-muted hover:border-brand-blue hover:text-brand-blue'
        }`}
      >
        En savoir plus
      </button>
    </motion.div>
  )
}

export default function OffresParticulier() {
  return (
    <div className="py-24 md:py-32 bg-brand-surface/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <SectionHeader
            surtitle="OFFRES PARTICULIER"
            title="Investissez dans vos compétences"
            subtitle="Des formations individuelles flexibles pour maîtriser les outils tech les plus recherchés."
          />
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-3 gap-6"
        >
          {OFFRES_PARTICULIER.map((offre) => (
            <OffreCard key={offre.id} offre={offre} />
          ))}
        </motion.div>
      </div>
    </div>
  )
}
