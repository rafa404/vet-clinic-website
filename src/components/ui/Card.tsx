import React from 'react'
import { cn } from '../../lib/cn'

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'glass'
  hoverEffect?: boolean
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', hoverEffect = true, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'rounded-xl transition-all duration-300',
          variant === 'default' && 'border border-brand-sand-300 bg-white/90 backdrop-blur-sm shadow-sm',
          variant === 'elevated' && 'border border-brand-sand-300 bg-white shadow-md',
          variant === 'glass' && 'border border-white/30 bg-white/70 backdrop-blur-md shadow-sm',
          hoverEffect && 'hover:border-brand-teal-200 hover:shadow-md hover:-translate-y-0.5',
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)

Card.displayName = 'Card'

export default Card
