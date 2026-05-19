import { motion } from 'framer-motion'
import { Zap, Target, TrendingUp, Award } from 'lucide-react'
import SectionHeader from '../ui/SectionHeader'

const ARGUMENTS = [
  {
    icon: Zap,
    titre: '100% pratique',
    texte: "Pas de théorie inutile. Vous repartez avec des outils opérationnels et un plan d'action applicable dès le lendemain matin.",
  },
  {
    icon: Target,
    titre: 'Adapté à votre secteur',
    texte: "Chaque formation est personnalisée avec vos cas métier réels. Pas de slides génériques — vos vrais problèmes, vos vraies solutions.",
  },
  {
    icon: TrendingUp,
    titre: 'ROI immédiat',
    texte: "Nos clients récupèrent l'investissement en moins d'une semaine. Les gains de temps se mesurent dès la première utilisation.",
  },
  {
    icon: Award,
    titre: 'Experts terrain',
    texte: "Notre équipe pratique au quotidien ce qu'elle enseigne. Pas de consultants généralistes — des experts actifs dans leurs domaines.",
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function Pourquoi() {
  return (
    <div className="py-24 md:py-32 bg-brand-surface/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <SectionHeader
            surtitle="POURQUOI NOUS"
            title="La différence Skalable"
          />
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-2 gap-6"
        >
          {ARGUMENTS.map(({ icon: Icon, titre, texte }) => (
            <motion.div
              key={titre}
              variants={item}
              className="bg-brand-surface border border-brand-border rounded-2xl p-8 hover:border-brand-blue/40 transition-colors duration-300"
            >
              <div className="w-10 h-10 bg-brand-blue/10 rounded-lg flex items-center justify-center mb-5">
                <Icon size={20} className="text-brand-blue" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{titre}</h3>
              <p className="text-brand-muted text-sm leading-relaxed">{texte}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
