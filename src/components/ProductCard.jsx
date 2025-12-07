import React from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <Link to={`/products/${product.id}`} className="group block">
      <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300 border border-stone-100 h-full flex flex-col">
        <div className="relative aspect-square overflow-hidden bg-stone-100">
          <img
            src={product.image}
            alt={product.name}
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
          />
          {product.category === 'Seasonal' && (
            <span className="absolute top-2 left-2 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full">
              Seasonal
            </span>
          )}
        </div>
        <div className="p-4 flex flex-col flex-grow">
          <div className="text-xs text-green-600 font-medium mb-1 uppercase tracking-wide">
            {product.category}
          </div>
          <h3 className="font-semibold text-stone-900 text-lg mb-1 group-hover:text-green-700 transition-colors">
            {product.name}
          </h3>
          <div className="mt-auto flex items-center justify-between">
            <span className="text-lg font-bold text-stone-900">${product.price.toFixed(2)}</span>
            <button
              onClick={handleAddToCart}
              className="bg-green-50 text-green-700 p-2 rounded-full hover:bg-green-600 hover:text-white transition-colors"
              aria-label="Add to cart"
            >
              <Plus className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};