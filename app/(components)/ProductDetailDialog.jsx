"use client"

import Image from 'next/image';
import { useState } from 'react';
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/app/(context)/CartContext';

export default function ProductDetailDialog({ product, children }) {
  const [selectedColor, setSelectedColor] = useState('white');
  const [selectedStorage, setSelectedStorage] = useState('128 GB');
  const [quantity, setQuantity] = useState(1);
  const { name, price, images, description, id } = product;
  const { addToCart } = useCart();

  const storageOptions = ['128 GB', '256 GB', '512 GB'];
  const colorOptions = ['white', 'red'];

  const handleQuantityChange = (type) => {
    if (type === 'decrease' && quantity > 1) {
      setQuantity(prev => prev - 1);
    } else if (type === 'increase') {
      setQuantity(prev => prev + 1);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <div className="grid grid-cols-2 gap-8 p-6">
          {/* Left side - Images */}
          <div className="space-y-4">
            <div className="relative h-80 w-full bg-gray-100 rounded-lg">
              <Image
                src={images[0]}
                alt={name}
                fill
                className="object-contain p-4"
                priority
              />
            </div>
            <div className="flex gap-4">
              {images.slice(0, 3).map((image, index) => (
                <div key={index} className="relative h-20 w-20 bg-gray-100 rounded-lg cursor-pointer">
                  <Image
                    src={image}
                    alt={`${name} view ${index + 1}`}
                    fill
                    className="object-contain p-2"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right side - Details */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">{name}</h2>
            
            {/* Color Selection */}
            <div className="space-y-2">
              <p className="text-sm text-gray-600">color: ({selectedColor})</p>
              <div className="flex gap-3">
                {colorOptions.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-8 h-8 rounded-full border-2 ${
                      selectedColor === color ? 'border-black' : 'border-gray-200'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            {/* Storage Selection */}
            <div className="space-y-2">
              <div className="flex gap-3">
                {storageOptions.map((storage) => (
                  <button
                    key={storage}
                    onClick={() => setSelectedStorage(storage)}
                    className={`px-4 py-2 rounded-lg ${
                      selectedStorage === storage
                        ? 'bg-black text-white'
                        : 'bg-gray-100 text-gray-900'
                    }`}
                  >
                    {storage}
                  </button>
                ))}
              </div>
            </div>

            {/* Product Description */}
            <p className="text-sm text-gray-600">{description}</p>

            {/* Quantity and Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => handleQuantityChange('decrease')}
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
                >
                  -
                </button>
                <span className="text-lg font-medium">{quantity}</span>
                <button
                  onClick={() => handleQuantityChange('increase')}
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
                >
                  +
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total:</p>
                  <p className="text-2xl font-bold">R{(price * quantity).toFixed(2)}</p>
                </div>
<button 
  onClick={() => addToCart({
    id,
    name,
    price,
    color: selectedColor,
    storage: selectedStorage,
    quantity,
    image: images[0]
  })}
  className="bg-black text-white px-6 py-3 rounded-lg font-medium 
             flex items-center gap-2 hover:bg-gray-800">
  <ShoppingCart size={18} />
  Add to Cart
</button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
