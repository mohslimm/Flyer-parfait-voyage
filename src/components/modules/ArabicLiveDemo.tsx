import { memo } from 'react'
import { motion } from 'framer-motion'
import { fadeInUp } from '@/lib/variants'
import { Button } from '@/components/ui/Button'
import { Smartphone, ExternalLink } from 'lucide-react'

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
          className="relative rounded-2xl overflow-hidden border border-[rgba(197,160,89,0.3)] shadow-2xl"
          style={{ minHeight: '520px' }}
        >
          {/* Arrière-plan : screenshot du site démo flou — comme dans le flyer page 2 */}
          <div
            className="absolute inset-0 bg-cover bg-top scale-110"
            style={{
              backgroundImage: `url('/arabic_demo_banner.png')`,
              filter: 'blur(2px) brightness(0.35)',
            }}
          />

          {/* Overlay dégradé sombre — fidèle à la couleur de la bannière du flyer */}
          <div className="absolute inset-0 bg-gradient-to-b from-[rgba(10,18,12,0.85)] via-[rgba(10,18,12,0.78)] to-[rgba(8,14,10,0.92)]" />

          {/* Contenu principal */}
          <div className="relative z-10 p-8 sm:p-14 lg:p-16 text-center max-w-4xl mx-auto flex flex-col items-center">

            {/* Titre arabe principal — identique au flyer */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-normal text-white mb-5 tracking-tight leading-tight"
              style={{ fontFamily: 'serif', direction: 'rtl' }}
            >
              جرب النظام مباشرة
            </motion.h2>

            {/* Sous-texte — identique au flyer */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg text-[rgba(240,237,232,0.9)] max-w-2xl leading-relaxed mb-3 font-semibold"
              style={{ direction: 'rtl' }}
            >
              انغمس فوراً في قلب واجهة وكالة سفر متميزة وشاملة وشاهد سرعة أدائها على هاتفك الذكي.
            </motion.p>

            {/* Accroche dorée italic — identique au flyer */}
            <motion.p
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="font-display italic text-2xl sm:text-3xl text-[#c5a059] mb-8"
              style={{ direction: 'rtl' }}
            >
              اضرب طلة على المستقبل
            </motion.p>

            {/* QR Code encadré avec main — comme dans le flyer */}
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="relative group cursor-pointer my-2"
              onClick={onOpenDemoModal}
            >
              <div className="relative p-5 sm:p-6 rounded-2xl bg-[rgba(20,20,40,0.65)] border-2 border-[rgba(197,160,89,0.5)] backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.6)] group-hover:border-[#c5a059] group-hover:shadow-[0_0_30px_rgba(197,160,89,0.25)] group-hover:scale-105 transition-all duration-300">
                <img
                  src="/qr-demo.png"
                  alt="QR Code Démo Live"
                  className="w-44 h-44 sm:w-52 sm:h-52 object-contain"
                />
                {/* Overlay hover */}
                <div className="absolute inset-0 rounded-2xl bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                  <span className="text-xs uppercase tracking-wider font-semibold text-white bg-[#14142a]/90 px-3 py-1.5 rounded-full border border-[#c5a059]">
                    Aperçu Direct
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Instructions + CTA — comme dans le flyer */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.5 }}
              className="mt-6 flex flex-col sm:flex-row items-center gap-4"
            >
              <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[rgba(10,60,20,0.75)] border border-[rgba(100,200,100,0.35)] text-[#f0ede8] text-xs sm:text-sm font-light">
                <Smartphone className="w-4 h-4 text-[#a0d0a0]" />
                <span style={{ direction: 'rtl' }}>افتح الكاميرا وقم بالمسح الضوئي لتجربة العرض التوضيحي المباشر</span>
              </div>

              <Button
                variant="gold"
                size="sm"
                onClick={onOpenDemoModal}
                icon={<ExternalLink className="w-3.5 h-3.5" />}
              >
                Tester sur cet écran
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
})

ArabicLiveDemo.displayName = 'ArabicLiveDemo'
