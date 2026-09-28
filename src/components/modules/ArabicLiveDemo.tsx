import { memo } from 'react'
import { motion } from 'framer-motion'
import { fadeInUp } from '@/lib/variants'
import { Button } from '@/components/ui/Button'
import { Smartphone, ExternalLink, Sparkles } from 'lucide-react'

interface ArabicLiveDemoProps {
  onOpenDemoModal: () => void
}

export const ArabicLiveDemo = memo<ArabicLiveDemoProps>(({ onOpenDemoModal }) => {

  return (
    <section id="demo" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="relative rounded-2xl overflow-hidden border border-[rgba(197,160,89,0.3)] bg-[rgba(15,15,32,0.9)] shadow-2xl"
        >
          {/* Blurred Background Image from original banner */}
          <div
            className="absolute inset-0 bg-cover bg-center filter blur-md scale-105 opacity-25"
            style={{ backgroundImage: `url('/banner website.png')` }}
          />

          {/* Deep Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[rgba(6,6,16,0.92)] via-[rgba(10,10,24,0.85)] to-[rgba(6,6,16,0.95)]" />

          {/* Banner Content */}
          <div className="relative z-10 p-8 sm:p-14 lg:p-16 text-center max-w-4xl mx-auto flex flex-col items-center">
            {/* Arabic Main Callout */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[rgba(197,160,89,0.12)] border border-[rgba(197,160,89,0.3)] text-[#e8c77a] text-xs font-medium mb-6">
              <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" />
              <span className="tracking-wide">EXPÉRIENCE IMMERSIVE · تجربة تفاعلية مباشرة</span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-normal text-[#f0ede8] mb-4 tracking-tight" dir="rtl">
              جرب النظام مباشرة
            </h2>

            <p className="text-base sm:text-lg text-[rgba(240,237,232,0.85)] max-w-2xl leading-relaxed mb-4 font-light" dir="rtl">
              انغمس فوراً في قلب واجهة وكالة سفر متميزة وشاملة وشاهد سرعة أدائها على هاتفك الذكي.
            </p>

            <p className="font-display italic text-xl sm:text-2xl text-[#c5a059] mb-8" dir="rtl">
              اضرب طلة على المستقبل
            </p>

            {/* QR Code and Smartphone Mockup Frame */}
            <div
              className="relative group cursor-pointer my-4"
              onClick={onOpenDemoModal}
            >
              <div className="relative p-5 sm:p-6 rounded-2xl bg-[rgba(20,20,40,0.65)] border-2 border-[rgba(197,160,89,0.5)] backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.6)] group-hover:border-[#c5a059] group-hover:shadow-[0_0_30px_rgba(197,160,89,0.25)] group-hover:scale-105 transition-all duration-300">
                <img
                  src="/qr-demo.png"
                  alt="QR Code Démo Live"
                  className="w-44 h-44 sm:w-52 sm:h-52 object-contain"
                />
                <div className="absolute inset-0 rounded-2xl bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                  <span className="text-xs uppercase tracking-wider font-semibold text-white bg-[#14142a]/90 px-3 py-1.5 rounded-full border border-[#c5a059]">
                    Aperçu Direct
                  </span>
                </div>
              </div>
            </div>

            {/* Instruction Badge */}
            <div className="mt-6 flex flex-col sm:flex-row items-center gap-4">
              <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.12)] text-[#f0ede8] text-xs sm:text-sm font-light">
                <Smartphone className="w-4 h-4 text-[#c5a059]" />
                <span dir="rtl">افتح الكاميرا وقم بالمسح الضوئي لتجربة العرض التوضيحي المباشر</span>
              </div>

              <Button
                variant="gold"
                size="sm"
                onClick={onOpenDemoModal}
                icon={<ExternalLink className="w-3.5 h-3.5" />}
              >
                Tester sur cet écran
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
})

ArabicLiveDemo.displayName = 'ArabicLiveDemo'
