import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/navigation/Navbar.tsx'
import Footer from '../components/navigation/Footer.tsx'
import ScrollToTop from '../components/ScrollToTop.tsx'
import CartDrawer from '../components/store/CartDrawer.tsx'

export const SiteLayout: React.FC = () => {
  const [isCartOpen, setIsCartOpen] = useState(false)

  return (
    <div className="min-h-screen flex flex-col bg-brand-sand-50 text-navy-900 font-sans selection:bg-brand-teal-100 selection:text-brand-teal-900">
      <ScrollToTop />

      <a className="sr-only focus:not-sr-only" href="#content" onClick={e => {e.preventDefault(); document.getElementById("content")?.focus()}}>Skip to content</a>
      <Navbar onCartClick={() => setIsCartOpen(true)} />

      {/* Global Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {/* Main Page Content */}
      <main className="flex-grow" tabIndex={-1} id="content">
        <Outlet />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  )
}

export default SiteLayout
