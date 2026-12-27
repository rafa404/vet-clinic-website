import React from 'react'
import { PageMeta } from '../components/PageMeta.tsx'
import { Container } from '../components/ui/Container.tsx'
import { PawPrint } from 'lucide-react'
import { cn } from '../lib/cn'

export interface PageLayoutProps {
  title: string
  subtitle?: string
  seoTitle?: string
  seoDescription?: string
  headerBg?: 'teal' | 'navy' | 'cream' | 'sand'
  children: React.ReactNode
}

export const PageLayout: React.FC<PageLayoutProps> = ({
  title,
  subtitle,
  seoDescription,
  headerBg = 'navy',
  children,
}) => {
  const bgStyles = {
    teal: 'bg-brand-teal-900 text-white border-brand-teal-800',
    navy: 'bg-navy-950 text-white border-navy-800',
    cream: 'bg-brand-cream-200 text-navy-900 border-brand-cream-300',
    sand: 'bg-brand-sand-200 text-navy-900 border-brand-sand-300',
  }

  const defaultDesc = seoDescription || 'Fictional clinic website demo.'
  return (
    <>
      {/* SEO settings */}
      <PageMeta
        title={title+' | Fern & Paw demo'}
        description={defaultDesc}
      />

      {/* Hero Page Header */}
      <div className={cn('relative py-12 md:py-16 overflow-hidden border-b', bgStyles[headerBg])}>
        {/* Ambient SVG shapes */}
        <div className="absolute inset-0 opacity-10 pointer-events-none z-0">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="dot-pattern" width="16" height="16" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.5" fill="currentColor" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dot-pattern)" />
          </svg>
        </div>

        <PawPrint className="absolute -bottom-6 right-10 h-32 w-32 opacity-5 rotate-12 z-0" />

        <Container className="relative z-10 flex flex-col items-start max-w-7xl">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl font-display leading-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-3 text-sm md:text-base opacity-85 max-w-2xl leading-relaxed">
              {subtitle}
            </p>
          )}
        </Container>
      </div>

      {/* Main Content Area */}
      <div className="py-12 md:py-16">
        <Container>{children}</Container>
      </div>
    </>
  )
}

export default PageLayout
