import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { CheckCircle, Home, Truck, CreditCard, ChevronRight } from 'lucide-react';

export const Checkout = () => {
  const { cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const total = cartTotal * 1.08;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      clearCart();
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-50 px-4">
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-lg max-w-lg w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-stone-900 mb-4">Order Placed!</h2>
          <p className="text-stone-600 mb-8">
            Thank you for your order. We've received your details and will begin processing your fresh vegetables immediately.
          </p>
          <div className="bg-stone-50 p-4 rounded-lg mb-8 text-left">
            <p className="text-sm text-stone-500 mb-1">Order Number</p>
            <p className="font-mono font-medium text-stone-900">#FH-{Math.floor(Math.random() * 100000)}</p>
          </div>
          <button
            onClick={() => navigate('/')}
            className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center text-sm text-stone-500 mb-8">
        <span>Cart</span>
        <ChevronRight className="h-4 w-4 mx-2" />
        <span className="font-semibold text-green-600">Checkout</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-bold text-stone-900 mb-6">Shipping Details</h2>
          <form id="checkout-form" onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">First Name</label>
                <input required type="text" className="w-full px-4 py-2 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-green-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Last Name</label>
                <input required type="text" className="w-full px-4 py-2 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-green-500" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Email Address</label>
              <input required type="email" className="w-full px-4 py-2 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Street Address</label>
              <input required type="text" className="w-full px-4 py-2 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">City</label>
                <input required type="text" className="w-full px-4 py-2 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-green-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">ZIP Code</label>
                <input required type="text" className="w-full px-4 py-2 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-green-500" />
              </div>
            </div>

            <div className="pt-6 border-t border-stone-200">
              <h2 className="text-2xl font-bold text-stone-900 mb-6">Payment</h2>
              <div className="p-4 border border-green-200 bg-green-50 rounded-lg flex items-center mb-4">
                 <CreditCard className="h-5 w-5 text-green-600 mr-3" />
                 <span className="text-green-800 font-medium">Cash on Delivery</span>
              </div>
              <p className="text-sm text-stone-500">Pay securely when your vegetables arrive at your doorstep.</p>
            </div>
          </form>
        </div>

        <div className="lg:pl-8">
          <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 sticky top-24">
            <h3 className="text-xl font-bold text-stone-900 mb-6">Order Summary</h3>
            <div className="space-y-4 mb-6">
               <div className="flex justify-between text-stone-600">
                  <span>Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
               </div>
               <div className="flex justify-between text-stone-600">
                  <span>Shipping</span>
                  <span className="text-green-600">Free</span>
               </div>
               <div className="flex justify-between text-stone-600">
                  <span>Tax</span>
                  <span>${(cartTotal * 0.08).toFixed(2)}</span>
               </div>
               <div className="border-t border-stone-200 pt-4 flex justify-between items-center">
                  <span className="font-bold text-lg text-stone-900">Total To Pay</span>
                  <span className="font-bold text-2xl text-stone-900">${total.toFixed(2)}</span>
               </div>
            </div>
            
            <button 
               type="submit" 
               form="checkout-form"
               disabled={isProcessing}
               className={`w-full py-4 rounded-xl font-bold text-white text-lg transition-all shadow-lg ${
                 isProcessing ? 'bg-stone-400 cursor-not-allowed' : 'bg-stone-900 hover:bg-stone-800 shadow-stone-200'
               }`}
            >
              {isProcessing ? 'Processing...' : 'Confirm Order'}
            </button>

            <div className="mt-6 grid grid-cols-2 gap-4 text-xs text-stone-500">
              <div className="flex items-center">
                <Home className="h-4 w-4 mr-2" /> <span>Money-back guarantee</span>
              </div>
              <div className="flex items-center">
                <Truck className="h-4 w-4 mr-2" /> <span>Free shipping on all orders</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};