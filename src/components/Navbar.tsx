import { ShoppingCart } from "lucide-react";
import { useCart } from "../cart/CartContext";
import { BrandLogo } from "./BrandLogo";

const links = [
  { label: "Home", href: "#home" },
  { label: "Shop", href: "#products" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const { cartCount, openCart } = useCart();

  return (
    <header className="site-header">
      <nav className="navbar page-shell" aria-label="Primary navigation">
        <a className="brand" href="#home" aria-label="LintsyPets home">
          <BrandLogo />
        </a>
        <div className="nav-links">
          {links.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <button className="cart-nav-button" type="button" onClick={openCart} aria-label={`Open cart with ${cartCount} items`}>
            <ShoppingCart aria-hidden="true" size={18} />
            <span>Cart</span>
            {cartCount > 0 && <strong>{cartCount}</strong>}
          </button>
          <a className="nav-button nav-shop" href="#products">
            Shop Now
          </a>
        </div>
      </nav>
    </header>
  );
}
