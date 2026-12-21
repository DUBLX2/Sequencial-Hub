// src/context/CartContext.js
// One shared shopping cart that any page can read or change.

import React, { createContext, useContext, useEffect, useState } from 'react';
import { getProduct } from '../data/products';

const CartContext = createContext(null);
const STORAGE_KEY = 'sequencial-cart'; // name the cart is saved under in the browser

// Reads the saved cart. Returns an empty cart if nothing is saved or it is damaged.
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  // We only store ids and quantities, for example { id: 3, quantity: 2 }.
  // Names and prices always come from products.js, so they stay up to date.
  const [lines, setLines] = useState(loadCart);

  // Save the cart every time it changes, so it survives a page refresh.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Saving can fail (e.g. storage blocked). The cart still works until refresh.
    }
  }, [lines]);

  // Adds a product, or increases its quantity if it is already in the cart.
  const addItem = (id, quantity = 1) => {
    setLines((current) => {
      const exists = current.some((line) => line.id === id);
      if (exists) {
        return current.map((line) =>
          line.id === id ? { ...line, quantity: line.quantity + quantity } : line
        );
      }
      return [...current, { id, quantity }];
    });
  };

  const removeItem = (id) => setLines((current) => current.filter((line) => line.id !== id));

  // Setting a quantity of 0 or less removes the product.
  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) return removeItem(id);
    setLines((current) => current.map((line) => (line.id === id ? { ...line, quantity } : line)));
  };

  // Full product details plus quantity. Products that no longer exist are skipped.
  const items = lines
    .filter((line) => getProduct(line.id))
    .map((line) => ({ ...getProduct(line.id), quantity: line.quantity }));

  const count = items.reduce((sum, item) => sum + item.quantity, 0); // for the header badge
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{ items, count, subtotal, addItem, removeItem, updateQuantity }}>
      {children}
    </CartContext.Provider>
  );
}

// Pages call useCart() to get the cart.
export const useCart = () => useContext(CartContext);