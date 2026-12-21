// src/components/Header.js
// The bar at the top of every page: logo, navigation and cart.

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import NavButtons from './NavButtons';
import { useCart } from '../context/CartContext';
import './Header.css';

const links = [
  { label: 'Home', to: '/' },
  { label: 'Events', to: '/events' },
  { label: 'Community', to: '/community' },
  { label: 'Shop', to: '/shop' },
  { label: 'Account', to: '/account' },
  { label: 'Socials', to: '/socials' },
];

// The red number on the cart, and its bounce.
const styles = `
  .cart-link { margin-left: auto; margin-right: 20px; color: #fff; text-decoration: none; font-size: 22px; white-space: nowrap; }
  .badge { display: inline-block; margin-left: 6px; min-width: 22px; padding: 0 5px; border-radius: 12px;
           background: #c82333; font-size: 13px; line-height: 22px; text-align: center; animation: bounce .4s ease; }
  @keyframes bounce { 50% { transform: scale(1.5); } }
  @media (prefers-reduced-motion: reduce) { .badge { animation: none; } }
`;

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false); // phone menu open or closed
  const { count } = useCart(); // number of items in the cart

  return (
    <header className="header">
      <style>{styles}</style>
      <Link to="/" className="header-link">
        <h1 className="header-title">Sequencial Hub</h1>
      </Link>
      <button
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
      >
        <span className="hamburger-line"></span>
        <span className="hamburger-line"></span>
        <span className="hamburger-line"></span>
      </button>
      <NavButtons links={links} isOpen={menuOpen} onLinkClick={() => setMenuOpen(false)} />
      <Link to="/cart" className="cart-link" aria-label={`Cart, ${count} items`}>
        🛒 Cart
        {/* A new "key" each time the number changes replays the bounce. */}
        {count > 0 && <span key={count} className="badge">{count}</span>}
      </Link>
    </header>
  );
}