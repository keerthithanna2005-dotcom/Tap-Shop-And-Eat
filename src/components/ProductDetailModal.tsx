/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { X, Star, Clock, Minus, Plus, Flame, Sparkles, Check, Coffee } from 'lucide-react';
import { MenuItem } from '../types';

interface ProductDetailModalProps {
  menuItem: MenuItem | null;
  onClose: () => void;
  onAddToCart: (item: MenuItem, quantity: number, customizations: {
    extraChutney: boolean;
    extraSambar: boolean;
    gheeAddon: boolean;
    sweetAddon: boolean;
    spiceLevel: number;
  }) => void;
}

export default function ProductDetailModal({
  menuItem,
  onClose,
  onAddToCart
}: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [extraChutney, setExtraChutney] = useState(false);
  const [extraSambar, setExtraSambar] = useState(false);
  const [gheeAddon, setGheeAddon] = useState(false);
  const [sweetAddon, setSweetAddon] = useState(false);
  const [spiceLevel, setSpiceLevel] = useState(1); // 1 = Medium by default or menuItem default

  // Reset states on item change
  useEffect(() => {
    if (menuItem) {
      setQuantity(1);
      setExtraChutney(false);
      setExtraSambar(false);
      setGheeAddon(false);
      setSweetAddon(false);
      setSpiceLevel(menuItem.spiceLevel !== undefined ? menuItem.spiceLevel : 1);
    }
  }, [menuItem]);

  // Handle escape press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!menuItem) return null;

  // Pricing calculations
  const basePrice = menuItem.price;
  const addonCost = 
    (extraChutney ? 15 : 0) + 
    (extraSambar ? 20 : 0) + 
    (gheeAddon ? 30 : 0) + 
    (sweetAddon ? 40 : 0);
  
  const unitPrice = basePrice + addonCost;
  const totalPrice = unitPrice * quantity;

  const handleAdd = () => {
    onAddToCart(menuItem, quantity, {
      extraChutney,
      extraSambar,
      gheeAddon,
      sweetAddon,
      spiceLevel
    });
    onClose();
  };

  return (
    <div id="detail-modal-backdrop" className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      {/* Light Dismiss Container */}
      <div 
        onClick={onClose}
        className="absolute inset-0 cursor-default" 
      />

      {/* Modal Dialog Window */}
      <div 
        id="detail-modal-dialog"
        className="relative bg-white rounded-3xl overflow-hidden shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col z-10 animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Close Button Floating */}
        <button
          id="close-modal-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/50 text-white hover:bg-black/75 transition-colors cursor-pointer shadow-lg"
          aria-label="Close details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable Container */}
        <div className="overflow-y-auto flex-grow">
          {/* Top visual graphic with large image */}
          <div className="relative h-64 sm:h-72 w-full bg-gray-100">
            <img
              src={menuItem.image}
              alt={menuItem.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-5 sm:p-6" />
            
            {/* Quick Badges stacked on image */}
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  {menuItem.isVeg ? (
                    <div className="veg-box bg-white scale-110">
                      <div className="veg-circle"></div>
                    </div>
                  ) : (
                    <div className="nonveg-box bg-white scale-110">
                      <div className="nonveg-triangle"></div>
                    </div>
                  )}
                  <span className="text-xs font-mono font-black tracking-widest uppercase text-amber-400 bg-black/40 px-2 py-0.5 rounded backdrop-blur-xs">
                    {menuItem.category}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black font-display tracking-tight text-white mt-1.5 drop-shadow-sm">
                  {menuItem.name}
                </h2>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-gray-300 block leading-none font-bold">BASE RATE</span>
                <span className="text-2xl font-black font-sans text-primary-hover">₹{menuItem.price}</span>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-6 space-y-6">
            {/* Quick parameters / metadata */}
            <div className="flex flex-wrap gap-4 items-center justify-between border-b border-gray-100 pb-4 text-sm font-medium text-gray-700">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                <span className="font-bold text-gray-900">{menuItem.rating.toFixed(1)}</span>
                <span className="text-gray-400 text-xs font-normal">({menuItem.reviewsCount} organic reviews)</span>
              </div>

              <div className="flex items-center gap-1.5 text-gray-500">
                <Clock className="w-4 h-4 text-primary" />
                <span>Steaming fresh delivery in <strong>{menuItem.deliveryTime} mins</strong></span>
              </div>
            </div>

            {/* General Food Description */}
            <div className="space-y-2">
              <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider font-mono">Traditional Notes</h4>
              <p className="text-sm text-gray-600 leading-relaxed font-sans font-normal">
                {menuItem.description}
              </p>
            </div>

            {/* Ingredients Tags section */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider font-mono">Core Ingredients</h4>
              <div className="flex flex-wrap gap-1.5">
                {menuItem.ingredients.map((ing, i) => (
                  <span 
                    key={i} 
                    className="bg-gray-100 text-gray-800 text-xs px-2.5 py-1 rounded-full font-medium"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            {/* Spice and Nutrients bento row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Nutrients Box */}
              <div className="bg-orange-50/50 p-4 rounded-2xl border border-orange-100/50 space-y-2.5">
                <h4 className="text-xs font-bold text-primary uppercase tracking-wider font-mono flex items-center gap-1">
                  <Coffee className="w-3.5 h-3.5" /> Nutritional Info
                </h4>
                <div className="grid grid-cols-4 gap-2 text-center">
                  <div className="bg-white p-1 rounded border border-orange-100">
                    <span className="text-[10px] text-gray-400 block font-mono">CAL</span>
                    <span className="text-xs font-bold font-sans text-gray-800">{menuItem.nutrition.calories}</span>
                  </div>
                  <div className="bg-white p-1 rounded border border-orange-100">
                    <span className="text-[10px] text-gray-400 block font-mono">PROT</span>
                    <span className="text-xs font-bold font-sans text-gray-800">{menuItem.nutrition.protein}</span>
                  </div>
                  <div className="bg-white p-1 rounded border border-orange-100">
                    <span className="text-[10px] text-gray-400 block font-mono">CARB</span>
                    <span className="text-xs font-bold font-sans text-gray-800">{menuItem.nutrition.carbs}</span>
                  </div>
                  <div className="bg-white p-1 rounded border border-orange-100">
                    <span className="text-[10px] text-gray-400 block font-mono">FATS</span>
                    <span className="text-xs font-bold font-sans text-gray-800">{menuItem.nutrition.fat}</span>
                  </div>
                </div>
              </div>

              {/* Spice levels Override */}
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 space-y-2.5">
                <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider font-mono flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-red-500" /> Choose Spice Level
                </h4>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { val: 1, label: '🌶️ Mild' },
                    { val: 2, label: '🌶️🌶️ Medium' },
                    { val: 3, label: '🌶️🌶️🌶️ Spicy' }
                  ].map((lvl) => (
                    <button
                      key={lvl.val}
                      type="button"
                      onClick={() => setSpiceLevel(lvl.val)}
                      className={`py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                        spiceLevel === lvl.val
                          ? 'bg-red-500 text-white shadow-sm font-bold scale-102'
                          : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-100'
                      }`}
                    >
                      {lvl.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Customizations Add-on Checkbox List */}
            {menuItem.customizerOptions && (
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                  <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest font-display">Special Customizations</h4>
                  <span className="bg-secondary/10 text-secondary px-2 py-0.5 rounded text-[10px] uppercase font-black tracking-wide">ADD-ONS</span>
                </div>

                <div className="space-y-2.5">
                  {/* Extra Chutney */}
                  {menuItem.customizerOptions.extraChutney && (
                    <label className="flex items-center justify-between bg-white/50 border border-gray-100 rounded-xl px-4 py-2.5 hover:bg-orange-50/20 cursor-pointer transition-colors">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={extraChutney}
                          onChange={(e) => setExtraChutney(e.target.checked)}
                          className="rounded text-primary focus:ring-primary w-4.5 h-4.5"
                        />
                        <div>
                          <p className="text-xs font-bold text-gray-800">Fresh Coconut / Tomato Ginger Chutneys Cup</p>
                          <span className="text-[10px] text-[#228B22] font-semibold">Veg 🍃 • House Special recipe</span>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-gray-900">+ ₹15</span>
                    </label>
                  )}

                  {/* Extra Sambar */}
                  {menuItem.customizerOptions.extraSambar && (
                    <label className="flex items-center justify-between bg-white/50 border border-gray-100 rounded-xl px-4 py-2.5 hover:bg-orange-50/20 cursor-pointer transition-colors">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={extraSambar}
                          onChange={(e) => setExtraSambar(e.target.checked)}
                          className="rounded text-primary focus:ring-primary w-4.5 h-4.5"
                        />
                        <div>
                          <p className="text-xs font-bold text-gray-800">Extra Bowl of Spiced Lentil Sambar</p>
                          <span className="text-[10px] text-[#228B22] font-semibold">Tugged on fresh drumsticks</span>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-gray-900">+ ₹20</span>
                    </label>
                  )}

                  {/* Ghee Add-on */}
                  {menuItem.customizerOptions.gheeAddon && (
                    <label className="flex items-center justify-between bg-white/50 border border-gray-100 rounded-xl px-4 py-2.5 hover:bg-orange-50/20 cursor-pointer transition-colors">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={gheeAddon}
                          onChange={(e) => setGheeAddon(e.target.checked)}
                          className="rounded text-primary focus:ring-primary w-4.5 h-4.5"
                        />
                        <div>
                          <p className="text-xs font-bold text-gray-800">Generous Top Up of Aromatic Desi Ghee</p>
                          <span className="text-[10px] text-amber-600 font-semibold">100% Organic Clarified Cow Butter</span>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-gray-900">+ ₹30</span>
                    </label>
                  )}

                  {/* Sweet Add-on */}
                  {menuItem.customizerOptions.sweetAddon && (
                    <label className="flex items-center justify-between bg-white/50 border border-gray-100 rounded-xl px-4 py-2.5 hover:bg-orange-50/20 cursor-pointer transition-colors">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={sweetAddon}
                          onChange={(e) => setSweetAddon(e.target.checked)}
                          className="rounded text-primary focus:ring-primary w-4.5 h-4.5"
                        />
                        <div>
                          <p className="text-xs font-bold text-gray-800">Aromatic Mini Kesari / Elaneer Payasam Cup</p>
                          <span className="text-[10px] text-gray-400">Sweet finish to complete meals</span>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-gray-900">+ ₹40</span>
                    </label>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action Tray Bottom Fixed panel */}
        <div className="border-t border-gray-100 bg-gray-50/80 backdrop-blur-md p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 z-10">
          {/* Quantity customizers controller */}
          <div className="flex items-center gap-3.5 bg-white border border-gray-200 rounded-2xl p-1.5 shadow-xs w-full sm:w-auto justify-between sm:justify-start">
            <span className="text-xs font-bold font-mono text-gray-400 ml-2 uppercase">Quantity</span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-9 h-9 flex items-center justify-center rounded-xl bg-gray-100 text-gray-600 hover:bg-gray-200 active:scale-95 cursor-pointer"
                disabled={quantity <= 1}
              >
                <Minus className="w-4 h-4" />
              </button>
              <strong className="text-base font-black w-6 text-center text-gray-900">{quantity}</strong>
              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
                className="w-9 h-9 flex items-center justify-center rounded-xl bg-gray-100 text-gray-600 hover:bg-gray-200 active:scale-95 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Checkout pricing details and Action Trigger buttons */}
          <div className="flex items-center gap-4 w-full sm:w-auto shrink-0">
            <div className="text-left shrink-0">
              <span className="text-[10px] text-gray-400 block font-bold font-mono">TOTAL ESTIMATE</span>
              <span className="text-2xl font-extrabold text-primary font-sans leading-tight">₹{totalPrice}</span>
            </div>

            <button
              id="confirm-modal-add-btn"
              onClick={handleAdd}
              className="flex-grow sm:flex-grow-0 px-8 py-3.5 bg-gradient-to-r from-orange-500 to-primary text-white text-sm font-bold rounded-2xl hover:from-primary hover:to-orange-600 active:scale-98 transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer cursor-pointers ring-2 ring-orange-100"
            >
              <Sparkles className="w-4 h-4" />
              <span>Confirm &amp; Add</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
