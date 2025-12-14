"use client"

import { useCart } from '@/app/(context)/CartContext';
import Image from 'next/image';
import { Trash2, ShoppingCart } from 'lucide-react';

export default function CartPage() {
  const { 
    cartItems, 
    removeFromCart, 
    updateQuantity, 
    getTotalPrice 
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <ShoppingCart className="mx-auto w-16 h-16 text-gray-300 mb-4" />
        <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
        <p className="text-gray-600 mb-6">Looks like you haven't added any items to your cart yet.</p>
        <a 
          href="/" 
          className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800"
        >
          Continue Shopping
        </a>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-8">Your Cart</h1>
      
      <div className="grid md:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="md:col-span-2 space-y-6">
          {cartItems.map((item, index) => (
            <div 
              key={`${item.id}-${item.color}-${item.storage}`} 
              className="flex items-center bg-white shadow-md rounded-lg p-4"
            >
              <div className="relative w-24 h-24 mr-6">
                <Image 
                  src={item.image} 
                  alt={item.name} 
                  fill 
                  className="object-contain"
                />
              </div>
              
              <div className="flex-grow">
                <h2 className="text-lg font-semibold">{item.name}</h2>
                <p className="text-sm text-gray-600">
                  {item.color} | {item.storage}
                </p>
                <p className="text-lg font-bold">R{item.price.toFixed(2)}</p>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <button 
                    onClick={() => updateQuantity(item, Math.max(1, item.quantity - 1))}
                    className="w-8 h-8 bg-gray-100 rounded-full"
                  >
                    -
                  </button>
                  <span className="mx-4">{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item, item.quantity + 1)}
                    className="w-8 h-8 bg-gray-100 rounded-full"
                  >
                    +
                  </button>
                </div>
                
                <button 
                  onClick={() => removeFromCart(item)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {/* Order Summary */}
        <div className="bg-white shadow-md rounded-lg p-6 h-fit">
          <h2 className="text-xl font-bold mb-4">Order Summary</h2>
          
          <div className="space-y-4">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>R{getTotalPrice().toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            
            <hr className="my-4" />
            
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>R{getTotalPrice().toFixed(2)}</span>
            </div>
          </div>
          
          <button 
            className="w-full bg-black text-white py-3 rounded-lg mt-6 
                       hover:bg-gray-800 transition-colors"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
