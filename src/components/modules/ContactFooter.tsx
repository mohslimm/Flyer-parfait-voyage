import { memo } from 'react'
import { BRAND } from '@/lib/constants'
import { Mail, MessageSquare, Globe, ArrowUpRight } from 'lucide-react'

export const ContactFooter = memo(() => {
  return (
    <footer id="contact" className="py-20 md:py-28 relative bg-[rgba(6,6,16,0.95)] border-t border-[rgba(255,255,255,0.08)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-8 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#c5a059]">
              INITIALISONS VOTRE PROJET D'INFRASTRUCTURE
            </p>

            {/* Email */}
            <a
              href={`mailto:${BRAND.email}`}
              className="group block text-2xl sm:text-3xl lg:text-4xl font-light text-[#f0ede8] font-display hover:text-[#c5a059] transition-colors"
            >
              <span className="flex items-center gap-3">
                <Mail className="w-6 h-6 text-[#c5a059]" />
                {BRAND.email}
              </span>
            </a>

            {/* WhatsApp */}
            <div className="space-y-1 pt-2">
              <a
                href={`https://wa.me/${BRAND.whatsappRaw}?text=${encodeURIComponent("Bonjour Mohamed Slimani, je vous contacte depuis la présentation Stepping Stones.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-base sm:text-lg text-[#e8c77a] hover:underline font-medium"
              >
                <MessageSquare className="w-5 h-5 text-[#c5a059]" />
                <span>WhatsApp Business : {BRAND.whatsapp}</span>
                <ArrowUpRight className="w-4 h-4 opacity-70" />
              </a>
              <p className="text-xs text-[rgba(240,237,232,0.5)] pl-7">
                ({BRAND.whatsappSubtext})
              </p>
            </div>

            {/* Web Platform */}
            <div className="pt-2">
              <a
                href={BRAND.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-sm sm:text-base text-[rgba(240,237,232,0.85)] hover:text-[#c5a059] transition-colors"
              >
                <Globe className="w-4 h-4 text-[#c5a059]" />
                <span>Plateforme Web : <strong className="font-semibold text-white">{BRAND.website}</strong></span>
              </a>
            </div>
          </div>

          {/* Right Column: Portfolio QR Code */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-end">
            <div className="p-5 rounded-2xl bg-[rgba(255,255,255,0.03)] border border-[rgba(197,160,89,0.35)] backdrop-blur-md shadow-2xl text-center max-w-[215px] hover:border-[#c5a059] transition-all group">
              <div className="bg-white p-2.5 rounded-xl shadow-inner mx-auto w-fit transition-transform group-hover:scale-[1.02]">
                <img
                  src="/portfolio_qr.png"
                  alt="QR Code Stepping Stones Portfolio"
                  className="w-36 h-36 object-contain mx-auto rounded-lg"
                />
              </div>
              <p className="text-xs font-serif italic text-[#c5a059] mt-3">
                explorez mon expertise !
              </p>
              <p className="text-[9px] uppercase tracking-wider text-[rgba(240,237,232,0.6)] font-semibold mt-1">
                SCANNEZ POUR EXPLORER LE PORTFOLIO
              </p>
            </div>
          </div>
        </div>

        {/* Global Locations Line */}
        <div className="pt-8 border-t border-[rgba(255,255,255,0.06)] flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs uppercase tracking-[0.25em] text-[rgba(240,237,232,0.45)]">
          {BRAND.locations.map((loc, idx) => (
            <span key={loc} className="flex items-center gap-3 sm:gap-6">
              <span>{loc}</span>
              {idx < BRAND.locations.length - 1 && <span className="text-[#c5a059]">·</span>}
            </span>
          ))}
        </div>
      </div>
    </footer>
  )
})

ContactFooter.displayName = 'ContactFooter'
