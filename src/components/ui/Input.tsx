import React from 'react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '../../lib/cn'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  icon?: LucideIcon
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', label, error, id, icon: Icon, ...props }, ref) => {
    const inputId = id || props.name

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="mb-1.5 block text-sm font-bold text-navy-800">
            {label}
          </label>
        )}
        <div className="relative">
          {Icon && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-navy-450">
              <Icon className="h-4 w-4" />
            </div>
          )}
          <input
            id={inputId}
            type={type}
            ref={ref}
            className={cn(
              'w-full rounded-lg border border-brand-sand-300 bg-white px-4 py-3 text-base text-navy-900 transition-colors duration-200 placeholder:text-navy-400 focus:border-brand-teal-500 focus:outline-none focus:ring-2 focus:ring-brand-teal-500/30 disabled:cursor-not-allowed disabled:bg-brand-sand-200 disabled:text-navy-400',
              Icon && 'pl-9.5',
              error && 'border-brand-red-700 focus:border-brand-red-700 focus:ring-brand-red-700/30',
              className
            )}
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={error ? `${inputId}-error` : undefined}
            {...props}
          />
        </div>
        {error && (
          <p id={`${inputId}-error`} className="mt-1 text-sm font-medium text-brand-red-700">
            {error}
          </p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'

export default Input
