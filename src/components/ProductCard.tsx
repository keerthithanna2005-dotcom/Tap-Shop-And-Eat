/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Heart, Star, Clock, Plus, Sparkles } from 'lucide-react';
import { MenuItem } from '../types';

interface ProductCardProps {
  key?: React.Key;
  menuItem: MenuItem;
  onAddToCart: (item: MenuItem) => void;
  onSelect: (item: MenuItem) => void;
  isFavorite: boolean;
  onToggleFavorite: (itemId: string) => void;
}

export default function ProductCard({
  menuItem,
  onAddToCart,
  onSelect,
  isFavorite,
  onToggleFavorite
}: ProductCardProps) {
  const hasSpiciness = menuItem.spiceLevel !== undefined;
  
  return (
    <div
      id={`product-card-${menuItem.id}`}
      className="group bg-white rounded-3xl p-4 shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all duration-300 flex flex-col h-full relative border border-gray-50"
    >
      {/* Favorite Button Overlay */}
      <button
        id={`fav-btn-${menuItem.id}`}
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite(menuItem.id);
        }}
        className="absolute top-6 right-6 z-10 p-2.5 rounded-full bg-white/90 hover:bg-white text-gray-450 hover:text-red-500 shadow-md transition-all duration-250 cursor-pointer hover:scale-110 active:scale-95"
        aria-label="Save to favourites"
      >
        <Heart className={`w-4.5 h-4.5 transition-transform ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
      </button>

      {/* Product Image Stage */}
      <div 
        onClick={() => onSelect(menuItem)}
        className="h-44 bg-[#F9FAFB] rounded-2xl mb-4 relative overflow-hidden cursor-pointer shrink-0"
      >
        <img
          src={menuItem.image}
          alt={menuItem.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
          referrerPolicy="no-referrer"
          loading="lazy"
        />

        {/* Veg / Non-Veg Badge Indicator & Category */}
        <div className="absolute bottom-3 left-3 flex items-center gap-2">
          {menuItem.isVeg ? (
            <span className="bg-white/95 backdrop-blur-md text-[#228B22] text-[10px] px-2 py-1 rounded-md font-bold flex items-center gap-1 shadow-sm border border-emerald-50">
              <span className="w-2 h-2 rounded-full bg-[#228B22]"></span>
              VEG
            </span>
          ) : (
            <span className="bg-white/95 backdrop-blur-md text-[#FF4444] text-[10px] px-2 py-1 rounded-md font-bold flex items-center gap-1 shadow-sm border border-red-50">
              <span className="w-2 h-2 rounded-full bg-[#FF4444]"></span>
              NON-VEG
            </span>
          )}
        </div>

        {/* Hot/Premium Indicator badge */}
        {menuItem.rating >= 4.9 && (
          <div className="absolute top-3 left-3 bg-[#FF7A00] text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md flex items-center gap-1 shadow-md">
            <Sparkles className="w-3 h-3 fill-white" /> BESTSELLER
          </div>
        )}
      </div>

      {/* Product Details Area */}
      <div className="flex flex-col flex-grow">
        {/* Title and Price */}
        <div className="flex justify-between items-start mb-1 gap-2">
          <h3 
            onClick={() => onSelect(menuItem)}
            className="font-display font-black text-gray-950 group-hover:text-primary text-base md:text-lg cursor-pointer line-clamp-1 hover:underline transition-colors decoration-primary"
          >
            {menuItem.name}
          </h3>
          <span className="font-sans font-extrabold text-lg text-primary shrink-0">
            ₹{menuItem.price}
          </span>
        </div>

        {/* Product Brief Description */}
        <p className="text-gray-500 text-xs font-sans font-normal mb-3.5 line-clamp-2 leading-relaxed flex-grow">
          {menuItem.description}
        </p>

        {/* Spice Level & Calorie counter indicators */}
        <div className="flex items-center justify-between text-[11px] mb-3.5 text-gray-400 border-t border-dashed border-gray-100 pt-3">
          <span className="font-mono text-gray-450 font-medium">🔥 Spice: {hasSpiciness ? '🌶️'.repeat(menuItem.spiceLevel!) || 'Pure Mild' : 'Mild'}</span>
          <span className="bg-gray-100 px-2 py-0.5 rounded text-gray-500">⚡ {menuItem.nutrition.calories} kcal</span>
        </div>

        {/* Rating, Delivery time, & Cart Actions wrapper */}
        <div className="flex items-center justify-between mt-auto pt-1">
          <div className="flex items-center gap-2.5">
            <span className="text-xs font-black text-[#D4A017] flex items-center gap-1 bg-[#D4A017]/10 px-2 py-0.5 rounded-md">
              ★ {menuItem.rating.toFixed(1)}
            </span>
            <span className="text-[11px] text-gray-400 font-medium">{menuItem.deliveryTime} min</span>
          </div>

          <button
            id={`add-btn-${menuItem.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(menuItem);
            }}
            className="bg-gray-100 p-2.5 rounded-xl group-hover:bg-[#FF7A00] group-hover:text-white group-hover:shadow-lg group-hover:shadow-[#FF7A00]/20 transition-all duration-300 cursor-pointer hover:scale-107 text-gray-700"
            aria-label="Add to cart"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
