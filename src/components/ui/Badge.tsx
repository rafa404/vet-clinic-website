import React from 'react'
import { cn } from '../../lib/cn'

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'teal' | 'sky' | 'sage' | 'red' | 'gold'
}

export const Badge: React.FC<BadgeProps> = ({
  className,
  variant = 'teal',
  children,
  ...props
}) => {
  const styles = {
    teal: 'bg-brand-teal-50 text-brand-teal-700 border border-brand-teal-200',
    sky: 'bg-brand-sky-100 text-brand-sky-600 border border-brand-sky-200',
    sage: 'bg-brand-sage-100 text-brand-sage-600 border border-brand-sage-200',
    red: 'bg-brand-red-50 text-brand-red-700 border border-brand-red-200',
    gold: 'bg-brand-cream-200 text-[#82561d] border border-brand-cream-300',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold transition-colors duration-200',
        styles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}

export default Badge
