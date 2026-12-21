// src/App.js
// The frame of the whole site: header, the current page, and footer.

import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import './App.css';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import Events from './pages/Events';
import Shop from './pages/Shop';
import Community from './pages/Community';
import Account from './pages/Account';
import Contact from './pages/Contact';
import Socials from './pages/Socials';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';

// The page animation: each page fades in while sliding up slightly.
// People who turned off motion on their device see no animation.
const animations = `
  @keyframes pageIn {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: none; }
  }
  .page { animation: pageIn 0.4s ease-out; }
  @media (prefers-reduced-motion: reduce) {
    .page { animation: none; }
  }
`;

// Chooses which page to show for the current web address.
function Pages() {
  const { pathname } = useLocation();

  // Start every new page at the top.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    // Changing "key" makes React rebuild this box, which replays the animation.
    <div className="page" key={pathname}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<Events />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/community" element={<Community />} />
        <Route path="/account" element={<Account />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/socials" element={<Socials />} />
        {/* "*" catches any address that doesn't exist. */}
        <Route path="*" element={<h1 style={{ padding: '40px', textAlign: 'center' }}>Page not found</h1>} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    // CartProvider shares the cart with everything inside it.
    <CartProvider>
      <BrowserRouter>
        <style>{animations}</style>
        <div className="App">
          <Header />
          <main>
            <Pages />
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;