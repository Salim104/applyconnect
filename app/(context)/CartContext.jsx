"use client"

import React, { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  // Load cart from localStorage on initial render
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product) => {
    // Check if product already exists in cart
    const existingItemIndex = cartItems.findIndex(
      item => 
        item.id === product.id && 
        item.color === product.color && 
        item.storage === product.storage
    );

    if (existingItemIndex > -1) {
      // If product exists, update quantity
      const updatedCartItems = [...cartItems];
      updatedCartItems[existingItemIndex].quantity += product.quantity;
      setCartItems(updatedCartItems);
    } else {
      // If product doesn't exist, add new item
      setCartItems([...cartItems, product]);
    }
  };

  const removeFromCart = (productToRemove) => {
    setCartItems(cartItems.filter(item => 
      !(item.id === productToRemove.id && 
        item.color === productToRemove.color && 
        item.storage === productToRemove.storage)
    ));
  };

  const updateQuantity = (product, newQuantity) => {
    const updatedCartItems = cartItems.map(item => 
      (item.id === product.id && 
       item.color === product.color && 
       item.storage === product.storage)
        ? { ...item, quantity: newQuantity }
        : item
    );
    setCartItems(updatedCartItems);
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  return (
    <CartContext.Provider value={{ 
      cartItems, 
      addToCart, 
      removeFromCart, 
      updateQuantity, 
      clearCart,
      getTotalItems,
      getTotalPrice
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
