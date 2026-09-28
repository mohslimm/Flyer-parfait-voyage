import { memo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BRAND } from '@/lib/constants'
import { Button } from '@/components/ui/Button'
import { FileText, Sparkles, Download, MessageSquare } from 'lucide-react'

interface NavigationProps {
  activeView: 'interactive' | 'flyer'
  onViewChange: (view: 'interactive' | 'flyer') => void
  onOpenPdf: () => void
}

const NAME_HOVER_VARIANTS = {
  hidden: { opacity: 0, x: -14 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const } },
  exit: { opacity: 0, x: -8, transition: { duration: 0.22 } },
}

export const Navigation = memo<NavigationProps>(({ activeView, onViewChange, onOpenPdf }) => {
  const [hovered, setHovered] = useState(false)

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[rgba(6,6,16,0.85)] border-b border-[rgba(255,255,255,0.07)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo + Brand name animee */}
        <div
          className="flex items-center gap-3 cursor-pointer relative"
          onClick={() => onViewChange('interactive')}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <motion.img
            src="/emblem-stepping-stones.png"
            alt="Stepping Stones Emblem"
            className="h-10 sm:h-11 w-auto object-contain flex-shrink-0"
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.3 }}
          />

          {/* Animation intro 1x au chargement puis disparait */}
          <motion.span
            className="font-display text-2xl sm:text-3xl font-normal tracking-wide text-[#f0ede8] whitespace-nowrap overflow-hidden pointer-events-none"
            initial={{ opacity: 0, maxWidth: '0px' }}
            animate={{ opacity: [0, 1, 1, 0], maxWidth: ['0px', '260px', '260px', '0px'] }}
            transition={{ duration: 3.0, times: [0, 0.15, 0.72, 1], ease: 'easeInOut', delay: 0.6 }}
          >
            Stepping Stones
          </motion.span>

          {/* Hover reveal */}
          <AnimatePresence mode="wait">
            {hovered && (
              <motion.span
                key="nav-hover-name"
                variants={NAME_HOVER_VARIANTS}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="font-display text-2xl sm:text-3xl font-normal tracking-wide text-[#f0ede8] whitespace-nowrap overflow-hidden absolute left-[52px] sm:left-[58px]"
              >
                Stepping Stones
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* View Switcher Pill */}
        <div className="hidden md:flex items-center bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.08)] rounded-full p-1 shadow-inner">
          <button
            onClick={() => onViewChange('interactive')}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs uppercase tracking-wider font-medium transition-all ${
              activeView === 'interactive'
                ? 'bg-gradient-to-r from-[#B8924A] to-[#c5a059] text-[#141208] font-bold shadow-md'
                : 'text-[rgba(240,237,232,0.65)] hover:text-[#f0ede8]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Vue Interactive</span>
          </button>
          <button
            onClick={() => onViewChange('flyer')}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs uppercase tracking-wider font-medium transition-all ${
              activeView === 'flyer'
                ? 'bg-gradient-to-r from-[#B8924A] to-[#c5a059] text-[#141208] font-bold shadow-md'
                : 'text-[rgba(240,237,232,0.65)] hover:text-[#f0ede8]'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Flyer Officiel (5 Pages)</span>
          </button>
        </div>

        {/* Action CTAs */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={onOpenPdf}
            icon={<Download className="w-3.5 h-3.5 text-[#c5a059]" />}
            className="hidden sm:inline-flex"
          >
            Télécharger PDF
          </Button>
          <a
            href={`https://wa.me/${BRAND.whatsappRaw}?text=${encodeURIComponent('Bonjour Mohamed Slimani, je vous contacte suite à la découverte de votre offre Stepping Stones pour agence de voyage.')}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="gold" size="sm" icon={<MessageSquare className="w-3.5 h-3.5" />}>
              WhatsApp
            </Button>
          </a>
        </div>
      </div>

      {/* Mobile Switcher Bar */}
      <div className="md:hidden flex border-t border-[rgba(255,255,255,0.06)] bg-[rgba(10,10,20,0.95)]">
        <button
          onClick={() => onViewChange('interactive')}
          className={`flex-1 py-2.5 text-center text-xs uppercase tracking-wider font-medium border-b-2 transition-all ${
            activeView === 'interactive'
              ? 'border-[#c5a059] text-[#e8c77a]'
              : 'border-transparent text-[rgba(240,237,232,0.5)]'
          }`}
        >
          Vue Interactive
        </button>
        <button
          onClick={() => onViewChange('flyer')}
          className={`flex-1 py-2.5 text-center text-xs uppercase tracking-wider font-medium border-b-2 transition-all ${
            activeView === 'flyer'
              ? 'border-[#c5a059] text-[#e8c77a]'
              : 'border-transparent text-[rgba(240,237,232,0.5)]'
          }`}
        >
          Flyer 5 Pages
        </button>
      </div>
    </header>
  )
})

Navigation.displayName = 'Navigation'
