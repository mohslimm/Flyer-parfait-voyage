import { memo, useState, useCallback } from 'react'
import { Navigation } from '@/components/modules/Navigation'
import { Hero } from '@/components/modules/Hero'
import { SolutionsSection } from '@/components/modules/SolutionsSection'
import { ArabicLiveDemo } from '@/components/modules/ArabicLiveDemo'
import { PricingSection } from '@/components/modules/PricingSection'
import { ExtensionsCatalog } from '@/components/modules/ExtensionsCatalog'
import { RoiSection } from '@/components/modules/RoiSection'
import { ProcessSection } from '@/components/modules/ProcessSection'
import { ContactFooter } from '@/components/modules/ContactFooter'
import { FlyerDocumentView } from '@/components/modules/FlyerDocumentView'
import { DemoModal } from '@/components/modules/DemoModal'

export const App = memo(() => {
  const [activeView, setActiveView] = useState<'interactive' | 'flyer'>('interactive')
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false)

  const handleOpenPdf = useCallback(() => {
    // Open or download the official Stepping Stones flyer PDF
    window.open('/flyer.pdf', '_blank')
  }, [])

  const handleScrollToDemo = useCallback(() => {
    const el = document.getElementById('demo')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }, [])

  const handleScrollToPricing = useCallback(() => {
    const el = document.getElementById('tarifs')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <div className="min-h-screen bg-[#060610] text-[#f0ede8] selection:bg-[#c5a059] selection:text-[#141208]">
      {/* Top Navigation */}
      <Navigation
        activeView={activeView}
        onViewChange={setActiveView}
        onOpenPdf={handleOpenPdf}
      />

      {/* Main Content Area */}
      <main>
        {activeView === 'interactive' ? (
          <>
            <Hero
              onScrollToDemo={handleScrollToDemo}
              onScrollToPricing={handleScrollToPricing}
              onOpenPdf={handleOpenPdf}
            />
            <SolutionsSection />
            <ArabicLiveDemo onOpenDemoModal={() => setIsDemoModalOpen(true)} />
            <PricingSection />
            <ExtensionsCatalog />
            <RoiSection />
            <ProcessSection />
          </>
        ) : (
          <FlyerDocumentView onOpenPdf={handleOpenPdf} />
        )}
      </main>

      {/* Footer */}
      <ContactFooter />

      {/* Interactive Modal */}
      <DemoModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
      />
    </div>
  )
})

App.displayName = 'App'
