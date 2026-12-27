import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Trash2, Plus, Minus, ShoppingBag, ShieldCheck } from 'lucide-react'
import { useCart } from '../../store/cart.tsx'
import { formatTaka } from '../../lib/format.ts'
import { Drawer } from '../ui/Drawer.tsx'
import { ImagePlaceholder } from '../media/ImagePlaceholder.tsx'

export interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const { items, increaseItem, decreaseItem, removeItem, total, totalItems } = useCart()
  const navigate = useNavigate()

  const handleCheckout = () => {
    onClose()
    navigate('/checkout')
  }

  return (
    <Drawer isOpen={isOpen} onClose={onClose} title={`Your Basket (${totalItems})`}>
      {items.length === 0 ? (
        <div className="h-[70vh] flex flex-col items-center justify-center text-center p-6 space-y-6">
          <div className="h-16 w-16 bg-navy-55 rounded-2xl flex items-center justify-center text-navy-400 border border-navy-100 shadow-inner animate-pulse-soft">
            <ShoppingBag className="h-8 w-8" />
          </div>
          <div className="space-y-1.5">
            <h3 className="text-base font-black text-navy-950 font-display">Your basket is empty</h3>
            <p className="text-xs text-navy-500 max-w-xs font-semibold">
              Browse our pharmacy, prescription foods, and support grooming supplies.
            </p>
          </div>
          <Link
            to="/store"
            onClick={onClose}
            className="btn-primary px-6 py-3.5 text-xs font-black uppercase tracking-wider text-center rounded-xl bg-brand-teal-600 hover:bg-brand-teal-700 shadow-md shadow-brand-teal-600/10 active:scale-98 transition-all duration-300"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="flex flex-col h-full justify-between">
          {/* Scrollable list of items */}
          <div className="flex-1 divide-y divide-navy-100 overflow-y-auto pr-1">
            {items.map((item) => (
              <div key={item.product.id} className="py-4 flex gap-4">
                {/* Image Placeholder */}
                <div className="h-16 w-16 bg-navy-50 rounded-xl overflow-hidden flex-shrink-0 border border-navy-100 shadow-xs">
                  <ImagePlaceholder type="product" text={item.product.name} className="h-full w-full" />
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-black text-navy-950 line-clamp-1 font-display">{item.product.name}</h4>
                    <span className="text-[9px] text-navy-400 font-extrabold uppercase tracking-wider">{item.product.category}</span>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs font-black text-navy-950">
                      {formatTaka(item.product.price * item.quantity)}
                    </span>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-1 bg-navy-55 rounded-lg p-0.5 border border-navy-150 shadow-3xs">
                      <button
                        type="button"
                        onClick={() => decreaseItem(item.product.id)}
                        className="p-1 hover:bg-white rounded text-navy-600 hover:text-brand-teal-600 transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-5 text-center text-[10px] font-black text-navy-950">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => increaseItem(item.product.id)}
                        className="p-1 hover:bg-white rounded text-navy-600 hover:text-brand-teal-600 transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Remove button */}
                <button
                  type="button"
                  onClick={() => removeItem(item.product.id)}
                  className="text-navy-400 hover:text-brand-red-700 p-1.5 self-start transition-colors rounded-lg hover:bg-brand-red-50 border border-transparent hover:border-brand-red-100/10"
                  aria-label={`Remove ${item.product.name} from basket`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          {/* Fixed bottom checkout */}
          <div className="pt-6 border-t border-navy-100 bg-white space-y-4 shrink-0">
            <div className="flex justify-between items-baseline">
              <span className="text-xs font-semibold text-navy-550">Subtotal Amount</span>
              <span className="text-2xl font-black text-brand-teal-600 font-display">{formatTaka(total)}</span>
            </div>

            {/* Safety Indicator */}
            <div className="flex items-start gap-2 bg-brand-teal-50 border border-brand-teal-100 p-3 rounded-xl">
              <ShieldCheck className="h-4 w-4 text-brand-teal-600 shrink-0 mt-0.5" />
              <p className="text-[10px] text-brand-teal-800 leading-normal font-semibold">
                This practice cart cannot place an order or collect payment.
              </p>
            </div>

            <div className="grid gap-2">
              <button
                onClick={handleCheckout}
                className="btn-primary w-full justify-center py-3.5 text-xs font-black uppercase tracking-wider text-white bg-gradient-to-r from-brand-teal-600 to-brand-teal-500 hover:from-brand-teal-700 hover:to-brand-teal-600 rounded-xl shadow-md transition-all duration-300"
              >
                Try checkout
              </button>
              <button
                onClick={onClose}
                className="btn-secondary w-full justify-center py-3 text-xs font-black uppercase tracking-wider text-navy-600 border border-navy-200 hover:bg-navy-50 rounded-xl transition-all duration-300"
              >
                Close Drawer
              </button>
            </div>
          </div>
        </div>
      )}
    </Drawer>
  )
}

export default CartDrawer
