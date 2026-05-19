import { motion } from 'framer-motion'

export default function SectionHeader({ surtitle, title, subtitle, center = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.5 }}
      className={center ? 'text-center' : ''}
    >
      {surtitle && (
        <p className="text-xs font-medium tracking-widest uppercase text-brand-blue mb-4">
          {surtitle}
        </p>
      )}
      <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-white mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className={`text-brand-muted leading-relaxed text-lg ${center ? 'max-w-2xl mx-auto' : 'max-w-2xl'}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
