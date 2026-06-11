/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShoppingBag, Search, Heart, User, Menu, X, Landmark, PhoneCall } from 'lucide-react';

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  cartCount: number;
  onCartClick: () => void;
  onSearchClick: () => void;
  wishlistCount: number;
  onWishlistClick: () => void;
}

export default function Header({
  currentTab,
  setCurrentTab,
  cartCount,
  onCartClick,
  onSearchClick,
  wishlistCount,
  onWishlistClick
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'South Indian Menu' },
    { id: 'meals', label: 'Signature Meals' },
    { id: 'offers', label: 'Hot Offers' },
    { id: 'catering', label: 'Catering Services' },
    { id: 'about', label: 'Our Story' },
    { id: 'contact', label: 'Contact Us' }
  ];

  const handleNavClick = (id: string) => {
    setCurrentTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header id="main-header" className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18">
            {/* Logo Section */}
            <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => handleNavClick('home')}>
              <div className="flex items-center gap-2">
                <div id="logo-badge" className="relative flex items-center justify-center w-10 h-10 bg-[#FF7A00] rounded-xl shadow-md text-white font-bold text-xl">
                  <span>T</span>
                </div>
                <div>
                  <h1 className="text-xl md:text-2xl font-black text-[#1F2937] tracking-tighter leading-none">
                    TAP SHOP &amp; EAT
                  </h1>
                  <span className="text-[9.5px] uppercase font-mono tracking-wider text-secondary block font-bold leading-none mt-1">
                    Authentic South Indian
                  </span>
                </div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav id="desktop-nav" className="hidden lg:flex space-x-1 xl:space-x-4">
              {navItems.map((item) => {
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    id={`nav-item-${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    className={`relative px-3.5 py-2 rounded-lg font-sans text-sm font-semibold transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'text-[#FF7A00] bg-orange-50/50'
                        : 'text-gray-650 hover:text-[#FF7A00] hover:bg-gray-50/50'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-3.5 right-3.5 h-0.5 bg-[#FF7A00] rounded-full" />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Icons Actions Wrapper */}
            <div id="header-actions" className="flex items-center gap-1.5 sm:gap-3.5">
              {/* Search Toggle icon button */}
              <button
                id="search-btn"
                onClick={onSearchClick}
                className="p-2 md:p-2.5 rounded-full text-gray-500 hover:text-primary hover:bg-gray-100 transition-colors duration-200 cursor-pointer"
                aria-label="Search food"
              >
                <Search className="w-5 h-5 md:w-5.5 md:h-5.5" />
              </button>

              {/* Wishlist button */}
              <button
                id="wishlist-btn"
                onClick={onWishlistClick}
                className="relative p-2 md:p-2.5 rounded-full text-gray-500 hover:text-red-500 hover:bg-red-50/50 transition-colors duration-200 cursor-pointer"
                aria-label="Favorites"
              >
                <Heart className={`w-5 h-5 md:w-5.5 md:h-5.5 ${wishlistCount > 0 ? 'fill-red-500 text-red-500' : ''}`} />
                {wishlistCount > 0 && (
                  <span className="absolute top-1 right-1 bg-red-500 text-white font-sans text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center animate-pulse">
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Cart Bag option button */}
              <button
                id="cart-btn"
                onClick={onCartClick}
                className="relative p-2 md:p-2.5 rounded-xl bg-orange-50 text-primary hover:bg-primary hover:text-white transition-all duration-300 shadow-sm hover:shadow-md border border-orange-100 flex items-center gap-1.5 cursor-pointer group"
                aria-label="Cart"
              >
                <ShoppingBag className="w-5 h-5 md:w-5.5 md:h-5.5 group-hover:scale-110 transition-transform duration-200" />
                <span className="hidden sm:inline font-sans text-sm font-bold">Cart</span>
                <span className="bg-primary text-white group-hover:bg-white group-hover:text-primary font-sans text-xs font-black rounded-full min-w-5 h-5 px-1 flex items-center justify-center transition-colors">
                  {cartCount}
                </span>
              </button>

              {/* Mobile Menu Toggle burger button */}
              <button
                id="mobile-menu-toggle"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-gray-500 hover:text-primary hover:bg-gray-100 lg:hidden cursor-pointer"
                aria-label="Open menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div id="mobile-menu" className="lg:hidden bg-white border-b border-gray-100 shadow-lg absolute top-20 left-0 w-full z-50">
            <div className="px-4 pt-3 pb-6 space-y-1 sm:px-6 divide-y divide-gray-50">
              <div className="py-2">
                {navItems.map((item) => {
                  const isActive = currentTab === item.id;
                  return (
                    <button
                      key={item.id}
                      id={`mobile-nav-item-${item.id}`}
                      onClick={() => handleNavClick(item.id)}
                      className={`block w-full text-left px-4 py-3 rounded-xl font-sans text-base font-medium transition-all duration-150 ${
                        isActive
                          ? 'bg-primary/10 text-primary font-bold shadow-sm'
                          : 'text-gray-700 hover:bg-gray-50 hover:text-primary'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 px-4 flex flex-col gap-3">
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <PhoneCall className="w-4 h-4 text-secondary" />
                  <span>Call to order: <strong className="text-gray-900">+91 98765 43210</strong></span>
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-500">
                  <span className="w-2.5 h-2.5 rounded-full bg-secondary inline-block animate-ping"></span>
                  <span>Kitchens live. Delivers in 20-30 mins!</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
