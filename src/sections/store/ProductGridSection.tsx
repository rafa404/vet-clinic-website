import React from 'react'
import { ShoppingBag } from 'lucide-react'
import type { Product } from '../../data/products.ts'
import ProductCard from '../../components/store/ProductCard.tsx'

export interface ProductGridSectionProps {
  products: Product[]
}

export const ProductGridSection: React.FC<ProductGridSectionProps> = ({ products }) => {
  if (products.length === 0) {
    return (
      <div className="text-center py-16 bg-brand-sand-50 rounded-2xl border border-dashed border-brand-sand-300">
        <ShoppingBag className="h-10 w-10 text-navy-300 mx-auto mb-3" />
        <h4 className="text-sm font-bold text-navy-800">No products found</h4>
        <p className="text-xs text-navy-400 mt-1">Try resetting your filters or adjusting your search query.</p>
      </div>
    )
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}

export default ProductGridSection
