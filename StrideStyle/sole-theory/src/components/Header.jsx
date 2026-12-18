
import { ShoppingBag, Search } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Header() {
  const { cartCount } = useCart();

  return (
    <header className="header premium-header">
      <div className="header-container">

        <Link to="/" className="logo">
          SOLE<span>THEORY.</span>
        </Link>

        <nav className="nav-links">
          <NavLink to="/" end>SHOP</NavLink>
          <NavLink to="/collections">COLLECTIONS</NavLink>
          <NavLink to="/about">ABOUT</NavLink>
        </nav>

        <div className="header-actions">
          <Link to="/" className="search-link" aria-label="Search products">
            <Search size={19} strokeWidth={1.7} />
          </Link>

          <Link to="/bag" className="bag-link">
            <ShoppingBag size={20} strokeWidth={1.7} />
            <span className="bag-label">BAG</span>
            <span className="bag-count">{cartCount}</span>
          </Link>
        </div>

      </div>
    </header>
  );
}

export default Header;
