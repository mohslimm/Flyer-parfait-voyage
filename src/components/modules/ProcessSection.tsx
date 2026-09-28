import { memo } from 'react'
import { motion } from 'framer-motion'
import { DEPLOYMENT_PROCESS } from '@/lib/constants'
import { fadeInUp, containerVariants } from '@/lib/variants'

export const ProcessSection = memo(() => {
  return (
    <section className="py-20 md:py-28 relative border-t border-[rgba(255,255,255,0.06)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#c5a059] mb-3">
            MÉTHODOLOGIE D'EXÉCUTION
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-[#f0ede8] font-display">
            Notre Processus de <span className="italic">Déploiement Rigoureux</span>
          </h2>
        </div>

        <motion.div
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative"
        >
          {DEPLOYMENT_PROCESS.map((proc) => (
            <motion.div
              key={proc.step}
              variants={fadeInUp}
              className="relative p-7 rounded-xl bg-[rgba(255,255,255,0.025)] border border-[rgba(255,255,255,0.07)] hover:border-[rgba(197,160,89,0.3)] transition-all group"
            >
              <div className="w-10 h-10 rounded-full border border-[rgba(197,160,89,0.4)] text-[#c5a059] font-display text-lg font-bold flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-[#c5a059] group-hover:text-[#120f04] transition-all">
                {proc.step}
              </div>

              <h3 className="text-lg font-semibold text-[#f0ede8] font-display mb-2.5">
                {proc.name}
              </h3>

              <p className="text-xs sm:text-sm text-[rgba(240,237,232,0.6)] font-light leading-relaxed">
                {proc.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
})

ProcessSection.displayName = 'ProcessSection'
