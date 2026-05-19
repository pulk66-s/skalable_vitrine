import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import SectionHeader from '../ui/SectionHeader'
import { TARIFS_ENTREPRISE } from '../../data/tarifs-entreprise'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

function TarifCard({ tarif }) {
  const handleScroll = () => {
    const el = document.getElementById('contact')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.div
      variants={item}
      className={`relative rounded-2xl p-8 flex flex-col transition-all duration-300 ${
        tarif.featured
          ? 'bg-brand-surface border-2 border-brand-blue glow-blue'
          : 'bg-brand-surface border border-brand-border hover:border-brand-blue/40'
      }`}
    >
      {tarif.featured && tarif.badge && (
        <span className="absolute -top-3 left-6 px-3 py-1 bg-brand-blue text-white text-xs font-medium rounded-full">
          {tarif.badge}
        </span>
      )}

      <div className="mb-6">
        <p className="text-xs font-medium tracking-widest uppercase text-brand-blue mb-1">{tarif.nom}</p>
        <h3 className="text-lg font-semibold text-white mb-1">{tarif.soustitre}</h3>
        <p className="text-3xl font-semibold text-white mt-4">{tarif.prix}</p>
        <p className="text-brand-subtle text-xs mt-1">{tarif.precision}</p>
        {tarif.duree && <p className="text-brand-subtle text-xs mt-0.5">{tarif.duree}</p>}
      </div>

      <div className="h-px bg-brand-border mb-6" />

      <ul className="flex flex-col gap-3 flex-grow mb-8">
        {tarif.items.map((it) => (
          <li key={it} className="flex items-start gap-3">
            <Check size={15} className="text-brand-blue mt-0.5 flex-shrink-0" />
            <span className="text-brand-muted text-sm">{it}</span>
          </li>
        ))}
      </ul>

      <button
        onClick={handleScroll}
        className={`w-full py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
          tarif.featured
            ? 'bg-brand-blue text-white hover:bg-brand-blue-light'
            : 'border border-brand-border text-brand-muted hover:border-brand-blue hover:text-brand-blue'
        }`}
      >
        {tarif.cta}
      </button>
    </motion.div>
  )
}

export default function TarifsEntreprise() {
  return (
    <div className="py-24 md:py-32 bg-brand-surface/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <SectionHeader
            surtitle="TARIFS ENTREPRISE"
            title="Par groupe, pas par personne"
            subtitle="Pour une équipe de 10, comptez moins de 90€ par collaborateur."
          />
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-3 gap-6"
        >
          {TARIFS_ENTREPRISE.map((tarif) => (
            <TarifCard key={tarif.id} tarif={tarif} />
          ))}
        </motion.div>
      </div>
    </div>
  )
}
