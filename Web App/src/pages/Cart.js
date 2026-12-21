// src/pages/Cart.js
// Shows what is in the shared cart and what it costs.

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const FREE_SHIPPING_OVER = 5000; // rand
const SHIPPING_FEE = 150;

const styles = `
  .cart { max-width: 800px; margin: 0 auto; padding: 24px 16px; }
  .row { display: flex; flex-wrap: wrap; gap: 16px; align-items: center; background: #fff; color: #333;
         padding: 14px; margin-bottom: 12px; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,.1);
         animation: slide .35s ease-out; }
  .row img { width: 80px; border-radius: 6px; }
  .row .name { flex: 1; min-width: 150px; }
  .cart button { padding: 8px 14px; border-radius: 6px; border: 1px solid #ccc; cursor: pointer; }
  .cart button:disabled { cursor: not-allowed; }
  .summary { text-align: right; margin-top: 24px; }
  @keyframes slide { from { opacity: 0; transform: translateX(-20px); } }
  @media (prefers-reduced-motion: reduce) { .row { animation: none; } }
`;

// Writes a number as rand with two decimals.
const rand = (n) => `R ${n.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default function Cart() {
  const navigate = useNavigate();
  const { items, count, subtotal, updateQuantity, removeItem } = useCart();

  if (items.length === 0) {
    return (
      <div className="cart" style={{ textAlign: 'center' }}>
        <style>{styles}</style>
        <h2>🛒 Your cart is empty</h2>
        <button onClick={() => navigate('/shop')}>Continue Shopping</button>
      </div>
    );
  }

  const shipping = subtotal > FREE_SHIPPING_OVER ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;
  // Prices include 15% VAT, so this works out the VAT already inside the total.
  const vat = (total * 15) / 115;

  return (
    <div className="cart">
      <style>{styles}</style>
      <h1>Shopping Cart ({count} {count === 1 ? 'item' : 'items'})</h1>

      {items.map((item) => (
        <div key={item.id} className="row">
          <img src={item.image} alt={item.name} />
          <div className="name">
            <strong>{item.name}</strong>
            <div>{rand(item.price)} each</div>
          </div>
          <div>
            <button aria-label="Decrease quantity" onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
            <strong style={{ margin: '0 10px' }}>{item.quantity}</strong>
            <button aria-label="Increase quantity" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
          </div>
          <strong>{rand(item.price * item.quantity)}</strong>
          <button onClick={() => removeItem(item.id)}>Remove</button>
        </div>
      ))}

      <div className="summary">
        <p>Subtotal: {rand(subtotal)}</p>
        <p>Shipping: {shipping === 0 ? 'FREE' : rand(shipping)}</p>
        <h2>Total: {rand(total)}</h2>
        <p><small>Includes VAT of {rand(vat)}</small></p>
        {/* Stays off until real payments are built. */}
        <button disabled>Checkout coming soon</button>
      </div>
    </div>
  );
}