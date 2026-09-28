import { memo } from 'react'
import { motion } from 'framer-motion'
import { INFRASTRUCTURE_FEES } from '@/lib/constants'
import { fadeInUp } from '@/lib/variants'
import { Clock, ShieldCheck, Info } from 'lucide-react'

export const RoiSection = memo(() => {
  return (
    <section className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#c5a059] mb-3">
            GESTION OPÉRATIONNELLE AVANCÉE
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-[#f0ede8] font-display">
            Rentabiliser Chaque <span className="italic">Point d'Entrée Client</span>
          </h2>
        </div>

        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Left Column: Arguments */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-8 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.07)]">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-[rgba(197,160,89,0.12)] text-[#c5a059] flex items-center justify-center">
                  <Clock className="w-4 h-4" />
                </div>
                <h3 className="text-lg font-semibold text-[#f0ede8] font-display">
                  Optimisation du temps de gestion
                </h3>
              </div>
              <p className="text-sm text-[rgba(240,237,232,0.7)] font-light leading-relaxed">
                En moyenne, nos plateformes automatisées font économiser plus de 2 heures quotidiennes de traitement manuel des messages Facebook et Instagram à vos agents en qualifiant instantanément les intentions réelles d'achat.
              </p>
            </div>

            <div className="p-8 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.07)]">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-[rgba(197,160,89,0.12)] text-[#c5a059] flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <h3 className="text-lg font-semibold text-[#f0ede8] font-display">
                  Établir une autorité de marché
                </h3>
              </div>
              <p className="text-sm text-[rgba(240,237,232,0.7)] font-light leading-relaxed">
                Une esthétique éditoriale soignée et des outils fluides rassurent instantanément les clients face à la concurrence et légitiment des paniers d'achats plus élevés pour vos séjours organisés.
              </p>
            </div>
          </div>

          {/* Right Column: Frais Techniques & Infrastructure Box */}
          <div className="lg:col-span-5 p-8 rounded-xl bg-[rgba(15,15,30,0.9)] border-2 border-[rgba(197,160,89,0.35)] shadow-xl">
            <h3 className="text-xl font-semibold text-[#f0ede8] font-display mb-6 flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#c5a059] shadow-[0_0_10px_#c5a059]" />
              Frais Techniques & Infrastructure
            </h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between py-3.5 border-b border-[rgba(255,255,255,0.08)]">
                <div className="text-sm text-[rgba(240,237,232,0.85)] font-light">
                  Hébergement & Domaine Pro ({INFRASTRUCTURE_FEES.hostingDomainPeriod})
                </div>
                <div className="text-base font-semibold text-[#c5a059] font-mono">
                  {INFRASTRUCTURE_FEES.hostingDomain}
                </div>
              </div>

              <div className="flex items-center justify-between py-3.5 border-b border-[rgba(255,255,255,0.08)]">
                <div className="text-sm text-[rgba(240,237,232,0.85)] font-light">
                  Maintenance & Sauvegardes ({INFRASTRUCTURE_FEES.maintenancePeriod})
                </div>
                <div className="text-base font-semibold text-[#c5a059] font-mono">
                  {INFRASTRUCTURE_FEES.maintenance}
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 rounded-lg bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] flex items-start gap-2.5">
              <Info className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
              <p className="text-xs text-[rgba(240,237,232,0.55)] italic leading-relaxed">
                * Note de transparence : {INFRASTRUCTURE_FEES.transparencyNote}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
})

RoiSection.displayName = 'RoiSection'
