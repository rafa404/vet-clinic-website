import React from 'react'
import { Search } from 'lucide-react'
import { productCategories, type ProductCategory } from '../../data/products.ts'
import Input from '../../components/ui/Input.tsx'

export interface StoreFiltersSectionProps {
  selectedCategory: ProductCategory | 'All'
  onSelectCategory: (category: ProductCategory | 'All') => void
  searchQuery: string
  onSearchChange: (query: string) => void
}

export const StoreFiltersSection: React.FC<StoreFiltersSectionProps> = ({
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
}) => {
  return (
    <div className="space-y-6 mb-8">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Category Chips Scroll */}
        <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 scrollbar-none flex-nowrap">
          {(['All', ...productCategories] as Array<ProductCategory | 'All'>).map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={selectedCategory === category} onClick={() => onSelectCategory(category)}
              className={`whitespace-nowrap rounded-xl border px-4.5 py-2 text-xs font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal-500 focus-visible:ring-offset-2 ${
                selectedCategory === category
                  ? 'border-brand-teal-600 bg-brand-teal-600 text-white shadow-xs'
                  : 'border-brand-sand-300 bg-white text-navy-700 hover:border-brand-teal-300 hover:bg-brand-teal-50/50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Search Input Box */}
        <div className="relative w-full md:max-w-xs shrink-0">
          <Input
            type="text"
            aria-label="Search products" placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9 pr-4 py-2 text-xs h-10 w-full"
            icon={Search}
          />
        </div>
      </div>
    </div>
  )
}

export default StoreFiltersSection
