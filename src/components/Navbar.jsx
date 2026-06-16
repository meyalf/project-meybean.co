import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useCart } from "./Cart";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { count, setOpen: setCartOpen } = useCart();

  useEffect(() => { setOpen(false); }, [location]);

  return (
    <nav className={`navbar ${open ? "nav-mobile-open" : ""}`}>
      <NavLink to="/" className="nav-logo">
        <img src="/meybean-logo.png" alt="Meybean" className="nav-logo-img" />
      </NavLink>
      <button className="nav-hamburger" onClick={() => setOpen(!open)} aria-label="Menu">
        <span /><span /><span />
      </button>
      <div className={`nav-links ${open ? "nav-open" : ""}`}>
        <NavLink to="/" end className={({ isActive }) => isActive ? "active" : ""}>Home</NavLink>
        <NavLink to="/beans" className={({ isActive }) => isActive ? "active" : ""}>Our beans</NavLink>
        <NavLink to="/process" className={({ isActive }) => isActive ? "active" : ""}>Process</NavLink>
        <NavLink to="/story" className={({ isActive }) => isActive ? "active" : ""}>Story</NavLink>
        <NavLink to="/order" className={({ isActive }) => isActive ? "active" : ""}>Order</NavLink>
        <button className="nav-cart-btn" onClick={() => setCartOpen(true)}>
          Cart {count > 0 && <span className="nav-cart-count">{count}</span>}
        </button>
      </div>
    </nav>
  );
}
