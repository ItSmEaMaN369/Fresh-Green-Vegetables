import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, ShieldCheck, Clock } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { products } from '../data';

export const Home = () => {
  const featuredProducts = products.filter(p => p.featured).slice(0, 4);

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative bg-green-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1600"
            alt="Vegetable Market"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Farm Fresh Veggies <br /> Delivered to You
            </h1>
            <p className="text-lg md:text-xl text-green-50 mb-8 max-w-lg">
              Get the crispest, healthiest organic vegetables sourced directly from local farmers. Sustainable, fresh, and delicious.
            </p>
            <Link
              to="/products"
              className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-green-900 bg-green-400 hover:bg-green-300 transition-colors duration-150"
            >
              Shop Now <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-start space-x-4 p-6 bg-white rounded-xl shadow-sm border border-stone-100">
            <div className="p-3 bg-green-100 rounded-lg text-green-600">
              <Truck className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-lg text-stone-900">Free Shipping</h3>
              <p className="text-stone-600 mt-1">On all orders over $50. Fresh to your door.</p>
            </div>
          </div>
          <div className="flex items-start space-x-4 p-6 bg-white rounded-xl shadow-sm border border-stone-100">
            <div className="p-3 bg-green-100 rounded-lg text-green-600">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-lg text-stone-900">Certified Organic</h3>
              <p className="text-stone-600 mt-1">100% organic products, tested and verified.</p>
            </div>
          </div>
          <div className="flex items-start space-x-4 p-6 bg-white rounded-xl shadow-sm border border-stone-100">
            <div className="p-3 bg-green-100 rounded-lg text-green-600">
              <Clock className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-lg text-stone-900">Same Day Delivery</h3>
              <p className="text-stone-600 mt-1">Order before 2 PM for evening delivery.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-stone-900">Seasonal Favorites</h2>
            <p className="text-stone-600 mt-2">The best picks of the month.</p>
          </div>
          <Link to="/products" className="text-green-600 font-medium hover:text-green-700 flex items-center">
            View all <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
      
      {/* Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-stone-900 rounded-2xl overflow-hidden relative">
          <div className="absolute inset-0">
             <img src="https://images.unsplash.com/photo-1595855709915-445676d2a275?auto=format&fit=crop&q=80&w=1600" className="w-full h-full object-cover opacity-40 mix-blend-overlay" alt="Vegetables"/>
          </div>
          <div className="relative z-10 px-8 py-16 md:px-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Join our Green Community</h2>
            <p className="text-stone-300 max-w-2xl mx-auto mb-8">
              Subscribe to get weekly recipes, farming updates, and exclusive discounts on your favorite vegetables.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="px-4 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-green-500 w-full"
              />
              <button className="px-6 py-3 bg-green-500 text-white font-semibold rounded-full hover:bg-green-600 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};