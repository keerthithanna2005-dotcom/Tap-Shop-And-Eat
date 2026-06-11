/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Calendar, Users, Award, GlassWater, Landmark, Leaf, Check, ChefHat, Sparkles } from 'lucide-react';
import { CateringBooking } from '../types';

export default function CateringForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [guestsCount, setGuestsCount] = useState<number>(100);
  const [eventType, setEventType] = useState<'Wedding' | 'Corporate' | 'Housewarming' | 'Birthday' | 'Religious' | 'Other'>('Corporate');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [selectedDishes, setSelectedDishes] = useState<string[]>([
    'Steamed Ghee Idli', 'Premium Masala Dosa', 'Royal Andhra Veg Meals', 'Royal Filter Coffee'
  ]);

  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [savedBooking, setSavedBooking] = useState<CateringBooking | null>(null);

  const availableCateringItems = [
    { name: 'Steamed Ghee Idli', rate: 45 },
    { name: 'Medu Vada', rate: 35 },
    { name: 'Ghee Ven Pongal', rate: 60 },
    { name: 'Premium Masala Dosa', rate: 75 },
    { name: 'Ghee Podi Roast Dosa', rate: 80 },
    { name: 'Royal Andhra Veg Meals', rate: 160 },
    { name: 'Tamil Nadu Heritage Meals', rate: 140 },
    { name: 'Mini Deluxe Meals', rate: 110 },
    { name: 'Deccani Hyderabadi Chicken Biryani', rate: 190 },
    { name: 'Saffron Elaneer Payasam', rate: 55 },
    { name: 'Traditional Ghee Mysore Pak', rate: 65 },
    { name: 'Degree Filter Coffee', rate: 25 },
    { name: 'Spiced Chilled Buttermilk', rate: 20 }
  ];

  const handleDishToggle = (dishName: string) => {
    setSelectedDishes(prev => {
      if (prev.includes(dishName)) {
        return prev.filter(d => d !== dishName);
      } else {
        return [...prev, dishName];
      }
    });
  };

  // Perform dynamic plate quote estimate
  const calculateEstimate = () => {
    const selectedRates = availableCateringItems
      .filter(item => selectedDishes.includes(item.name))
      .reduce((sum, item) => sum + item.rate, 0);

    const basePlateRate = Math.max(120, selectedRates);
    
    // Applying scaling discounts based on guest size
    let discountMultiplier = 1.0;
    if (guestsCount > 500) {
      discountMultiplier = 0.8; // 20% group discount
    } else if (guestsCount > 250) {
      discountMultiplier = 0.85; // 15% discount
    } else if (guestsCount > 100) {
      discountMultiplier = 0.9; // 10% discount
    }

    const netPlateRate = Math.round(basePlateRate * discountMultiplier);
    const totalCost = netPlateRate * guestsCount;

    return {
      plateRate: netPlateRate,
      rawRate: basePlateRate,
      discountPercent: Math.round((1 - discountMultiplier) * 100),
      totalCost
    };
  };

  const { plateRate, discountPercent, totalCost } = calculateEstimate();

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !email || !eventDate) {
      alert('Please fill all mandatory details.');
      return;
    }

    const booking: CateringBooking = {
      name,
      phone,
      email,
      eventDate,
      guestsCount,
      eventType,
      menuSelection: selectedDishes,
      specialInstructions
    };

    setSavedBooking(booking);
    setBookingSuccess(true);
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  return (
    <div id="catering-component" className="max-w-6xl mx-auto px-4 py-8 space-y-12">
      
      {/* Visual hero about corporate and weddings caterings */}
      <div className="bg-gradient-to-br from-orange-400 via-primary to-amber-500 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden text-center sm:text-left">
        <div className="absolute right-0 top-0 h-full w-full sm:w-1/2 opacity-12 pointer-events-none" style={{
          backgroundImage: 'radial-gradient(circle, white 2px, transparent 2px)',
          backgroundSize: '24px 24px'
        }} />
        
        <div className="max-w-2xl space-y-5 relative z-10">
          <span className="bg-white/25 text-white font-sans text-xs font-black tracking-widest uppercase px-3.5 py-1.5 rounded-full backdrop-blur-md">
            👑 Premium Catering Service
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display leading-tight">
            Authentic South Indian Feasts For Your Sacred Celebrations
          </h2>
          <p className="text-sm text-orange-50 font-sans leading-relaxed">
            From luxury wedding platters on fresh banana leaves to modern interactive filter coffee bars for corporate events. We curate premium, hygienic cooking environments at your chosen venue.
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-4 text-xs font-semibold text-white">
            <span className="flex items-center gap-1.5">
              <Leaf className="w-4 h-4 text-emerald-300" /> Veg &amp; Non-Veg Separate Kitchens
            </span>
            <span className="flex items-center gap-1.5">
              <ChefHat className="w-4 h-4 text-amber-300" /> Lineage Culinary Masterminds
            </span>
            <span className="flex items-center gap-1.5">
              <Check className="w-4.5 h-4.5 text-blue-300" /> FSSAI Certified Hygiene 
            </span>
          </div>
        </div>
      </div>

      {bookingSuccess && savedBooking ? (
        /* SUCCESS CONFIRMATION COMPONENT */
        <div id="catering-success-card" className="bg-white border border-emerald-100 rounded-3xl p-8 shadow-xl max-w-2xl mx-auto space-y-6 text-center animate-in zoom-in-95 duration-300">
          <div className="h-16 w-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto md:h-18 md:w-18">
            <Check className="w-8 h-8 stroke-[3]" />
          </div>

          <div>
            <span className="text-xs uppercase font-mono tracking-widest text-[#228B22] font-black">QUOTE REQUEST REGISTERED</span>
            <h3 className="text-2xl font-black font-display text-gray-900 mt-1">Namaste, {savedBooking.name}!</h3>
            <p className="text-xs text-gray-500 max-w-sm mx-auto mt-2 leading-relaxed font-sans">
              Our Hospitality Lead will connect with you on your number <strong>{savedBooking.phone}</strong> or send a formal banquet deck to <strong>{savedBooking.email}</strong> within 1 hour.
            </p>
          </div>

          <div className="bg-emerald-50/50 rounded-2xl p-5 border border-emerald-100/30 text-left space-y-4">
            <div className="border-b border-emerald-100/20 pb-2.5 flex items-center justify-between text-xs text-emerald-800 font-bold">
              <span>ESTIMATED SUMMARY BANQUET DECK</span>
              <span>PLATE RATE: ₹{plateRate}/GUEST</span>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs text-gray-600">
              <div>
                <span className="text-[10px] text-gray-400 block font-mono">EVENT EVENT TYPE</span>
                <strong>{savedBooking.eventType} Ceremony</strong>
              </div>
              <div>
                <span className="text-[10px] text-gray-400 block font-mono">ANTICIPATED DATE</span>
                <strong>{savedBooking.eventDate}</strong>
              </div>
              <div>
                <span className="text-[10px] text-gray-400 block font-mono">GUEST CAPACITY</span>
                <strong>{savedBooking.guestsCount} Patrons</strong>
              </div>
              <div>
                <span className="text-[10px] text-gray-400 block font-mono">TOTAL ESTIMATED QUOTE</span>
                <strong className="text-emerald-700 text-sm font-black">₹{totalCost.toLocaleString('en-IN')}</strong>
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="text-[10px] text-gray-400 block font-mono">SELECTED BANQUET MENU ({savedBooking.menuSelection.length} Items)</span>
              <div className="flex flex-wrap gap-1">
                {savedBooking.menuSelection.map((m, i) => (
                  <span key={i} className="bg-emerald-100/50 text-[#228B22] text-[10px] px-2 py-0.5 rounded font-semibold">
                    ✓ {m}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={() => setBookingSuccess(false)}
            className="px-6 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:text-primary hover:bg-gray-50 text-xs font-bold transition-colors cursor-pointer"
          >
            Submit Another Query
          </button>
        </div>
      ) : (
        /* INTERACTIVE BOOKING & Dynamic Plate Calculator */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Columns - Form Entry fields */}
          <form onSubmit={handleBookingSubmit} className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-6">
            <h3 className="text-xl font-bold font-display text-gray-900 tracking-tight">
              Request Your Custom Catering Banquet Quote
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm font-sans">
              {/* Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider font-mono">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="E.g.,Keerthi Thanna"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 placeholder-gray-400 focus:ring-1 focus:ring-primary focus:border-primary focus:outline-none"
                />
              </div>

              {/* Phone */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider font-mono">Direct Phone Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="E.g., +91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 placeholder-gray-400 focus:ring-1 focus:ring-primary focus:border-primary focus:outline-none"
                />
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider font-mono">Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="E.g., user@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 placeholder-gray-400 focus:ring-1 focus:ring-primary focus:border-primary focus:outline-none"
                />
              </div>

              {/* Event Date */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider font-mono">Event Date *</label>
                <div className="relative">
                  <input
                    type="date"
                    required
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-700 focus:ring-1 focus:ring-primary focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              {/* Guests Count */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider font-mono flex items-center justify-between">
                  <span>Estimated Patrons *</span>
                  <span className="text-primary font-bold">{guestsCount} Guests</span>
                </label>
                <input
                  type="range"
                  min="30"
                  max="2000"
                  step="10"
                  value={guestsCount}
                  onChange={(e) => setGuestsCount(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <div className="flex justify-between text-[10px] text-gray-400">
                  <span>Min: 30 Guests</span>
                  <span>Max: 2,000+ Guests</span>
                </div>
              </div>

              {/* Event Type selector */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider font-mono">Event Celebration Type *</label>
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value as any)}
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 focus:ring-1 focus:ring-primary focus:border-primary focus:outline-none"
                >
                  <option value="Wedding">Traditional South Wedding</option>
                  <option value="Housewarming">Gruhapravesam (Housewarming)</option>
                  <option value="Corporate">Corporate Galas / Events</option>
                  <option value="Birthday">Interactive Birthday Parties</option>
                  <option value="Religious">Religious Occasions</option>
                  <option value="Other">Custom Social Gathering</option>
                </select>
              </div>
            </div>

            {/* Special Instructions text area */}
            <div className="space-y-1.5 font-sans">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider font-mono">Any Special Banquet Instructions</label>
              <textarea
                rows={3}
                placeholder="E.g., Require fully live live dosa stations with 4 varieties of chutneys, brass containers for filter coffee..."
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-xl p-3 placeholder-gray-400 focus:ring-1 focus:ring-primary focus:border-primary focus:outline-none"
              />
            </div>

            <button
              id="catering-submit"
              type="submit"
              className="w-full py-4 bg-primary hover:bg-primary-hover text-white text-sm font-bold rounded-2xl transition-all duration-300 shadow-md shadow-orange-100 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Award className="w-5 h-5 shrink-0" />
              <span>Submit Banquet Quote Request</span>
            </button>
          </form>

          {/* Right Columns - Dynamic interactive Plate Calculator */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Live Instant Quote box cards */}
            <div className="bg-gradient-to-br from-gray-950 via-gray-900 to-amber-950 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden space-y-5">
              <div className="absolute -right-10 -top-10 w-28 h-28 bg-primary/20 rounded-full blur-2xl" />
              
              <div>
                <span className="text-[10px] font-mono tracking-widest text-[#228B22] font-black uppercase">LIVE INTERACTIVE DECK METER</span>
                <h4 className="text-lg font-black font-display text-white mt-0.5">Estimated Banquet Budget</h4>
              </div>

              {/* Calculations displays */}
              <div className="grid grid-cols-2 gap-4 border-y border-white/10 py-4 font-sans">
                <div>
                  <span className="text-[10px] text-gray-400 block font-mono">NET RATE / PLATE</span>
                  <div className="flex items-baseline gap-1 mt-0.5">
                    <strong className="text-2xl font-black text-primary font-sans">₹{plateRate}</strong>
                    <span className="text-[9.5px] text-gray-400 line-through">₹{plateRate + 30}</span>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] text-gray-400 block font-mono">TOTAL ESTIMATED DECK</span>
                  <strong className="text-2xl font-black text-amber-400 block font-sans mt-0.5">
                    ₹{totalCost.toLocaleString('en-IN')}
                  </strong>
                </div>
              </div>

              {/* Scale coupon discounts highlights */}
              {discountPercent > 0 && (
                <div className="p-2.5 bg-[#228B22]/15 border border-[#228B22]/20 rounded-xl text-xs text-emerald-400 font-bold flex items-center justify-between">
                  <span>🎉 Mass Party Multiplier Applied:</span>
                  <span>{discountPercent}% OFF total bill</span>
                </div>
              )}

              <p className="text-[10px] text-gray-400 leading-normal font-sans">
                * Taxes extra. Dynamic cost incorporates free serving staffs, steel banquet tables, and bio banana leaf plates. Actual invoice shared of actual order specs.
              </p>
            </div>

            {/* Custom dish selections checklist */}
            <div className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-gray-50 pb-2">
                <h4 className="text-xs font-bold text-gray-800 uppercase tracking-widest font-mono">
                  Select Buffet dishes ({selectedDishes.length} Chosen)
                </h4>
                <span className="text-[10px] text-primary font-extrabold flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 animate-spin" /> Custom Pricing
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-60 overflow-y-auto">
                {availableCateringItems.map((item) => {
                  const isChecked = selectedDishes.includes(item.name);
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => handleDishToggle(item.name)}
                      className={`text-left p-2 rounded-xl text-xs font-sans transition-all flex items-center justify-between border cursor-pointer ${
                        isChecked 
                          ? 'bg-orange-50 border-orange-200 text-primary-hover font-bold shadow-xs'
                          : 'bg-white border-gray-100 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      <span>{item.name}</span>
                      <span className="font-mono text-[9px] bg-gray-100 text-gray-500 rounded px-1">{isChecked ? '✓' : `+₹${item.rate}`}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
