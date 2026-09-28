import { memo } from 'react'
import { BRAND } from '@/lib/constants'
import { Button } from '@/components/ui/Button'
import { FileText, Sparkles, Download, MessageSquare } from 'lucide-react'

interface NavigationProps {
  activeView: 'interactive' | 'flyer'
  onViewChange: (view: 'interactive' | 'flyer') => void
  onOpenPdf: () => void
}

export const Navigation = memo<NavigationProps>(({
  activeView,
  onViewChange,
  onOpenPdf,
}) => {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[rgba(6,6,16,0.85)] border-b border-[rgba(255,255,255,0.07)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo and Brand */}
        <div className="flex items-center gap-3.5 cursor-pointer" onClick={() => onViewChange('interactive')}>
          <img
            src="/emblem-stepping-stones.png"
            alt="Stepping Stones Emblem"
            className="h-10 sm:h-11 w-auto object-contain"
          />
          <span className="font-display text-2xl sm:text-3xl font-normal tracking-wide text-[#f0ede8]">
            Stepping Stones
          </span>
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
            href={`https://wa.me/${BRAND.whatsappRaw}?text=${encodeURIComponent("Bonjour Mohamed Slimani, je vous contacte suite à la découverte de votre offre Stepping Stones pour agence de voyage.")}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              variant="gold"
              size="sm"
              icon={<MessageSquare className="w-3.5 h-3.5" />}
            >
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
