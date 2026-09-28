import { memo } from 'react'
import { motion } from 'framer-motion'
import { BRAND, METRICS } from '@/lib/constants'
import { fadeInUp, containerVariants } from '@/lib/variants'
import { Button } from '@/components/ui/Button'
import { ArrowRight, Smartphone, Download, Sparkles } from 'lucide-react'

interface HeroProps {
  onScrollToDemo: () => void
  onScrollToPricing: () => void
  onOpenPdf: () => void
}

export const Hero = memo<HeroProps>(({
  onScrollToDemo,
  onScrollToPricing,
  onOpenPdf,
}) => {
  return (
    <section className="relative pt-16 pb-24 md:pt-24 md:pb-32 overflow-hidden">
      {/* Subtle Gold Ambient Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,rgba(197,160,89,0.08)_0%,transparent_70%)] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="initial"
          animate="animate"
          className="text-center max-w-4xl mx-auto"
        >
          {/* Eyebrow */}
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[rgba(197,160,89,0.08)] border border-[rgba(197,160,89,0.25)] text-[#e8c77a] text-[11px] uppercase tracking-[0.25em] font-medium mb-8">
            <Sparkles className="w-3 h-3 text-[#c5a059]" />
            <span>{BRAND.subtitle}</span>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            variants={fadeInUp}
            className="text-4xl sm:text-6xl lg:text-7xl font-light text-[#f0ede8] tracking-tight leading-[1.12] mb-6 font-display"
          >
            Votre agence de voyage <br className="hidden sm:inline" />
            mérite une présence <br />
            <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#D4B57A] via-[#c5a059] to-[#e8c77a]">
              digitale d'exception.
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeInUp}
            className="text-base sm:text-lg text-[rgba(240,237,232,0.7)] font-light max-w-2xl mx-auto leading-relaxed mb-10"
          >
            {BRAND.description}
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 mb-16"
          >
            <Button
              variant="gold"
              size="lg"
              onClick={onScrollToPricing}
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Découvrir les Formules
            </Button>
            <Button
              variant="surface"
              size="lg"
              onClick={onScrollToDemo}
              icon={<Smartphone className="w-4 h-4 text-[#c5a059]" />}
            >
              Tester la Démo Directe
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={onOpenPdf}
              icon={<Download className="w-4 h-4" />}
            >
              PDF Officiel
            </Button>
          </motion.div>

          {/* Metrics Bar */}
          <motion.div
            variants={fadeInUp}
            className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[rgba(255,255,255,0.07)] border border-[rgba(255,255,255,0.08)] rounded-2xl overflow-hidden shadow-2xl backdrop-blur-sm"
          >
            {METRICS.map((metric, idx) => (
              <div
                key={idx}
                className="bg-[rgba(10,10,20,0.75)] hover:bg-[rgba(20,20,42,0.85)] p-6 sm:p-8 transition-colors duration-300"
              >
                <div className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#c5a059] tracking-tight mb-1">
                  {metric.value}
                </div>
                <div className="text-[10px] sm:text-xs uppercase tracking-[0.2em] font-medium text-[rgba(240,237,232,0.5)]">
                  {metric.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
})

Hero.displayName = 'Hero'
