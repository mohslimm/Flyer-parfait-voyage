import { memo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FLYER_PAGES } from '@/lib/constants'
import { Button } from '@/components/ui/Button'
import { Download, Printer, ChevronLeft, ChevronRight } from 'lucide-react'

interface FlyerDocumentViewProps {
  onOpenPdf: () => void
}

export const FlyerDocumentView = memo<FlyerDocumentViewProps>(({ onOpenPdf }) => {
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [viewMode, setViewMode] = useState<'single' | 'all'>('single')

  const handlePrint = () => {
    window.print()
  }

  return (
    <section className="py-12 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* View Controls Toolbar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-xl bg-[rgba(255,255,255,0.035)] border border-[rgba(255,255,255,0.08)] mb-8 backdrop-blur-md">
        <div>
          <h2 className="text-xl sm:text-2xl font-light text-[#f0ede8] font-display">
            Flyer Officiel Stepping Stones <span className="text-[#c5a059]">(5 Pages)</span>
          </h2>
          <p className="text-xs text-[rgba(240,237,232,0.5)]">
            Format A4 éditorial haute définition — Conforme au document officiel
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Mode Switcher */}
          <div className="flex bg-[rgba(255,255,255,0.06)] rounded-lg p-1 border border-[rgba(255,255,255,0.08)]">
            <button
              onClick={() => setViewMode('single')}
              className={`px-3 py-1.5 rounded text-xs font-medium transition-all ${
                viewMode === 'single'
                  ? 'bg-[#c5a059] text-[#141208] font-semibold'
                  : 'text-[rgba(240,237,232,0.6)] hover:text-white'
              }`}
            >
              Page par Page
            </button>
            <button
              onClick={() => setViewMode('all')}
              className={`px-3 py-1.5 rounded text-xs font-medium transition-all ${
                viewMode === 'all'
                  ? 'bg-[#c5a059] text-[#141208] font-semibold'
                  : 'text-[rgba(240,237,232,0.6)] hover:text-white'
              }`}
            >
              Toutes les Pages
            </button>
          </div>

          <Button
            variant="surface"
            size="sm"
            onClick={handlePrint}
            icon={<Printer className="w-3.5 h-3.5" />}
          >
            Imprimer
          </Button>

          <Button
            variant="gold"
            size="sm"
            onClick={onOpenPdf}
            icon={<Download className="w-3.5 h-3.5" />}
          >
            PDF Original
          </Button>
        </div>
      </div>

      {/* Single Page View */}
      {viewMode === 'single' ? (
        <div className="flex flex-col items-center">
          {/* Main Active Page Frame */}
          <div className="relative max-w-3xl w-full bg-white rounded-xl shadow-[0_25px_70px_rgba(0,0,0,0.6)] overflow-hidden border border-[rgba(197,160,89,0.3)]">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentPage}
                src={`/pages/page-${currentPage}.png`}
                alt={`Page ${currentPage} du Flyer`}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="w-full h-auto object-contain block"
              />
            </AnimatePresence>
          </div>

          {/* Page Navigation Controls */}
          <div className="flex items-center gap-4 mt-6">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-full bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.1)] text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#c5a059] hover:text-[#120f04] transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <span className="text-sm font-medium tracking-wider text-[#e8c77a]">
              Page {currentPage} / 5
            </span>

            <button
              onClick={() => setCurrentPage((p) => Math.min(5, p + 1))}
              disabled={currentPage === 5}
              className="p-2 rounded-full bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.1)] text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#c5a059] hover:text-[#120f04] transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Thumbnail Bar */}
          <div className="grid grid-cols-5 gap-3 max-w-2xl w-full mt-6">
            {FLYER_PAGES.map((page) => (
              <button
                key={page.id}
                onClick={() => setCurrentPage(page.id)}
                className={`relative rounded-lg overflow-hidden border-2 transition-all p-1 bg-white/5 ${
                  currentPage === page.id
                    ? 'border-[#c5a059] scale-105 shadow-[0_0_15px_rgba(197,160,89,0.4)]'
                    : 'border-[rgba(255,255,255,0.1)] opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={`/pages/page-${page.id}.png`}
                  alt={page.title}
                  className="w-full h-auto object-cover rounded"
                />
                <span className="block text-[10px] text-center text-[rgba(240,237,232,0.8)] mt-1 font-mono">
                  p.{page.id}
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        /* All Pages Stack View */
        <div className="space-y-12 max-w-4xl mx-auto">
          {FLYER_PAGES.map((page) => (
            <div
              key={page.id}
              className="bg-white rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.5)] overflow-hidden border border-[rgba(197,160,89,0.3)] relative"
            >
              <div className="absolute top-4 left-4 z-10 bg-[#060610]/80 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-semibold text-[#e8c77a] border border-[#c5a059]/40">
                Page {page.id} / 5 · {page.title}
              </div>
              <img
                src={`/pages/page-${page.id}.png`}
                alt={`Page ${page.id} du Flyer`}
                className="w-full h-auto object-contain block"
              />
            </div>
          ))}
        </div>
      )}
    </section>
  )
})

FlyerDocumentView.displayName = 'FlyerDocumentView'
