import React from 'react'
import { cn } from '../../lib/cn'

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, id, rows = 4, ...props }, ref) => {
    const inputId = id || props.name

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="mb-1.5 block text-sm font-bold text-navy-800">
            {label}
          </label>
        )}
        <textarea
          id={inputId}
          ref={ref}
          rows={rows}
          className={cn(
            'w-full rounded-lg border border-brand-sand-300 bg-white px-4 py-3 text-base text-navy-900 transition-colors duration-200 placeholder:text-navy-400 focus:border-brand-teal-500 focus:outline-none focus:ring-2 focus:ring-brand-teal-500/30 disabled:cursor-not-allowed disabled:bg-brand-sand-200 disabled:text-navy-400',
            error && 'border-brand-red-700 focus:border-brand-red-700 focus:ring-brand-red-700/30',
            className
          )}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? `${inputId}-error` : undefined}
          {...props}
        />
        {error && (
          <p id={`${inputId}-error`} className="mt-1 text-sm font-medium text-brand-red-700">
            {error}
          </p>
        )}
      </div>
    )
  }
)

Textarea.displayName = 'Textarea'

export default Textarea
