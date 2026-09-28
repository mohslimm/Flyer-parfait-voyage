import { memo } from 'react'
import { motion } from 'framer-motion'
import { CORE_SERVICES } from '@/lib/constants'
import { fadeInUp, containerVariants, cardHover } from '@/lib/variants'
import { 
  Sparkles, 
  Search, 
  Smartphone, 
  BarChart3, 
  Plane, 
  ShieldCheck 
} from 'lucide-react'

const ICON_MAP = {
  Sparkles,
  Search,
  Smartphone,
  BarChart3,
  Plane,
  ShieldCheck,
}

export const SolutionsSection = memo(() => {
  return (
    <section id="solutions" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#c5a059] mb-3">
            SOLUTIONS SUR-MESURE
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-[#f0ede8] font-display">
            Une Ingénierie Dédiée à <span className="italic">Votre Croissance</span>
          </h2>
        </div>

        {/* 6 Grid Cards */}
        <motion.div
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {CORE_SERVICES.map((service) => {
            const IconComponent = ICON_MAP[service.icon as keyof typeof ICON_MAP] || Sparkles
            return (
              <motion.div
                key={service.id}
                variants={fadeInUp}
                whileHover={cardHover.hover}
                className="group relative p-8 rounded-xl bg-[rgba(255,255,255,0.035)] border border-[rgba(255,255,255,0.07)] hover:border-[rgba(197,160,89,0.35)] transition-all duration-300 backdrop-blur-sm"
              >
                {/* Glow on hover */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[rgba(197,160,89,0.08)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                {/* Icon */}
                <div className="w-12 h-12 rounded-lg bg-[rgba(197,160,89,0.1)] border border-[rgba(197,160,89,0.2)] flex items-center justify-center text-[#c5a059] mb-6 group-hover:scale-110 group-hover:border-[#c5a059] transition-all duration-300">
                  <IconComponent className="w-6 h-6" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-medium text-[#f0ede8] font-display mb-3 group-hover:text-[#e8c77a] transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-[rgba(240,237,232,0.65)] leading-relaxed font-light">
                  {service.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
})

SolutionsSection.displayName = 'SolutionsSection'
