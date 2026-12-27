import React from 'react'
import { cn } from '../../lib/cn'

export interface SectionHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  subtitle?: string
  badge?: string
  align?: 'left' | 'center' | 'right'
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  badge,
  align = 'center',
  className,
  ...props
}) => {
  const alignmentClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  }

  return (
    <div
      className={cn('flex flex-col mb-10 md:mb-12 max-w-3xl mx-auto', alignmentClasses[align], className)}
      {...props}
    >
      {badge && (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-teal-50 px-3 py-1.5 text-xs font-semibold text-brand-teal-700 uppercase tracking-wider mb-3">
          {badge}
        </span>
      )}
      <h2 className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl md:text-5xl font-display font-bold">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base md:text-lg text-navy-600 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  )
}

export default SectionHeader
