// src/pages/Shop.js
// Pick a category, then filter, sort and add products to the cart.

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

// The category tiles. "all" shows every product.
const categories = [
  { id: 'all', icon: '🛍️', name: 'All Products', text: 'Browse everything' },
  { id: 'interior', icon: '🏎️', name: 'Interior', text: 'Seats, dashboards, lighting & more' },
  { id: 'exterior', icon: '✨', name: 'Exterior', text: 'Bumpers, wheels, spoilers & trim' },
  { id: 'products', icon: '🛠️', name: 'Products & Accessories', text: 'Cleaners, chargers, dash cams & more' },
];

// Each price filter is a rule that says whether a price matches.
const priceRanges = {
  all: { label: 'All prices', test: () => true },
  low: { label: 'Under R500', test: (p) => p < 500 },
  mid: { label: 'R500 to R1999', test: (p) => p >= 500 && p < 2000 },
  high: { label: 'R2000 and up', test: (p) => p >= 2000 },
};

// How each sort option compares two products.
const sorters = {
  featured: () => 0,
  'price-low': (a, b) => a.price - b.price,
  'price-high': (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating,
};

const brands = [...new Set(products.map((p) => p.brand))].sort();

// Styles and animations. auto-fill makes the grid fit phones and desktops by itself.
const styles = `
  .shop { max-width: 1200px; margin: 0 auto; padding: 24px 16px; }
  .shop-grid { display: grid; gap: 20px; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); }
  .shop-filters { display: flex; flex-wrap: wrap; gap: 12px; margin: 20px 0; }
  .shop-filters select, .shop button { padding: 10px 14px; border-radius: 6px; border: 1px solid #ccc; cursor: pointer; }
  .card { background: #fff; color: #333; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,.1);
          padding: 16px; text-align: center; animation: rise .4s ease-out backwards;
          transition: transform .2s, box-shadow .2s; }
  .card:hover { transform: translateY(-6px); box-shadow: 0 12px 24px rgba(0,0,0,.15); }
  .card img { width: 100%; border-radius: 6px; cursor: pointer; }
  .shop .add { background: #1e7e34; color: #fff; border: 0; font-weight: bold; transition: transform .1s; }
  .shop .add:active { transform: scale(.92); }
  @keyframes rise { from { opacity: 0; transform: translateY(20px); } }
  @media (prefers-reduced-motion: reduce) { .card { animation: none; transition: none; } }
`;

export default function Shop() {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [category, setCategory] = useState(null); // null = show the category tiles
  const [sortBy, setSortBy] = useState('featured');
  const [brand, setBrand] = useState('all');
  const [price, setPrice] = useState('all');
  const [addedId, setAddedId] = useState(null); // which button says "Added"

  const handleAdd = (id) => {
    addItem(id);
    setAddedId(id);
    setTimeout(() => setAddedId(null), 1200); // switch the button text back
  };

  // First screen: choose a category.
  if (!category) {
    return (
      <div className="shop">
        <style>{styles}</style>
        <h1>Welcome to Our Shop</h1>
        <div className="shop-grid">
          {categories.map((c, i) => (
            <button key={c.id} className="card" style={{ animationDelay: `${i * 80}ms` }} onClick={() => setCategory(c.id)}>
              <div style={{ fontSize: 48 }}>{c.icon}</div>
              <h2>{c.name}</h2>
              <p>{c.text}</p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Apply the category, brand and price filters, then sort.
  const visible = products
    .filter((p) => category === 'all' || p.category === category)
    .filter((p) => brand === 'all' || p.brand === brand)
    .filter((p) => priceRanges[price].test(p.price))
    .sort(sorters[sortBy]);

  return (
    <div className="shop">
      <style>{styles}</style>
      <button onClick={() => setCategory(null)}>← Back to Categories</button>
      <h1>{categories.find((c) => c.id === category).name}</h1>

      <div className="shop-filters">
        <select aria-label="Sort by" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="featured">Featured</option>
          <option value="price-low">Price: low to high</option>
          <option value="price-high">Price: high to low</option>
          <option value="rating">Highest rated</option>
        </select>
        <select aria-label="Price" value={price} onChange={(e) => setPrice(e.target.value)}>
          {Object.entries(priceRanges).map(([key, range]) => (
            <option key={key} value={key}>{range.label}</option>
          ))}
        </select>
        <select aria-label="Brand" value={brand} onChange={(e) => setBrand(e.target.value)}>
          <option value="all">All brands</option>
          {brands.map((b) => <option key={b}>{b}</option>)}
        </select>
      </div>

      <p>Showing {visible.length} products</p>
      <div className="shop-grid">
        {visible.map((p, i) => (
          // The delay makes cards appear one after another.
          <div key={p.id} className="card" style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }}>
            <img src={p.image} alt={p.name} onClick={() => navigate(`/product/${p.id}`)} />
            <small>{p.brand} · ★ {p.rating}</small>
            <h3>{p.name}</h3>
            <p><strong>R {p.price.toLocaleString()}</strong></p>
            <button className="add" onClick={() => handleAdd(p.id)}>
              {addedId === p.id ? '✓ Added' : 'Add to cart'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}