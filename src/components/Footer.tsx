/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Facebook, Instagram, Twitter, Youtube, ArrowRight, Heart } from 'lucide-react';

interface FooterProps {
  onNavigateToTab: (tabId: string, category?: string) => void;
}

export default function Footer({ onNavigateToTab }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const categories = [
    'Breakfast',
    'Dosas',
    'Lunch Meals',
    'Rice Specials',
    'Biryani',
    'Snacks',
    'Sweets',
    'Beverages'
  ];

  return (
    <footer id="main-footer" className="bg-[#111827] text-gray-300 pt-16 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Info Columns */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-tr from-primary to-amber-500 rounded-lg text-white font-display font-extrabold text-lg italic">
                T
              </div>
              <div>
                <h3 className="text-white font-display font-bold text-lg md:text-xl tracking-tight leading-none">
                  Tap Shop <span className="text-primary italic font-black">&amp; Eat</span>
                </h3>
                <span className="text-[9px] tracking-widest text-[#228B22] font-mono font-black uppercase mt-1 block">
                  Pure South Traditions
                </span>
              </div>
            </div>

            <p className="text-sm text-gray-400 font-sans leading-relaxed">
              We bring the authentic, time-honored dishes of southern India straight to your table. Crafted by lineage chefs, packed with eco-safe banana leaf wrap, and delivered steaming fresh.
            </p>

            {/* Social media icons */}
            <div id="footer-socials" className="flex items-center space-x-3.5">
              <a href="#facebook" className="h-9 w-9 rounded-lg bg-gray-800 flex items-center justify-center text-white hover:bg-primary hover:text-white transition-all duration-200">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#instagram" className="h-9 w-9 rounded-lg bg-gray-800 flex items-center justify-center text-white hover:bg-primary hover:text-white transition-all duration-200">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#twitter" className="h-9 w-9 rounded-lg bg-gray-800 flex items-center justify-center text-white hover:bg-primary hover:text-white transition-all duration-200">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#youtube" className="h-9 w-9 rounded-lg bg-gray-800 flex items-center justify-center text-white hover:bg-primary hover:text-white transition-all duration-200">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Menu Links */}
          <div>
            <h4 className="text-white font-display font-bold text-sm tracking-widest uppercase mb-6 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-primary">
              Food Categories
            </h4>
            <ul className="space-y-3.5 text-sm">
              {categories.map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => onNavigateToTab('menu', cat)}
                    className="hover:text-primary transition-colors text-left flex items-center group cursor-pointer"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-secondary mr-2 group-hover:bg-primary transition-colors"></span>
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Support Information */}
          <div className="space-y-5">
            <h4 className="text-white font-display font-bold text-sm tracking-widest uppercase relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-primary">
              Reach Our Kitchen
            </h4>
            
            <div className="space-y-4 text-sm font-sans text-gray-400">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>
                  No. 45, Banana Leaf Arcade, Kavuri Hills, Jubilee Hills, Hyderabad - 500033
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#228B22] shrink-0" />
                <span className="text-white font-semibold">
                  +91 98765 43210 / 040-4201020
                </span>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#D4A017] shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-medium">Open Everyday</p>
                  <p className="text-xs">Breakfast &amp; Meals: 7:00 AM - 11:30 PM</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <a href="mailto:support@tapshopeat.com" className="hover:text-white transition-colors">
                  support@tapshopeat.com
                </a>
              </div>
            </div>
          </div>

          {/* Newsletter subscription */}
          <div className="space-y-5">
            <h4 className="text-white font-display font-bold text-sm tracking-widest uppercase relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-primary">
              Feast Alerts
            </h4>
            <p className="text-sm text-gray-400 font-sans leading-relaxed">
              Subscribe to unlock weekend coupon codes, free filter coffee upgrades, and seasonal grand meal alerts.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full bg-gray-800/80 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary font-sans transition-all"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bottom-1 bg-primary px-3 rounded-lg text-white font-semibold hover:bg-primary-hover transition-all flex items-center justify-center cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {subscribed && (
                <div id="newsletter-success" className="p-2.5 bg-secondary/15 border border-secondary/30 text-[#228B22] rounded-xl text-xs font-medium animate-pulse">
                  ✓ Fantastic! Your extra 10% signup coupon has been dispatched.
                </div>
              )}
            </form>

            <div className="pt-2">
              <span className="text-[10px] text-gray-500 font-bold block uppercase tracking-wide mb-2">Secure Transactions</span>
              <div className="flex flex-wrap gap-2 opacity-65">
                <span className="bg-gray-800 text-[10px] px-2 py-1 rounded font-bold uppercase text-white">UPI</span>
                <span className="bg-gray-800 text-[10px] px-2 py-1 rounded font-bold uppercase text-white">Visa</span>
                <span className="bg-gray-800 text-[10px] px-2 py-1 rounded font-bold uppercase text-white">MasterCard</span>
                <span className="bg-gray-800 text-[10px] px-2 py-1 rounded font-bold uppercase text-white">NetBanking</span>
                <span className="bg-gray-800 text-[10px] px-2 py-1 rounded font-bold uppercase text-white">RuPay</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="border-t border-gray-800/80 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© 2026 Tap Shop &amp; Eat Private Limited. All rights reserved.</p>
          
          <div className="flex items-center gap-6">
            <a href="#privacy" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#fssai" className="hover:text-primary transition-colors flex items-center gap-1">
              <span className="bg-[#228B22]/10 text-secondary text-[9px] px-1.5 py-0.5 rounded font-black border border-secondary/20">FSSAI No. 10123999000422</span>
            </a>
          </div>

          <p className="flex items-center gap-1.5 text-[11px]">
            Made with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> for Authentic South Indian Food.
          </p>
        </div>
      </div>
    </footer>
  );
}
