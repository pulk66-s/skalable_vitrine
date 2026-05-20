import { motion } from 'framer-motion'
import { Check, MapPin, Linkedin } from 'lucide-react'
import SectionHeader from '../ui/SectionHeader'

const CREDIBILITE = [
  'Équipe pluridisciplinaire (dev, data, cyber, pédagogie)',
  'Interventions en France entière',
  'Présentiel ou distanciel selon vos besoins',
  'Entreprise française, données hébergées en Europe',
]

export default function APropos() {
  return (
    <div className="py-24 md:py-32 bg-brand-surface/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="flex justify-center lg:justify-start"
          >
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl bg-brand-surface border border-brand-border flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 rounded-full bg-brand-blue/20 border-2 border-brand-blue/40 flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl font-semibold text-brand-blue">SK</span>
                  </div>
                  <p className="text-white font-semibold">Skalable</p>
                  <p className="text-brand-muted text-sm mt-1">Équipe Tech</p>
                  <div className="flex items-center justify-center gap-1.5 mt-2 text-brand-subtle text-xs">
                    <MapPin size={11} />
                    <span>France entière</span>
                  </div>
                </div>
              </div>
              <div
                className="absolute -bottom-3 -right-3 w-full h-full rounded-2xl border border-brand-blue/20 -z-10"
                aria-hidden="true"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-xs font-medium tracking-widest uppercase text-brand-blue mb-4">
              À PROPOS
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-white mb-6">
              Qui sommes-nous ?
            </h2>

            <div className="space-y-4 text-brand-muted leading-relaxed mb-8">
              <p>
                Skalable est une équipe d'experts tech pluridisciplinaires convaincus que la transformation digitale ne devrait pas être réservée aux grandes entreprises.
              </p>
              <p>
                Nous intervenons auprès des TPE et PME françaises pour former leurs équipes, automatiser leurs processus et développer les outils qui font vraiment la différence sur le terrain.
              </p>
              <p>
                Pas de jargon inutile. Pas de théorie déconnectée. Juste des solutions concrètes, applicables dès le lendemain.
              </p>
            </div>

            <ul className="flex flex-col gap-3 mb-8">
              {CREDIBILITE.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check size={16} className="text-brand-blue mt-0.5 flex-shrink-0" />
                  <span className="text-brand-muted text-sm">{item}</span>
                </li>
              ))}
            </ul>

            <a
              href="https://linkedin.com/company/skalable-formation"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-brand-blue text-sm font-medium hover:text-brand-blue-light transition-colors"
            >
              <Linkedin size={16} />
              Nous suivre sur LinkedIn
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
