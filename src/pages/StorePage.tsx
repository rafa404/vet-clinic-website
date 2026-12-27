import React, { useMemo, useState } from 'react'
import { ShoppingCart, ShoppingBag, ShieldAlert } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageLayout from '../layouts/PageLayout.tsx'
import StoreFiltersSection from '../sections/store/StoreFiltersSection.tsx'
import ProductGridSection from '../sections/store/ProductGridSection.tsx'
import { products, type ProductCategory } from '../data/products.ts'
import { useCart } from '../store/cart.tsx'

export const StorePage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'All'>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const { totalItems } = useCart()

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            product.description.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [selectedCategory, searchQuery])

  return (
    <PageLayout
      title="Pet Care Store"
      subtitle="Request prescription medicines, standard diets, supplements, and grooming essentials with clinical safety review."
      seoTitle="Fern &amp; Paw demo"
      seoDescription="Fern &amp; Paw demo"
      headerBg="teal"
    >
      <div className="space-y-8 mt-[-2rem] relative z-10">
        {/* Cart Quick Summary Header */}
        <div className="flex justify-between items-center pb-5 border-b border-brand-teal-100/50">
          <div className="space-y-1">
            <h2 className="text-xl font-black text-navy-950 font-display tracking-tight flex items-center gap-2">
              <ShoppingBag className="h-5.5 w-5.5 text-brand-teal-600 animate-pulse-soft" />
              Available Essentials
            </h2>
            <p className="text-xs text-navy-500 font-semibold">Browse our pharmacy and pet care supplies.</p>
          </div>
          <Link
            to="/cart"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-black uppercase tracking-wider bg-brand-teal-600 text-white hover:bg-brand-teal-700 hover:shadow-lg hover:shadow-brand-teal-600/10 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
          >
            <ShoppingCart className="h-4 w-4" />
            Cart ({totalItems})
          </Link>
        </div>

        {/* Filter controls */}
        <StoreFiltersSection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {/* Product listing */}
        <ProductGridSection products={filteredProducts} />

        {/* Informational bottom card */}
        <div className="bg-brand-teal-50 border border-brand-teal-150 p-6 rounded-2xl flex items-start gap-4 shadow-sm">
          <ShieldAlert className="h-6 w-6 text-brand-teal-600 shrink-0 mt-0.5" />
          <div className="space-y-1.5">
            <p className="text-xs font-black text-navy-950 uppercase tracking-widest font-display">
              🛡️ Manual Review Policy
            </p>
            <p className="text-xs text-navy-600 leading-relaxed font-semibold">
              This practice cart cannot place an order or collect payment.
            </p>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}

export default StorePage
