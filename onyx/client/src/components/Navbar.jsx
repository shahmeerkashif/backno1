import { Link, NavLink } from 'react-router-dom'

const linkClass = ({ isActive }) =>
  `px-3 py-2 text-sm ${isActive ? 'font-semibold underline' : 'opacity-80 hover:opacity-100'}`

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-black/10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <Link to="/" className="font-bold uppercase tracking-wider">Onyx</Link>
          <nav className="hidden md:flex gap-2">
            <NavLink to="/" className={linkClass}>Home</NavLink>
            <NavLink to="/products" className={linkClass}>All Products</NavLink>
            <NavLink to="/new" className={linkClass}>New Arrivals</NavLink>
            <NavLink to="/sale" className={linkClass}>Sales</NavLink>
            <NavLink to="/gallery" className={linkClass}>Gallery</NavLink>
            <NavLink to="/delivery-charges" className={linkClass}>Delivery Charges</NavLink>
            <NavLink to="/checkout" className={linkClass}>Checkout</NavLink>
          </nav>
          <div className="flex gap-3">
            <NavLink to="/category/Rings" className={linkClass}>Rings</NavLink>
            <NavLink to="/category/Necklaces" className={linkClass}>Necklaces</NavLink>
            <NavLink to="/category/Bracelets" className={linkClass}>Bracelets</NavLink>
            <NavLink to="/category/Earrings" className={linkClass}>Earrings</NavLink>
          </div>
        </div>
      </div>
    </header>
  )
}

