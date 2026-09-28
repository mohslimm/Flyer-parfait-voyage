import { memo, ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'gold' | 'outline' | 'ghost' | 'surface'
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
  icon?: ReactNode
}

export const Button = memo<ButtonProps>(({
  variant = 'gold',
  size = 'md',
  children,
  icon,
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-300 cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed'
  
  const sizeStyles = {
    sm: 'text-xs px-3 py-1.5 gap-1.5',
    md: 'text-sm px-5 py-2.5 gap-2',
    lg: 'text-base px-7 py-3.5 gap-2.5 tracking-wide'
  }

  const variantStyles = {
    gold: 'bg-gradient-to-r from-[#B8924A] via-[#c5a059] to-[#D4B57A] text-[#141208] font-semibold hover:shadow-[0_0_24px_rgba(197,160,89,0.35)] hover:-translate-y-0.5 active:translate-y-0',
    outline: 'bg-transparent text-[#f0ede8] border border-[rgba(255,255,255,0.12)] hover:border-[#c5a059] hover:text-[#e8c77a] hover:bg-[rgba(197,160,89,0.06)]',
    ghost: 'bg-transparent text-[rgba(240,237,232,0.7)] hover:text-[#f0ede8] hover:bg-[rgba(255,255,255,0.05)]',
    surface: 'bg-[rgba(255,255,255,0.05)] text-[#f0ede8] border border-[rgba(255,255,255,0.08)] hover:border-[rgba(197,160,89,0.3)] hover:bg-[rgba(255,255,255,0.08)]'
  }

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      <span>{children}</span>
    </button>
  )
})

Button.displayName = 'Button'
