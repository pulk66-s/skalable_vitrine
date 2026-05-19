import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { Mail, MapPin, Monitor, Send, CheckCircle } from 'lucide-react'
import SectionHeader from '../ui/SectionHeader'

const THEMATIQUES = [
  'Automatisation',
  'Développement',
  'Cybersécurité',
  'Data',
  'Parcours sur mesure',
  'Pas encore décidé',
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [audience, setAudience] = useState('entreprise')
  const { register, handleSubmit, formState: { errors } } = useForm()

  const onSubmit = (data) => {
    const mailto = audience === 'entreprise' ? 'entreprise@skalable.fr' : 'formation@skalable.fr'
    const subject = encodeURIComponent(`Demande de formation — ${data.entreprise}`)
    const body = encodeURIComponent(
      `Nom: ${data.nom}\n${audience === 'entreprise' ? 'Entreprise' : 'Poste'}: ${data.entreprise}\nEmail: ${data.email}\nTéléphone: ${data.telephone || 'Non renseigné'}\nThématique: ${data.thematique}\n\nContexte:\n${data.message || 'Non renseigné'}`
    )
    window.location.href = `mailto:${mailto}?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  return (
    <div className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <SectionHeader
            surtitle="CONTACT"
            title="Parlons de votre projet"
            subtitle="Premier échange gratuit de 30 minutes. On identifie ensemble les 3 quick wins les plus impactants pour votre équipe."
          />
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-16 bg-brand-surface border border-brand-border rounded-2xl">
                <CheckCircle size={48} className="text-brand-blue mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Demande envoyée</h3>
                <p className="text-brand-muted">Votre demande a bien été envoyée. Nous vous répondrons sous 24h.</p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-brand-surface border border-brand-border rounded-2xl p-8 space-y-5"
              >
                <div className="flex gap-2 p-1 bg-brand-bg border border-brand-border rounded-xl">
                  <button
                    type="button"
                    onClick={() => setAudience('entreprise')}
                    className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 ${
                      audience === 'entreprise' ? 'bg-brand-blue text-white' : 'text-brand-muted hover:text-white'
                    }`}
                  >
                    Une entreprise
                  </button>
                  <button
                    type="button"
                    onClick={() => setAudience('particulier')}
                    className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 ${
                      audience === 'particulier' ? 'bg-brand-blue text-white' : 'text-brand-muted hover:text-white'
                    }`}
                  >
                    Un particulier
                  </button>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-brand-muted mb-1.5">
                      Votre nom complet <span className="text-brand-blue">*</span>
                    </label>
                    <input
                      {...register('nom', { required: true })}
                      className={`w-full bg-brand-bg border rounded-lg px-4 py-2.5 text-white text-sm placeholder:text-brand-subtle focus:outline-none focus:ring-1 focus:ring-brand-blue transition-colors ${
                        errors.nom ? 'border-red-500' : 'border-brand-border focus:border-brand-blue'
                      }`}
                      placeholder="Votre prénom et nom"
                    />
                    {errors.nom && <p className="text-red-400 text-xs mt-1">Champ requis</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-muted mb-1.5">
                      {audience === 'entreprise' ? 'Nom de votre entreprise' : 'Votre poste actuel'}{' '}
                      <span className="text-brand-blue">*</span>
                    </label>
                    <input
                      {...register('entreprise', { required: true })}
                      className={`w-full bg-brand-bg border rounded-lg px-4 py-2.5 text-white text-sm placeholder:text-brand-subtle focus:outline-none focus:ring-1 focus:ring-brand-blue transition-colors ${
                        errors.entreprise ? 'border-red-500' : 'border-brand-border focus:border-brand-blue'
                      }`}
                      placeholder={audience === 'entreprise' ? 'Acme Corp' : 'Ex : Responsable marketing'}
                    />
                    {errors.entreprise && <p className="text-red-400 text-xs mt-1">Champ requis</p>}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-brand-muted mb-1.5">
                      Email professionnel <span className="text-brand-blue">*</span>
                    </label>
                    <input
                      {...register('email', { required: true, pattern: /^\S+@\S+\.\S+$/ })}
                      type="email"
                      className={`w-full bg-brand-bg border rounded-lg px-4 py-2.5 text-white text-sm placeholder:text-brand-subtle focus:outline-none focus:ring-1 focus:ring-brand-blue transition-colors ${
                        errors.email ? 'border-red-500' : 'border-brand-border focus:border-brand-blue'
                      }`}
                      placeholder="vous@entreprise.fr"
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1">Email invalide</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-muted mb-1.5">
                      Téléphone (optionnel)
                    </label>
                    <input
                      {...register('telephone')}
                      type="tel"
                      className="w-full bg-brand-bg border border-brand-border rounded-lg px-4 py-2.5 text-white text-sm placeholder:text-brand-subtle focus:outline-none focus:ring-1 focus:ring-brand-blue focus:border-brand-blue transition-colors"
                      placeholder="06 12 34 56 78"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-brand-muted mb-1.5">
                    Thématique d'intérêt <span className="text-brand-blue">*</span>
                  </label>
                  <select
                    {...register('thematique', { required: true })}
                    className={`w-full bg-brand-bg border rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue transition-colors appearance-none ${
                      errors.thematique ? 'border-red-500' : 'border-brand-border focus:border-brand-blue'
                    }`}
                  >
                    <option value="" className="bg-brand-bg text-brand-subtle">Sélectionnez une thématique</option>
                    {THEMATIQUES.map((t) => (
                      <option key={t} value={t} className="bg-brand-bg">{t}</option>
                    ))}
                  </select>
                  {errors.thematique && <p className="text-red-400 text-xs mt-1">Champ requis</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-brand-muted mb-1.5">
                    Décrivez votre contexte (optionnel)
                  </label>
                  <textarea
                    {...register('message')}
                    rows={4}
                    className="w-full bg-brand-bg border border-brand-border rounded-lg px-4 py-2.5 text-white text-sm placeholder:text-brand-subtle focus:outline-none focus:ring-1 focus:ring-brand-blue focus:border-brand-blue transition-colors resize-none"
                    placeholder="Dites-nous en quelques mots votre secteur, la taille de votre équipe, et ce que vous aimeriez améliorer..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3 bg-brand-blue text-white font-medium rounded-lg hover:bg-brand-blue-light transition-colors duration-200"
                >
                  <Send size={16} />
                  Envoyer notre demande
                </button>
              </form>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            <div className="bg-brand-surface border border-brand-border rounded-2xl p-6">
              <h3 className="text-base font-semibold text-white mb-5">Informations de contact</h3>
              <div className="flex flex-col gap-4">
                <a
                  href="mailto:contact@skalable.fr"
                  className="flex items-center gap-3 text-brand-muted hover:text-white transition-colors group"
                >
                  <div className="w-8 h-8 bg-brand-blue/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-brand-blue/20 transition-colors">
                    <Mail size={15} className="text-brand-blue" />
                  </div>
                  <span className="text-sm">contact@skalable.fr</span>
                </a>
                <div className="flex items-center gap-3 text-brand-muted">
                  <div className="w-8 h-8 bg-brand-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin size={15} className="text-brand-blue" />
                  </div>
                  <span className="text-sm">France entière</span>
                </div>
                <div className="flex items-center gap-3 text-brand-muted">
                  <div className="w-8 h-8 bg-brand-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Monitor size={15} className="text-brand-blue" />
                  </div>
                  <span className="text-sm">Présentiel ou distanciel</span>
                </div>
              </div>
            </div>

            <div className="bg-brand-surface border border-brand-blue/30 rounded-2xl p-6">
              <p className="text-xs font-medium tracking-widest uppercase text-brand-blue mb-3">
                Premier échange
              </p>
              <p className="text-white font-semibold mb-2">30 minutes offertes</p>
              <p className="text-brand-muted text-sm leading-relaxed">
                On identifie ensemble les 3 quick wins les plus impactants pour votre équipe. Sans engagement.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
