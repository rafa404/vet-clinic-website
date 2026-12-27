import React from 'react'
import { cn } from '../../lib/cn'

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  clean?: boolean
}

export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, clean = false, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          !clean && 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8',
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)

Container.displayName = 'Container'

export default Container
