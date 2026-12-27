import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ShoppingBag, ShieldCheck } from 'lucide-react'
import { useCart } from '../../store/cart.tsx'
import { formatTaka } from '../../lib/format.ts'
import { Button } from '../ui/Button.tsx'

export interface CartSummaryProps {
  onCheckoutClick?: () => void
  showActions?: boolean
}

export const CartSummary: React.FC<CartSummaryProps> = ({
  onCheckoutClick,
  showActions = true,
}) => {
  const { subtotal, deliveryCharge, total, totalItems } = useCart()

  if (totalItems === 0) {
    return (
      <div className="text-center p-6 bg-brand-sand-50/50 rounded-2xl border border-navy-100/50 shadow-inner">
        <ShoppingBag className="h-10 w-10 text-navy-300 mx-auto mb-3" />
        <p className="text-sm font-black text-navy-950 font-display">Your basket is empty</p>
        <p className="text-xs text-navy-500 mt-1 font-medium">Browse our store page to request pet foods or health products.</p>
      </div>
    )
  }

  return (
    <div className="bg-white border border-navy-100 rounded-3xl p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow duration-300">
      <h2 className="text-lg font-black text-navy-950 font-display pb-4 mb-5 border-b border-navy-100">
        Order Summary
      </h2>

      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs font-semibold text-navy-600">
          <span>Subtotal ({totalItems} items)</span>
          <span className="font-bold text-navy-950">{formatTaka(subtotal)}</span>
        </div>
        <div className="flex items-center justify-between text-xs font-semibold text-navy-600">
          <span>Est. Delivery Charge</span>
          <span className="font-bold text-navy-950">{formatTaka(deliveryCharge)}</span>
        </div>

        <div className="pt-5 border-t border-navy-100 flex items-baseline justify-between">
          <span className="text-sm font-black text-navy-950 font-display">Total Amount</span>
          <span className="text-2xl font-black text-brand-teal-600 font-display">{formatTaka(total)}</span>
        </div>
      </div>

      {/* Safety Badge Panel */}
      <div className="mt-6 flex items-start gap-3 bg-brand-teal-50 border border-brand-teal-100 p-4 rounded-2xl">
        <ShieldCheck className="h-5 w-5 text-brand-teal-600 flex-shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="text-[11px] font-bold text-brand-teal-800 uppercase tracking-wider">Clinical Security Review</p>
          <p className="text-[10px] text-brand-teal-800 leading-normal font-semibold">
            This practice cart cannot place an order or collect payment.
          </p>
        </div>
      </div>

      {showActions && (
        <div className="mt-8 space-y-3">
          {onCheckoutClick ? (
            <Button
              onClick={onCheckoutClick}
              className="w-full justify-center py-3.5 text-xs font-black uppercase tracking-wider bg-gradient-to-r from-brand-teal-600 to-brand-teal-500 text-white rounded-xl shadow-lg hover:shadow-brand-teal-600/20 active:scale-98 transition-all duration-300"
            >
              <span>Try checkout</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <Link
              to="/checkout"
              className="btn-primary w-full justify-center py-3.5 text-xs font-black uppercase tracking-wider bg-gradient-to-r from-brand-teal-600 to-brand-teal-500 text-white rounded-xl shadow-lg hover:shadow-brand-teal-600/20 active:scale-98 transition-all duration-300"
            >
              <span>Try checkout</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
          <Link
            to="/store"
            className="btn-secondary w-full justify-center py-3 text-xs font-black uppercase tracking-wider text-brand-teal-700 border-brand-teal-200 bg-white hover:bg-brand-teal-50 rounded-xl transition-all duration-300"
          >
            Continue Shopping
          </Link>
        </div>
      )}
    </div>
  )
}

export default CartSummary
