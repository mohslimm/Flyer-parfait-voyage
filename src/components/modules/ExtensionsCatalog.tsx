import { memo } from 'react'
import { motion } from 'framer-motion'
import { EXTENSIONS } from '@/lib/constants'
import { fadeInUp, containerVariants, cardHover } from '@/lib/variants'
import { 
  Bot, 
  CreditCard, 
  Smartphone, 
  MapPin, 
  Share2, 
  Headphones 
} from 'lucide-react'

const EXTENSION_ICONS = {
  Bot,
  CreditCard,
  Smartphone,
  MapPin,
  Share2,
  Headphones,
}

export const ExtensionsCatalog = memo(() => {
  return (
    <section id="extensions" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#c5a059] mb-3">
            POUR ALLER PLUS LOIN
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-[#f0ede8] font-display">
            Catalogue d'Extensions <span className="italic">Privilèges</span>
          </h2>
        </div>

        {/* 6 Grid Cards */}
        <motion.div
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {EXTENSIONS.map((ext) => {
            const IconComponent = EXTENSION_ICONS[ext.icon as keyof typeof EXTENSION_ICONS] || Bot
            return (
              <motion.div
                key={ext.id}
                variants={fadeInUp}
                whileHover={cardHover.hover}
                className="group p-7 rounded-xl bg-[rgba(15,15,28,0.7)] border border-[rgba(255,255,255,0.07)] hover:border-[rgba(197,160,89,0.35)] transition-all duration-300"
              >
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[rgba(197,160,89,0.12)] border border-[rgba(197,160,89,0.25)] flex items-center justify-center text-[#c5a059] group-hover:scale-105 transition-transform">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-semibold tracking-wider uppercase text-[#f0ede8] font-sans">
                    {ext.title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-[rgba(240,237,232,0.65)] font-light leading-relaxed">
                  {ext.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Footnote */}
        <p className="text-center text-xs text-[rgba(240,237,232,0.45)] italic mt-8">
          * Ces modules sont disponibles individuellement ou sous forme de "Pack Agence Digitale Complète" (sur devis).
        </p>
      </div>
    </section>
  )
})

ExtensionsCatalog.displayName = 'ExtensionsCatalog'
