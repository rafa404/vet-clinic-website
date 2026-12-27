import { Link } from 'react-router-dom'
export default function Footer() {
  return <footer className="bg-navy-950 px-5 py-10 text-white">
    <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-5">
      <p>Fern &amp; Paw is a portfolio demo. No veterinary care is provided.</p>
      <nav className="flex flex-wrap gap-5 underline" aria-label="More activities">
        <Link to="/appointment">Try a visit</Link><Link to="/cart">Cart</Link><Link to="/contact">About the demo</Link>
      </nav>
    </div>
  </footer>
}
