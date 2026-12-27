import React from 'react'
import { Link } from 'react-router-dom'
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react'
import PageLayout from '../layouts/PageLayout.tsx'
import CartSummary from '../components/store/CartSummary.tsx'
import ImagePlaceholder from '../components/media/ImagePlaceholder.tsx'
import { useCart } from '../store/cart.tsx'
import { formatTaka } from '../lib/format.ts'
import Card from '../components/ui/Card.tsx'

export const CartPage: React.FC = () => {
  const { items, increaseItem, decreaseItem, removeItem } = useCart()

  return (
    <PageLayout
      title="Shopping Cart"
      subtitle="Practice adjusting quantities and checking totals. No payment is taken."
      seoTitle="Fern &amp; Paw demo"
      seoDescription="Fern &amp; Paw demo"
      headerBg="teal"
    >
      <div className="mt-[-2rem] relative z-10">
        {items.length === 0 ? (
          <Card className="p-12 text-center max-w-xl mx-auto border-navy-100/80 shadow-md bg-white rounded-3xl animate-scale-in">
            <ShoppingBag className="h-16 w-16 text-brand-teal-400 mx-auto mb-5 animate-bounce" />
            <h2 className="text-xl font-black text-navy-950 mb-2 font-display">Your Basket is Empty</h2>
            <p className="text-xs text-navy-500 max-w-sm mx-auto mb-8 font-semibold">
              Browse our pet store for quality food, supplements, deworming, and medicine supplies.
            </p>
            <Link
              to="/store"
              className="btn-primary inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-xs font-black uppercase tracking-wider bg-brand-teal-600 text-white hover:bg-brand-teal-700 hover:shadow-lg hover:shadow-brand-teal-600/10 transition-all duration-300"
            >
              Go to Store
            </Link>
          </Card>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1.31fr_0.69fr] items-start">
            {/* Cart Items List */}
            <div className="space-y-4">
              {items.map((item) => (
                <Card
                  key={item.product.id}
                  className="p-5 border-navy-100 bg-white hover:border-brand-teal-400/80 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col sm:flex-row items-start sm:items-center gap-5 justify-between"
                  hoverEffect={false}
                >
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    <div className="h-16 w-16 bg-navy-50 rounded-xl overflow-hidden shrink-0">
                      <ImagePlaceholder type="product" text={item.product.name} className="h-full w-full" />
                    </div>
                    <div>
                      <span className="text-[10px] font-black text-brand-teal-600 uppercase tracking-widest block mb-0.5">
                        {item.product.category}
                      </span>
                      <h2 className="text-sm font-black text-navy-950 line-clamp-1 font-display">
                        {item.product.name}
                      </h2>
                      <p className="text-xs font-bold text-navy-550 mt-1">
                        {formatTaka(item.product.price)} each
                      </p>
                    </div>
                  </div>

                  {/* Quantity Actions */}
                  <div className="flex items-center justify-between w-full sm:w-auto gap-4 pt-4 sm:pt-0 border-t sm:border-t-0 border-navy-100">
                    <div className="flex items-center gap-1 bg-navy-50 rounded-lg p-1 border border-navy-100 shadow-2xs">
                      <button
                        type="button"
                        onClick={() => decreaseItem(item.product.id)}
                        className="p-1.5 hover:bg-white rounded-md text-navy-600 hover:text-brand-teal-600 transition-all duration-200"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-black text-navy-950">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => increaseItem(item.product.id)}
                        className="p-1.5 hover:bg-white rounded-md text-navy-600 hover:text-brand-teal-600 transition-all duration-200"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(item.product.id)}
                      className="p-2.5 rounded-xl bg-brand-red-50 text-brand-red-700 hover:bg-brand-red-100 hover:scale-102 active:scale-98 transition-all duration-200 border border-brand-red-100/10 shadow-xs"
                      aria-label="Remove item"
                    >
                      <Trash2 className="h-4.5 w-4.5" />
                    </button>
                  </div>
                </Card>
              ))}
            </div>

            {/* Checkout Panel */}
            <div className="lg:sticky lg:top-28">
              <CartSummary showActions={true} />
            </div>
          </div>
        )}
      </div>
    </PageLayout>
  )
}

export default CartPage
