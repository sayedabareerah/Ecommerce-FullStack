"use client";

import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]); // same on server & client

  // After mount, load from localStorage
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const saved = localStorage.getItem("cartItems");
      if (saved) {
        setCartItems(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Failed to load cart from localStorage", e);
    }
  }, []);

  // Save to localStorage whenever cartItems change
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("cartItems", JSON.stringify(cartItems));
      } catch (e) {
        console.error("Failed to save cart to localStorage", e);
      }
    }
  }, [cartItems]);

  const addToCart = (product, { quantity = 1, size = null, store }) => {
  setCartItems((prev) => {
    const existingIndex = prev.findIndex(
      (item) =>
        item.product._id === product._id &&
        item.size === size &&
        item.store === store
    );

    // if item already exists in cart, do NOT increase quantity
    if (existingIndex !== -1) {
      return prev; // ignore extra add
    }

    return [...prev, { product, quantity: 1, size, store }];
  });
};


  const removeFromCart = (productId, size, store) => {
    setCartItems((prev) =>
      prev.filter(
        (item) =>
          !(
            item.product._id === productId &&
            item.size === size &&
            item.store === store
          )
      )
    );
  };

  const clearCartForStore = (store) => {
    setCartItems((prev) => prev.filter((item) => item.store !== store));
  };

  const totalForStore = (store) =>
    cartItems
      .filter((item) => item.store === store)
      .reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        clearCartForStore,
        totalForStore,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
