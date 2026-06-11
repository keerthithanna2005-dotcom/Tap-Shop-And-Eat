/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { X, ShoppingBag, Trash2, Plus, Minus, Ticket, MapPin, Sparkles, Check, ChevronRight } from 'lucide-react';
import { CartItem, Coupon } from '../types';
import { COUPONS } from '../data';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (index: number, newQuantity: number) => void;
  onRemoveItem: (index: number) => void;
  onCheckout: (address: string, finalTotal: number, discountAmount: number) => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout
}: CartDrawerProps) {
  const [couponCode, setCouponCode] = useState('');
  const [activeCoupon, setActiveCoupon] = useState<Coupon | null>(null);
  const [couponError, setCouponError] = useState('');
  const [address, setAddress] = useState('Flat 402, Kaveri Apartments, Hi-Tech City, Hyderabad - 500081');
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [tempAddress, setTempAddress] = useState(address);

  // Close drawer with Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Calculators
  const calculateCartSubtotal = () => {
    return cartItems.reduce((acc, item) => {
      const basePrice = item.menuItem.price;
      const addonCost = 
        (item.customization.extraChutney ? 15 : 0) + 
        (item.customization.extraSambar ? 20 : 0) + 
        (item.customization.gheeAddon ? 30 : 0) + 
        (item.customization.sweetAddon ? 40 : 0);
      return acc + (basePrice + addonCost) * item.quantity;
    }, 0);
  };

  const subtotal = calculateCartSubtotal();

  // Validate coupon
  const handleApplyCoupon = (codeToApply: string) => {
    const code = codeToApply.trim().toUpperCase();
    setCouponError('');
    
    const matched = COUPONS.find(c => c.code === code);
    if (!matched) {
      setCouponError('Invalid coupon code. Try SOUTH10, DOSA20 or MEALS15.');
      setActiveCoupon(null);
      return;
    }

    if (subtotal < matched.minOrderValue) {
      setCouponError(`Min order value of ₹${matched.minOrderValue} required for coupon ${matched.code}.`);
      setActiveCoupon(null);
      return;
    }

    // Success
    setActiveCoupon(matched);
    setCouponCode(matched.code);
  };

  // Remove Applied coupon
  const handleRemoveCoupon = () => {
    setActiveCoupon(null);
    setCouponCode('');
    setCouponError('');
  };

  // Delivery and Taxes
  const freeDeliveryLimit = 500;
  const deliveryFee = subtotal >= freeDeliveryLimit ? 0 : 50;
  const packagingFee = subtotal > 0 ? 18 : 0;
  const taxRate = 0.05; // 5% GST
  const gstAmount = parseFloat((subtotal * taxRate).toFixed(2));
  
  const discountAmount = activeCoupon 
    ? parseFloat(((subtotal * activeCoupon.discountPercent) / 100).toFixed(2))
    : 0;

  const grandTotal = Math.max(0, parseFloat((subtotal - discountAmount + deliveryFee + packagingFee + gstAmount).toFixed(1)));
  const progressToFreeDelivery = Math.max(0, freeDeliveryLimit - subtotal);

  const handleCheckoutSubmit = () => {
    if (!address.trim()) {
      setCouponError('Please enter a valid delivery address.');
      return;
    }
    onCheckout(address, grandTotal, discountAmount);
  };

  return (
    <div id="cart-drawer-container" className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop overlay */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
      />

      {/* Drawer Panel */}
      <div className="absolute inset-y-0 right-0 max-w-lg w-full bg-white shadow-2xl flex flex-col h-full animate-in slide-in-from-right duration-300">
        {/* Header toolbar */}
        <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-orange-50/20">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black font-display text-gray-900 tracking-tight">Your Orders</h2>
              <span className="text-[11px] font-mono font-bold text-secondary uppercase tracking-wider block">
                {cartItems.length} delicacies selected
              </span>
            </div>
          </div>

          <button
            id="close-cart-drawer"
            onClick={onClose}
            className="p-2 rounded-xl text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-colors cursor-pointer"
            aria-label="Close cart menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-grow overflow-y-auto p-5 space-y-6">
          {/* Empty State warning */}
          {cartItems.length === 0 ? (
            <div id="empty-cart-view" className="h-96 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-20 h-20 rounded-full bg-orange-50 flex items-center justify-center text-primary animate-bounce">
                <ShoppingBag className="w-9 h-9 opacity-80" />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-gray-800 text-lg">Your basket is resting</h3>
                <p className="text-gray-500 text-xs mt-1.5 max-w-xs font-sans leading-relaxed">
                  Dosa is crispy only when hot! Add delicious South Indian specialities from the menu to start ordering.
                </p>
              </div>
              <button
                onClick={onClose}
                className="px-6 py-2.5 bg-primary text-white text-xs font-bold rounded-xl hover:bg-primary-hover shadow-sm hover:shadow-md transition-all cursor-pointer"
              >
                Explore Delicious Options
              </button>
            </div>
          ) : (
            <>
              {/* Free delivery visual progress bar check */}
              <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500 font-medium">
                    {deliveryFee === 0 ? (
                      <span className="text-secondary font-bold flex items-center gap-1">
                        🎉 Splendid! Free Shipping applied
                      </span>
                    ) : (
                      <span>Add <strong>₹{progressToFreeDelivery}</strong> more for <strong>Free Delivery</strong></span>
                    )}
                  </span>
                  <span className="text-[10px] font-mono uppercase bg-amber-100 px-1.5 py-0.5 rounded text-amber-900 font-bold">
                    Limit: ₹500
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div 
                    className="bg-gradient-to-r from-orange-400 to-[#228B22] h-1.5 rounded-full transition-all duration-500" 
                    style={{ width: `${Math.min(100, (subtotal / freeDeliveryLimit) * 100)}%` }}
                  />
                </div>
              </div>

              {/* Cart items list structure */}
              <div id="cart-loaded-items" className="space-y-4 divide-y divide-gray-100">
                {cartItems.map((item, index) => {
                  const basePrice = item.menuItem.price;
                  const addonPrices = 
                    (item.customization.extraChutney ? 15 : 0) + 
                    (item.customization.extraSambar ? 20 : 0) + 
                    (item.customization.gheeAddon ? 30 : 0) + 
                    (item.customization.sweetAddon ? 40 : 0);
                  const itemUnitPrice = basePrice + addonPrices;

                  const spiceLabel = item.customization.spiceLevel === 1 
                    ? 'Mild' 
                    : item.customization.spiceLevel === 2 
                    ? 'Medium' 
                    : 'Spicy';

                  return (
                    <div key={index} className="flex gap-4 pt-4 first:pt-0 group relative">
                      {/* item flat thumbnail */}
                      <div className="w-20 h-20 rounded-xl bg-gray-100 overflow-hidden shrink-0 border border-gray-100">
                        <img
                          src={item.menuItem.image}
                          alt={item.menuItem.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      {/* item meta data content */}
                      <div className="flex-grow space-y-1.5">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-sm font-black text-gray-900 leading-tight">
                            {item.menuItem.name}
                          </h4>
                          <button
                            onClick={() => onRemoveItem(index)}
                            className="text-gray-400 hover:text-red-500 p-1 rounded-lg hover:bg-red-50 transition-colors"
                            title="Remove delice"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Customization active descriptions badges */}
                        <div className="flex flex-wrap gap-1 text-[10px] text-gray-500">
                          <span className="bg-red-50 text-red-700 px-1.5 rounded font-medium">🔥 {spiceLabel}</span>
                          {item.customization.extraChutney && (
                            <span className="bg-gray-100 px-1.5 rounded text-gray-700">+Extra Chutney</span>
                          )}
                          {item.customization.extraSambar && (
                            <span className="bg-gray-100 px-1.5 rounded text-gray-700">+Extra Sambar</span>
                          )}
                          {item.customization.gheeAddon && (
                            <span className="bg-amber-50 text-amber-900 px-1.5 rounded font-medium">+Pure Ghee</span>
                          )}
                          {item.customization.sweetAddon && (
                            <span className="bg-pink-50 text-pink-900 px-1.5 rounded font-medium">+Sweet Finish</span>
                          )}
                        </div>

                        {/* quantity manipulators inside cart */}
                        <div className="flex items-center justify-between pt-1">
                          <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-0.5 border border-gray-200">
                            <button
                              onClick={() => onUpdateQuantity(index, item.quantity - 1)}
                              className="w-6 h-6 rounded flex items-center justify-center text-gray-600 hover:bg-white active:scale-95 cursor-pointer"
                              disabled={item.quantity <= 1}
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-xs font-bold text-gray-900 px-1 min-w-4 text-center">{item.quantity}</span>
                            <button
                              onClick={() => onUpdateQuantity(index, item.quantity + 1)}
                              className="w-6 h-6 rounded flex items-center justify-center text-gray-600 hover:bg-white active:scale-95 cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="text-right">
                            <span className="text-xs text-gray-400 font-mono block">Unit: ₹{itemUnitPrice}</span>
                            <strong className="text-sm font-black text-gray-950 font-sans">
                              ₹{itemUnitPrice * item.quantity}
                            </strong>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Coupon execution stack layout */}
              <div className="border-t border-dashed border-gray-200 pt-5 space-y-3">
                <div className="flex items-center gap-1 text-xs font-bold text-gray-900 uppercase tracking-wider font-mono">
                  <Ticket className="w-4 h-4 text-primary" />
                  <span>Promo Codes Catalog</span>
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => {
                      setCouponError('');
                      setCouponCode(e.target.value);
                    }}
                    placeholder="Enter Coupon: SOUTH10, DOSA20"
                    disabled={!!activeCoupon}
                    className="flex-grow bg-white border border-gray-300 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 placeholder-gray-400 uppercase font-mono tracking-widest focus:ring-1 focus:ring-primary focus:border-primary disabled:bg-gray-100 disabled:text-gray-500"
                  />
                  {activeCoupon ? (
                    <button
                      onClick={handleRemoveCoupon}
                      className="px-4 py-2.5 bg-red-100 text-red-600 text-xs font-bold rounded-xl hover:bg-red-200 cursor-pointer"
                    >
                      Clear
                    </button>
                  ) : (
                    <button
                      onClick={() => handleApplyCoupon(couponCode)}
                      className="px-4 py-2.5 bg-primary text-white text-xs font-bold rounded-xl hover:bg-primary-hover shadow-sm transition-all cursor-pointer"
                    >
                      Apply
                    </button>
                  )}
                </div>

                {/* Hot direct Clickable coupon suggestions */}
                {!activeCoupon && (
                  <div className="flex flex-wrap gap-1.5 pt-1.5">
                    {COUPONS.map((c) => (
                      <button
                        key={c.code}
                        onClick={() => handleApplyCoupon(c.code)}
                        className="text-[10px] font-mono font-bold border border-dotted border-orange-200 hover:border-primary hover:bg-orange-50 rounded-lg px-2 py-1 text-primary transition-all cursor-pointer"
                      >
                        {c.code} ({c.discountPercent}%)
                      </button>
                    ))}
                  </div>
                )}

                {/* Validation and errors alerts */}
                {couponError && (
                  <p className="text-[11px] font-medium text-red-500 bg-red-50 p-2 rounded-lg border border-red-100">
                    ⚠️ {couponError}
                  </p>
                )}

                {activeCoupon && (
                  <div className="p-2.5 bg-secondary/10 border border-secondary/20 rounded-xl flex items-center justify-between text-xs text-[#228B22] font-semibold">
                    <span className="flex items-center gap-1.5">
                      <Check className="w-4 h-4 text-secondary shrink-0" />
                      Applied: <strong>{activeCoupon.code}</strong> (Save {activeCoupon.discountPercent}%)
                    </span>
                    <span className="font-bold">-₹{discountAmount}</span>
                  </div>
                )}
              </div>

              {/* Delivery Destination Address Input layout */}
              <div className="border-t border-dashed border-gray-200 pt-5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-gray-900 uppercase tracking-wide font-mono">
                    <MapPin className="w-4 h-4 text-secondary" />
                    <span>Drop Pin Location</span>
                  </div>
                  <button
                    onClick={() => {
                      if (isEditingAddress) {
                        setAddress(tempAddress);
                        setIsEditingAddress(false);
                      } else {
                        setTempAddress(address);
                        setIsEditingAddress(true);
                      }
                    }}
                    className="text-primary hover:text-primary-hover text-[11px] font-bold cursor-pointer hover:underline"
                  >
                    {isEditingAddress ? 'Done' : 'Change'}
                  </button>
                </div>

                {isEditingAddress ? (
                  <div className="space-y-2">
                    <textarea
                      value={tempAddress}
                      onChange={(e) => setTempAddress(e.target.value)}
                      rows={2}
                      className="w-full bg-white border border-gray-200 rounded-xl p-3 text-xs text-gray-800 focus:ring-1 focus:ring-primary focus:border-primary"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => setIsEditingAddress(false)}
                        className="bg-gray-150 text-gray-600 text-[10px] px-3 py-1 rounded-lg"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => {
                          setAddress(tempAddress);
                          setIsEditingAddress(false);
                        }}
                        className="bg-secondary text-white text-[10px] px-3 py-1 rounded-lg font-bold"
                      >
                        Save Address
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="bg-gray-50 rounded-xl border border-gray-100 p-3 text-xs text-gray-600 font-medium font-sans leading-relaxed">
                    {address}
                  </p>
                )}
              </div>
            </>
          )}
        </div>

        {/* Bill Calculations footer & Action triggers */}
        {cartItems.length > 0 && (
          <div className="border-t border-gray-100 bg-gray-50/90 backdrop-blur-md p-5 space-y-4">
            <div className="space-y-2.5 font-sans text-sm">
              <div className="flex items-center justify-between text-gray-500">
                <span>Basket Subtotal</span>
                <span className="font-semibold text-gray-800">₹{subtotal}</span>
              </div>

              {activeCoupon && (
                <div className="flex items-center justify-between text-[#228B22]">
                  <span>Coupon Deduction ({activeCoupon.code})</span>
                  <span className="font-semibold">-₹{discountAmount}</span>
                </div>
              )}

              <div className="flex items-center justify-between text-gray-500">
                <span className="flex items-center gap-1.5">
                  Delivery Charge
                  {deliveryFee === 0 && (
                    <span className="text-[10px] uppercase font-black text-secondary bg-secondary/12 px-1.5 py-0.5 rounded">FREE</span>
                  )}
                </span>
                <span className="font-semibold text-gray-800">
                  {deliveryFee === 0 ? '₹0' : '₹50'}
                </span>
              </div>

              <div className="flex items-center justify-between text-gray-500">
                <span className="flex items-center gap-1">Sustainable Cooking/GST Packs <span className="text-[10px] text-gray-400">(5% GST + Packaging)</span></span>
                <span className="font-semibold text-gray-800">₹{packagingFee + gstAmount}</span>
              </div>

              <div className="border-t border-gray-200/80 my-2 pt-3 flex items-center justify-between text-gray-900">
                <strong className="text-base font-black font-display uppercase tracking-wider">Grand Payable</strong>
                <strong className="text-2xl font-black text-gray-950 font-sans tracking-tight">₹{grandTotal}</strong>
              </div>
            </div>

            {/* Tap Checkout Confirm button */}
            <button
              id="checkout-trigger-btn"
              onClick={handleCheckoutSubmit}
              className="w-full py-4 bg-gradient-to-r from-orange-500 to-primary text-white text-sm font-bold rounded-2xl hover:from-primary hover:to-orange-600 active:scale-98 transition-all duration-300 shadow-md hover:shadow-xl flex items-center justify-center gap-2 cursor-pointer cursor-pointers hover:ring-2 hover:ring-orange-200"
            >
              <Sparkles className="w-4.5 h-4.5 animate-spin" />
              <span>Tap, Shop &amp; Eat, Order Now</span>
              <ChevronRight className="w-4 h-4 ml-1" />
            </button>
            <span className="text-[10.5px] block text-center text-gray-400 font-medium">
              🍃 Steaming hot delivery guaranteed in 20-30 mins or free.
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
