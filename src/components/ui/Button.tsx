import React from 'react'
import { cn } from '../../lib/cn'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost-dark'
  isLoading?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', isLoading, children, disabled, ...props }, ref) => {
    const baseStyle = 'inline-flex items-center justify-center gap-2 rounded-lg text-sm font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50'

    const variants = {
      primary: 'bg-brand-teal-600 text-white hover:-translate-y-0.5 hover:bg-brand-teal-700 hover:shadow-md active:translate-y-0 focus-visible:ring-brand-teal-500 shadow-sm px-5 py-3',
      secondary: 'border border-brand-sand-300 bg-white text-navy-800 hover:border-brand-teal-300 hover:bg-brand-teal-50 hover:text-brand-teal-800 focus-visible:ring-brand-teal-500 px-5 py-3',
      outline: 'border border-brand-teal-200 bg-white text-brand-teal-700 hover:border-brand-teal-500 hover:bg-brand-teal-50 focus-visible:ring-brand-teal-500 px-5 py-3',
      'ghost-dark': 'border border-white/20 bg-white/10 text-white backdrop-blur hover:bg-white/20 focus-visible:ring-white focus-visible:ring-offset-navy-950 px-5 py-3',
    }

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(baseStyle, variants[variant], className)}
        {...props}
      >
        {isLoading && (
          <svg
            className="h-4 w-4 animate-spin text-current"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'

export default Button
