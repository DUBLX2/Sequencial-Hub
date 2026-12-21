// src/pages/ProductDetail.js
// Shows the one product named in the web address, e.g. /product/11

import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getProduct } from '../data/products';
import { useCart } from '../context/CartContext';

const styles = `
  .detail { max-width: 1000px; margin: 0 auto; padding: 24px 16px; }
  .detail-grid { display: grid; gap: 32px; margin-top: 20px; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); }
  .detail img { width: 100%; border-radius: 10px; transition: transform .3s; }
  .detail img:hover { transform: scale(1.03); }
  .detail button { padding: 12px 18px; border-radius: 6px; border: 1px solid #ccc; cursor: pointer; margin-right: 8px; transition: transform .1s; }
  .detail button:active { transform: scale(.94); }
  .detail .main { background: #0062cc; color: #fff; border: 0; font-weight: bold; }
  .price { font-size: 32px; font-weight: bold; color: #0062cc; }
  .note { animation: pop .3s ease-out; color: #1e7e34; font-weight: bold; }
  @keyframes pop { from { opacity: 0; transform: scale(.8); } }
  @media (prefers-reduced-motion: reduce) { .detail img, .detail button, .note { transition: none; animation: none; } }
`;

function Product({ product }) {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false); // shows the confirmation message

  const add = () => {
    addItem(product.id, quantity);
    setAdded(true);
  };

  // "Buy Now" adds the item and goes straight to the cart.
  const buyNow = () => {
    addItem(product.id, quantity);
    navigate('/cart');
  };

  return (
    <div className="detail">
      <style>{styles}</style>
      <button onClick={() => navigate('/shop')}>← Back to Shop</button>
      <div className="detail-grid">
        <div><img src={product.image} alt={product.name} /></div>
        <div>
          <p>{product.brand}</p>
          <h1>{product.name}</h1>
          <p className="price">R {product.price.toLocaleString()}</p>

          <p>
            <button aria-label="Decrease quantity" onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
            <strong style={{ marginRight: 8 }}>{quantity}</strong>
            <button aria-label="Increase quantity" onClick={() => setQuantity(quantity + 1)}>+</button>
          </p>

          <button onClick={add}>🛒 Add to Cart</button>
          <button className="main" onClick={buyNow}>⚡ Buy Now</button>
          {added && <p className="note" role="status">✓ Added to your cart</p>}
        </div>
      </div>
    </div>
  );
}

export default function ProductDetail() {
  const { id } = useParams();
  const product = getProduct(id);

  if (!product) return <h1 style={{ padding: 40, textAlign: 'center' }}>Product not found</h1>;

  // "key" resets the quantity and message when you switch products.
  return <Product key={product.id} product={product} />;
}