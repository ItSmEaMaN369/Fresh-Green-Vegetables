import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowLeft, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center min-h-[60vh] flex flex-col items-center justify-center">
        <div className="bg-stone-100 p-6 rounded-full mb-6">
          <ShoppingBag className="h-12 w-12 text-stone-400" />
        </div>
        <h2 className="text-2xl font-bold text-stone-900 mb-2">Your cart is empty</h2>
        <p className="text-stone-500 mb-8 max-w-sm">Looks like you haven't added anything to your cart yet. Browse our fresh vegetables to get started.</p>
        <Link
          to="/products"
          className="bg-green-600 text-white px-8 py-3 rounded-full font-medium hover:bg-green-700 transition-colors"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-stone-900 mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items List */}
        <div className="lg:col-span-2 space-y-6">
          {cart.map((item) => (
            <div key={item.id} className="flex flex-col sm:flex-row items-center gap-6 p-6 bg-white rounded-xl shadow-sm border border-stone-100">
              <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-stone-100">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between w-full">
                <div className="space-y-1">
                  <h3 className="text-lg font-semibold text-stone-900">{item.name}</h3>
                  <p className="text-sm text-stone-500 capitalize">{item.category}</p>
                  <p className="text-green-600 font-medium sm:hidden">${item.price.toFixed(2)}</p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-8 mt-4 sm:mt-0">
                  <div className="flex items-center border border-stone-200 rounded-lg">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-2 text-stone-500 hover:text-stone-700"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-2 text-stone-500 hover:text-stone-700"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="text-right hidden sm:block w-20">
                    <p className="font-bold text-stone-900">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-stone-400 hover:text-red-500 transition-colors p-2"
                    aria-label="Remove item"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
          
          <Link to="/products" className="inline-flex items-center text-stone-600 hover:text-green-600 font-medium mt-6">
            <ArrowLeft className="h-4 w-4 mr-2" /> Continue Shopping
          </Link>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-stone-100 p-6 sticky top-24">
            <h2 className="text-xl font-bold text-stone-900 mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Shipping</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Tax (Estimated)</span>
                <span>${(cartTotal * 0.08).toFixed(2)}</span>
              </div>
              <div className="border-t border-stone-200 pt-4 flex justify-between items-center">
                <span className="font-bold text-lg text-stone-900">Total</span>
                <span className="font-bold text-2xl text-stone-900">${(cartTotal * 1.08).toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full bg-green-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-green-200"
            >
              Checkout <ArrowRight className="h-5 w-5" />
            </button>
            
            <div className="mt-6 flex items-center justify-center gap-2 text-stone-400">
              <span className="text-xs">Secure Checkout</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};