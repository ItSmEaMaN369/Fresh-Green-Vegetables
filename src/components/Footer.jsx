import React from 'react';
import { Leaf, Instagram, Facebook, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Leaf className="h-6 w-6 text-green-500" />
              <span className="font-bold text-xl text-white">FreshHarvest</span>
            </div>
            <p className="text-sm">
              Bringing farm-fresh organic vegetables directly to your doorstep. Eat healthy, live better.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-green-400">Home</Link></li>
              <li><Link to="/products" className="hover:text-green-400">Shop All</Link></li>
              <li><Link to="/products?category=Leafy" className="hover:text-green-400">Leafy Greens</Link></li>
              <li><Link to="/products?category=Seasonal" className="hover:text-green-400">Seasonal</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li>123 Green Way</li>
              <li>Farmville, CA 90210</li>
              <li>hello@freshharvest.com</li>
              <li>(555) 123-4567</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-green-400"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="hover:text-green-400"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="hover:text-green-400"><Twitter className="h-5 w-5" /></a>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-stone-800 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} FreshHarvest. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};