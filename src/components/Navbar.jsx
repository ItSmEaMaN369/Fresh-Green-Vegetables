import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ShoppingBasket, Menu, X, Leaf } from "lucide-react";
import { useCart } from "../context/CartContext";

export const Navbar = () => {
  const { cartCount } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path
      ? "text-green-600 font-semibold"
      : "text-stone-600 hover:text-green-600";

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <Leaf className="h-8 w-8 text-green-600" />
            <span className="text-xl font-bold text-stone-800 tracking-tight">
              FreshHarvest
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            <Link to="/" className={`${isActive("/")} transition-colors`}>
              Home
            </Link>
            <Link
              to="/products"
              className={`${isActive("/products")} transition-colors`}
            >
              Shop
            </Link>

            <Link
              to="/cart"
              className="relative flex items-center text-stone-600 hover:text-green-600 transition-colors"
            >
              <ShoppingBasket className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-green-600 px-1 text-xs font-semibold text-white">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-2 md:hidden">
            <Link to="/cart" className="relative p-2 text-stone-600">
              <ShoppingBasket className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-green-600 px-1 text-[10px] font-semibold text-white">
                  {cartCount}
                </span>
              )}
            </Link>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-stone-600 hover:bg-stone-100 transition"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-white border-t border-stone-100 px-4 py-3 space-y-1">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="block rounded-lg px-4 py-2 text-base font-medium text-stone-700 hover:bg-stone-50 hover:text-green-600 transition"
          >
            Home
          </Link>
          <Link
            to="/products"
            onClick={() => setIsOpen(false)}
            className="block rounded-lg px-4 py-2 text-base font-medium text-stone-700 hover:bg-stone-50 hover:text-green-600 transition"
          >
            Shop
          </Link>
        </div>
      </div>
    </nav>
  );
};
