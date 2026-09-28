import { memo, useState } from 'react'
import { motion } from 'framer-motion'
import { BRAND, PRICING_TIERS } from '@/lib/constants'
import { fadeInUp, containerVariants } from '@/lib/variants'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Check, MessageSquare } from 'lucide-react'

export const PricingSection = memo(() => {
  const [selectedPlan, setSelectedPlan] = useState<string>('agence-pro')

  return (
    <section id="tarifs" className="py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Technology comparison intro */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#c5a059] mb-3">
            TECHNOLOGIE EXCLUSIVE VS SOLUTIONS STANDARDS
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-[#f0ede8] font-display mb-5">
            L'Architecture Sur-Mesure de <span className="italic">Stepping Stones</span>
          </h2>
          <p className="text-sm sm:text-base text-[rgba(240,237,232,0.65)] font-light leading-relaxed">
            Oubliez les plateformes génériques lentes et vulnérables. Nos architectures applicatives agissent comme de véritables moteurs de performance haut de gamme pour sécuriser votre investissement.
          </p>
        </div>

        {/* Pricing Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#c5a059] mb-2">
            TARIFS DE LANCEMENT ALGÉRIE
          </p>
          <h3 className="text-2xl sm:text-3xl font-light text-[#f0ede8] font-display">
            Nos Formules d'Accompagnement Privilégiées
          </h3>
        </div>

        {/* 3 Columns Grid */}
        <motion.div
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch"
        >
          {PRICING_TIERS.map((tier) => {
            const isFeatured = tier.isRecommended
            const isSelected = selectedPlan === tier.id

            return (
              <motion.div
                key={tier.id}
                variants={fadeInUp}
                onClick={() => setSelectedPlan(tier.id)}
                className={`relative rounded-2xl p-8 flex flex-col justify-between transition-all duration-300 cursor-pointer ${
                  isFeatured
                    ? 'bg-gradient-to-b from-[rgba(25,22,38,0.9)] via-[rgba(15,15,28,0.95)] to-[rgba(10,10,20,0.98)] border-2 border-[#c5a059] shadow-[0_20px_60px_rgba(197,160,89,0.18)] lg:-translate-y-3'
                    : isSelected
                    ? 'bg-[rgba(255,255,255,0.05)] border-2 border-[rgba(197,160,89,0.5)] shadow-lg'
                    : 'bg-[rgba(255,255,255,0.025)] border border-[rgba(255,255,255,0.08)] hover:border-[rgba(197,160,89,0.3)] shadow-lg'
                }`}
              >
                {/* Featured Badge */}
                {tier.topBadge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <Badge variant="pill" className="px-4 py-1 text-[11px]">
                      {tier.topBadge}
                    </Badge>
                  </div>
                )}

                <div>
                  {/* Tier Title */}
                  <div className="text-xl sm:text-2xl font-semibold text-[#f0ede8] font-display mb-1">
                    {tier.title}
                  </div>
                  <p className="text-xs text-[rgba(240,237,232,0.55)] font-light mb-6">
                    {tier.subtitle}
                  </p>

                  {/* Price */}
                  <div className="mb-4">
                    <div className="text-sm line-through text-[rgba(240,237,232,0.4)] font-mono">
                      {tier.oldPrice}
                    </div>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-4xl sm:text-5xl font-bold font-display text-[#c5a059] tracking-tight">
                        {tier.price.split(' ')[0]}
                      </span>
                      <span className="text-lg font-light text-[rgba(240,237,232,0.7)]">
                        DA
                      </span>
                    </div>
                  </div>

                  {/* Sub-badge */}
                  <div className="mb-8">
                    <Badge variant="gold" className="text-[9px]">
                      {tier.badge}
                    </Badge>
                  </div>

                  {/* Features List */}
                  <ul className="space-y-3.5 mb-8">
                    {tier.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-3 text-sm text-[rgba(240,237,232,0.85)] font-light leading-snug">
                        <div className="w-4 h-4 rounded-full bg-[rgba(197,160,89,0.15)] text-[#e8c77a] flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-2.5 h-2.5" />
                        </div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* WhatsApp Action Button */}
                <div className="pt-4 border-t border-[rgba(255,255,255,0.06)]">
                  <a
                    href={`https://wa.me/${BRAND.whatsappRaw}?text=${encodeURIComponent(`Bonjour Mohamed Slimani, je souhaite retenir la formule "${tier.title}" (${tier.price}) pour mon agence de voyage.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full"
                  >
                    <Button
                      variant={isFeatured ? 'gold' : 'surface'}
                      size="md"
                      className="w-full"
                      icon={<MessageSquare className="w-3.5 h-3.5" />}
                    >
                      Sélectionner cette Formule
                    </Button>
                  </a>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
})

PricingSection.displayName = 'PricingSection'
