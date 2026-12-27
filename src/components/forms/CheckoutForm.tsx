import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../../store/cart'
import { formatTaka } from '../../lib/format'
import CartSummary from '../store/CartSummary'
import Button from '../ui/Button'

export default function CheckoutForm() {
  const {items, total, clearCart} = useCart()
  const [receipt,setReceipt] = useState<number>()
  if (receipt !== undefined) return <div role="status" className="space-y-4">
    <h2 className="text-xl font-bold">Practice receipt</h2>
    <p>{formatTaka(receipt)} including simulated delivery. No order was sent and no money was taken.</p>
    <Link className="underline" to="/store">Back to the store</Link>
  </div>
  if (!items.length) return <p>Your basket is empty. <Link className="underline" to="/store">Browse the store</Link></p>
  return <div className="space-y-4">
    <ul>{items.map(({product,quantity})=><li key={product.id}>{quantity} × {product.name}</li>)}</ul>
    <CartSummary showActions={false}/>
    <Button onClick={()=>{ setReceipt(total); clearCart() }}>Make a practice receipt</Button>
  </div>
}
