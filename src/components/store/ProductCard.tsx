import React from 'react'
import { ShoppingCart, Plus, Minus, Info } from 'lucide-react'
import type { Product } from '../../data/products.ts'
import { useCart } from '../../store/cart.tsx'
import { formatTaka } from '../../lib/format.ts'
import { Badge } from '../ui/Badge.tsx'
import { Button } from '../ui/Button.tsx'
import { ImagePlaceholder } from '../media/ImagePlaceholder.tsx'

export interface ProductCardProps {
  product: Product
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { items, addItem, increaseItem, decreaseItem } = useCart()
  const cartItem = items.find((item) => item.product.id === product.id)
  const quantity = cartItem?.quantity || 0

  const getStockBadge = () => {
    switch (product.stockStatus) {
      case 'In stock':
        return <Badge variant="teal">In Stock</Badge>
      case 'Limited stock':
        return <Badge variant="gold">Limited Stock</Badge>
      case 'Request only':
        return <Badge variant="sky">Request Only</Badge>
      case 'Out of stock':
        return <Badge variant="red">Out of Stock</Badge>
      default:
        return null
    }
  }

  const isOutOfStock = product.stockStatus === 'Out of stock'

  return (
    <div className="flex flex-col rounded-2xl bg-white border border-navy-100 overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 group">
      {/* Product Image area */}
      <div className="relative aspect-square w-full bg-navy-50 overflow-hidden">
        <ImagePlaceholder
          type="product"
          text={product.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 z-10">{getStockBadge()}</div>
      </div>

      {/* Details */}
      <div className="flex-1 flex flex-col p-5">
        <span className="text-xs font-semibold text-brand-teal-600 uppercase tracking-widest mb-1.5">
          {product.category}
        </span>
        <h3 className="text-base font-bold text-navy-900 group-hover:text-brand-teal-700 transition-colors mb-2 line-clamp-1">
          {product.name}
        </h3>
        <p className="text-xs text-navy-500 leading-relaxed mb-4 flex-1 line-clamp-2">
          {product.description}
        </p>

        {product.stockStatus === 'Request only' && (
          <div className="mb-4 flex items-start gap-1.5 text-[11px] text-brand-teal-700 bg-brand-teal-50/50 p-2 rounded-lg border border-brand-teal-100">
            <Info className="h-3.5 w-3.5 flex-shrink-0 mt-0.5" />
            <span>Clinic approval required. Subject to veterinarian confirmation.</span>
          </div>
        )}

        <div className="flex items-center justify-between gap-3 pt-3 border-t border-navy-50">
          <div>
            <span className="text-[10px] text-navy-400 block font-semibold uppercase tracking-wider">Price</span>
            <span className="text-lg font-extrabold text-navy-900">{formatTaka(product.price)}</span>
          </div>

          {quantity > 0 ? (
            <div className="flex items-center gap-1 bg-navy-50 rounded-lg p-1 border border-navy-100">
              <button
                type="button"
                onClick={() => decreaseItem(product.id)}
                className="p-1.5 hover:bg-white rounded-md text-navy-600 transition-all hover:text-brand-teal-600 hover:shadow-xs"
                aria-label={`Decrease quantity of ${product.name}`}
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-6 text-center text-sm font-bold text-navy-800">{quantity}</span>
              <button
                type="button"
                onClick={() => increaseItem(product.id)}
                disabled={isOutOfStock}
                className="p-1.5 hover:bg-white rounded-md text-navy-600 transition-all hover:text-brand-teal-600 hover:shadow-xs disabled:opacity-30"
                aria-label={`Increase quantity of ${product.name}`}
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <Button
              variant="outline"
              disabled={isOutOfStock}
              onClick={() => addItem(product)}
              className="py-2.5 px-4 h-10 gap-1.5 bg-white border-brand-teal-500 text-brand-teal-600 hover:bg-brand-teal-500 hover:text-white"
            >
              <ShoppingCart className="h-4 w-4" />
              <span>Add</span>
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductCard
