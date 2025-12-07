import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Minus, Plus, ShoppingBasket, ArrowLeft, Heart } from 'lucide-react';
import { products } from '../data';
import { useCart } from '../context/CartContext';

export const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-stone-900">Product not found</h2>
        <button 
          onClick={() => navigate('/products')}
          className="mt-4 text-green-600 hover:underline"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const increment = () => setQuantity(q => q + 1);
  const decrement = () => setQuantity(q => (q > 1 ? q - 1 : 1));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center text-stone-500 hover:text-stone-900 mb-8 transition-colors"
      >
        <ArrowLeft className="h-4 w-4 mr-2" /> Back
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
        {/* Image Section */}
        <div className="space-y-4">
          <div className="aspect-square bg-stone-100 rounded-2xl overflow-hidden">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-3 gap-4">
            {/* Thumbnails placeholder since we only have one image per product in data */}
            {[...Array(3)].map((_, i) => (
               <div key={i} className={`aspect-square rounded-lg overflow-hidden bg-stone-100 ${i===0 ? 'ring-2 ring-green-500' : 'opacity-60'}`}>
                 <img src={product.image} alt="" className="w-full h-full object-cover" />
               </div>
            ))}
          </div>
        </div>

        {/* Info Section */}
        <div className="flex flex-col">
          <div className="mb-2">
             <span className="inline-block px-3 py-1 text-xs font-semibold text-green-700 bg-green-100 rounded-full uppercase tracking-wide">
               {product.category}
             </span>
          </div>
          <h1 className="text-4xl font-bold text-stone-900 mb-4">{product.name}</h1>
          <p className="text-stone-600 text-lg leading-relaxed mb-8">
            {product.description}
          </p>

          <div className="flex items-center justify-between mb-8 p-6 bg-stone-50 rounded-xl border border-stone-100">
             <div className="flex flex-col">
                <span className="text-sm text-stone-500">Price per unit</span>
                <span className="text-3xl font-bold text-stone-900">${product.price.toFixed(2)}</span>
             </div>
             <div className="flex items-center space-x-4">
               <div className="flex items-center bg-white border border-stone-200 rounded-lg">
                 <button 
                   onClick={decrement}
                   className="p-3 text-stone-600 hover:text-green-600 transition-colors"
                 >
                   <Minus className="h-5 w-5" />
                 </button>
                 <span className="w-12 text-center font-semibold text-lg">{quantity}</span>
                 <button 
                   onClick={increment}
                   className="p-3 text-stone-600 hover:text-green-600 transition-colors"
                 >
                   <Plus className="h-5 w-5" />
                 </button>
               </div>
             </div>
          </div>

          <div className="flex gap-4 mb-10">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-green-600 text-white py-4 px-6 rounded-xl font-bold text-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-3 shadow-lg shadow-green-200"
            >
              <ShoppingBasket className="h-6 w-6" /> Add to Cart - ${(product.price * quantity).toFixed(2)}
            </button>
            <button className="p-4 rounded-xl border border-stone-200 text-stone-400 hover:text-red-500 hover:border-red-200 transition-colors">
              <Heart className="h-6 w-6" />
            </button>
          </div>

          <div className="border-t border-stone-200 pt-8 mt-auto">
            <h3 className="font-semibold text-stone-900 mb-4 text-lg">Nutritional Information (per 100g)</h3>
            <div className="grid grid-cols-4 gap-4">
              <div className="text-center p-4 bg-stone-50 rounded-lg">
                <span className="block text-2xl font-bold text-stone-800">{product.nutrition.calories}</span>
                <span className="text-xs text-stone-500 uppercase font-medium">Calories</span>
              </div>
              <div className="text-center p-4 bg-stone-50 rounded-lg">
                <span className="block text-2xl font-bold text-stone-800">{product.nutrition.protein}</span>
                <span className="text-xs text-stone-500 uppercase font-medium">Protein</span>
              </div>
              <div className="text-center p-4 bg-stone-50 rounded-lg">
                <span className="block text-2xl font-bold text-stone-800">{product.nutrition.carbs}</span>
                <span className="text-xs text-stone-500 uppercase font-medium">Carbs</span>
              </div>
              <div className="text-center p-4 bg-stone-50 rounded-lg">
                <span className="block text-2xl font-bold text-stone-800">{product.nutrition.fat}</span>
                <span className="text-xs text-stone-500 uppercase font-medium">Fat</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};