import { memo, ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  variant?: 'gold' | 'subtle' | 'outline' | 'pill'
  className?: string
}

export const Badge = memo<BadgeProps>(({
  children,
  variant = 'gold',
  className = '',
}) => {
  const base = 'inline-flex items-center text-[10px] uppercase tracking-[0.15em] font-semibold px-2.5 py-1 rounded-full'
  
  const variants = {
    gold: 'bg-[rgba(197,160,89,0.15)] text-[#e8c77a] border border-[rgba(197,160,89,0.35)]',
    subtle: 'bg-[rgba(255,255,255,0.06)] text-[rgba(240,237,232,0.8)] border border-[rgba(255,255,255,0.08)]',
    outline: 'bg-transparent text-[#c5a059] border border-[rgba(197,160,89,0.4)]',
    pill: 'bg-gradient-to-r from-[#B8924A] to-[#D4B57A] text-[#120f04] font-bold shadow-sm',
  }

  return (
    <span className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </span>
  )
})

Badge.displayName = 'Badge'
