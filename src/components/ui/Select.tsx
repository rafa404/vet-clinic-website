import React from 'react'
import { cn } from '../../lib/cn'

export interface SelectOption {
  value: string
  label: string
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  options?: SelectOption[]
  error?: string
  placeholderText?: string
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, options, error, id, placeholderText, children, ...props }, ref) => {
    const inputId = id || props.name

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="mb-1.5 block text-sm font-bold text-navy-800">
            {label}
          </label>
        )}
        <select
          id={inputId}
          ref={ref}
          className={cn(
            'w-full rounded-lg border border-brand-sand-300 bg-white px-4 py-3 text-base text-navy-900 transition-colors duration-200 focus:border-brand-teal-500 focus:outline-none focus:ring-2 focus:ring-brand-teal-500/30 disabled:cursor-not-allowed disabled:bg-brand-sand-200 disabled:text-navy-400',
            error && 'border-brand-red-700 focus:border-brand-red-700 focus:ring-brand-red-700/30',
            className
          )}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? `${inputId}-error` : undefined}
          {...props}
        >
          {placeholderText && <option value="">{placeholderText}</option>}
          {options && options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
          {children}
        </select>
        {error && (
          <p id={`${inputId}-error`} className="mt-1 text-sm font-medium text-brand-red-700">
            {error}
          </p>
        )}
      </div>
    )
  }
)

Select.displayName = 'Select'

export default Select
