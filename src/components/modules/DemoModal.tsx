import { memo, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { BRAND } from '@/lib/constants'
import { X, Smartphone, ExternalLink } from 'lucide-react'

interface DemoModalProps {
  isOpen: boolean
  onClose: () => void
}

export const DemoModal = memo<DemoModalProps>(({ isOpen, onClose }) => {
  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-lg bg-[#0e0e1c] border border-[rgba(197,160,89,0.35)] rounded-2xl shadow-[0_25px_70px_rgba(0,0,0,0.8)] p-6 sm:p-8 z-10"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            aria-label="Fermer"
            className="absolute top-4 right-4 p-2 text-[rgba(240,237,232,0.6)] hover:text-white hover:bg-white/5 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Header */}
          <div className="text-center mb-6">
            <div className="w-12 h-12 rounded-full bg-[rgba(197,160,89,0.15)] text-[#c5a059] flex items-center justify-center mx-auto mb-4 border border-[rgba(197,160,89,0.3)]">
              <Smartphone className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-light font-display text-white mb-1" dir="rtl">
              العرض التوضيحي المباشر
            </h3>
            <p className="text-xs text-[rgba(240,237,232,0.6)]">
              Scannez le QR Code avec votre téléphone pour explorer l'interface de démonstration
            </p>
          </div>

          {/* QR Code Presentation */}
          <div className="p-5 bg-[rgba(255,255,255,0.03)] rounded-2xl max-w-xs mx-auto mb-6 border border-[rgba(197,160,89,0.4)] backdrop-blur-sm shadow-xl">
            <img
              src="/qr-demo.png"
              alt="QR Code Démo Agence"
              className="w-full h-auto object-contain mx-auto"
            />
          </div>

          <p className="text-xs text-center text-[rgba(240,237,232,0.7)] font-light leading-relaxed mb-6" dir="rtl">
            انغمس فورا في قلب واجهة وكالة سفر متميزة وشاملة وشاهد سرعة أدائها على هاتفك الذكي.
          </p>

          <div className="flex gap-3">
            <Button
              variant="outline"
              size="md"
              onClick={onClose}
              className="flex-1"
            >
              Fermer
            </Button>
            <a
              href={BRAND.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1"
            >
              <Button
                variant="gold"
                size="md"
                className="w-full"
                icon={<ExternalLink className="w-4 h-4" />}
              >
                Voir la Démo
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
})

DemoModal.displayName = 'DemoModal'
