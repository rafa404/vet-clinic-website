import { useEffect, useState, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, PawPrint, ShoppingBag, X } from 'lucide-react'
import { mainNavLinks } from '../../data/navigation'
import { useCart } from '../../store/cart'

export default function Navbar({ onCartClick }: { onCartClick: () => void }) {
  const [open, toggle] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const { totalItems } = useCart()
  const { pathname } = useLocation()
  useEffect(() => toggle(false), [pathname])
  return <header onKeyDown={e => {
    if (e.key === 'Escape' && open) { toggle(false); trigger.current?.focus() }
  }}>
    <p className="bg-navy-950 px-4 py-2 text-center text-sm text-white">Fictional demo. No real bookings, messages or payments. Use sample details only.</p>
    <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-4 lg:px-10">
      <Link to="/" className="inline-flex items-center gap-2 font-display text-xl font-extrabold text-brand-teal-900"><PawPrint aria-hidden/>Fern &amp; Paw</Link>
      <div className="flex items-center gap-2 xl:order-3">
        <Link className="demo-action hidden sm:inline-flex" to="/appointment">Try a visit</Link>
        <button className="step gap-1 px-2" aria-label={'Open cart, '+ totalItems + (totalItems === 1 ? ' item' : ' items')} onClick={onCartClick}><ShoppingBag size={20}/>{totalItems}</button>
        <button ref={trigger} aria-label="Menu" aria-controls="navigation" aria-expanded={open} className="step xl:hidden" onClick={() => toggle(!open)}>{open?<X/>:<Menu/>}</button>
      </div>
      <nav id="navigation" aria-label="Main" className={(open?'flex ':'hidden ')+'w-full flex-col gap-1 xl:flex xl:w-auto xl:flex-row'}>
        {[...mainNavLinks, ['Try a visit', '/appointment']].map(([title, path]) => <NavLink key={path} to={path} onClick={() => toggle(false)}
          className={({isActive}) => 'rounded-lg px-3 py-3 text-sm font-bold hover:bg-brand-teal-50 '+(isActive?'bg-brand-teal-100 text-brand-teal-900 ':'')+(path==='/appointment'?'sm:hidden':'')}>
          {title}
        </NavLink>)}
      </nav>
    </div>
  </header>
}
