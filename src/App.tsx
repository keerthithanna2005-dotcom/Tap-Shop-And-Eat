/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Sparkles, Star, Clock, Heart, Search, Check, Gift, ArrowRight, Phone, MessageSquare, 
  MapPin, HelpCircle, Utensils, Award, BookOpen, Volume2, ShieldAlert, BadgeCheck, X, MicOff 
} from 'lucide-react';

import { MenuItem, CartItem, OrderStatus, Coupon } from './types';
import { MENU_ITEMS, COMBOS, SEARCH_SUGGESTIONS } from './data';

// Import our custom premium components
import Header from './components/Header';
import Footer from './components/Footer';
import ProductCard from './components/ProductCard';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import OrderTracker from './components/OrderTracker';
import CateringForm from './components/CateringForm';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeSearchTerm, setActiveSearchTerm] = useState<string>('');
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Custom modals/features
  const [selectedProduct, setSelectedProduct] = useState<MenuItem | null>(null);
  const [activeOrder, setActiveOrder] = useState<OrderStatus | null>(null);
  const [showVoiceSearchModal, setShowVoiceSearchModal] = useState(false);
  const [voiceSearchStatus, setVoiceSearchStatus] = useState<'idle' | 'listening' | 'finished'>('idle');
  const [voiceText, setVoiceText] = useState('');
  const [showWishlistModal, setShowWishlistModal] = useState(false);

  // Specials countdown timer (simulating 3h 15m remaining and counting)
  const [timeLeft, setTimeLeft] = useState({ hours: 3, minutes: 14, seconds: 59 });

  // Contact page states
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSuccess, setContactSuccess] = useState(false);

  // Newsletter signup state in homepage
  const [newsletterHomeEmail, setNewsletterHomeEmail] = useState('');
  const [newsletterHomeSuccess, setNewsletterHomeSuccess] = useState(false);

  // Filters state index
  const [filterVegOnly, setFilterVegOnly] = useState(false);
  const [filterMaxPrice, setFilterMaxPrice] = useState<number>(400);
  const [filterSortBy, setFilterSortBy] = useState<'popular' | 'priceAsc' | 'priceDesc' | 'rating'>('popular');

  // Recently ordered popup simulator
  const [recentOrders, setRecentOrders] = useState<Array<{ name: string; avatar: string; dish: string; time: string }>>([
    { name: 'Srinivas R.', avatar: '👨‍💼', dish: 'Royal Andhra Veg Meals', time: 'Ordered 2 mins ago in Hi-Tech City' },
    { name: 'Keerthi T.', avatar: '👩‍⚕️', dish: 'Steamed Ghee Idli & Filter Coffee', time: 'Ordered 5 mins ago in Jubilee Hills' },
    { name: 'Rahul K.', avatar: '👨‍🎓', dish: 'Classic Paper Plain Dosa', time: 'Ordered 12 mins ago in Gachibowli' }
  ]);

  // Handle countdown interval
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: 3, minutes: 15, seconds: 0 }; // Loop simulation
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Voice search simulates listening
  const handleStartVoiceSearch = () => {
    setVoiceSearchStatus('listening');
    setVoiceText('Listening for menu...');
    
    // Simulate words recognition
    const sampleWords = ['Masala Dosa', 'Andhra Meals', 'Filter Coffee', 'Hyderabadi Biryani'];
    const randomSpeech = sampleWords[Math.floor(Math.random() * sampleWords.length)];

    setTimeout(() => {
      setVoiceText(`Analyzing: "${randomSpeech}"`);
    }, 2000);

    setTimeout(() => {
      setVoiceSearchStatus('finished');
      setSearchQuery(randomSpeech);
      setActiveSearchTerm(randomSpeech);
      setCurrentTab('menu');
      setShowVoiceSearchModal(false);
    }, 3500);
  };

  // Toggle favorite functions
  const handleToggleFavorite = (itemId: string) => {
    setWishlist(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId) 
        : [...prev, itemId]
    );
  };

  // Add Item to cart helpers
  const handleAddProductDirectCode = (item: MenuItem) => {
    // Check if item has default customizable options. If so, apply defaults or open modal.
    const defaultCustomizers = {
      extraChutney: false,
      extraSambar: false,
      gheeAddon: false,
      sweetAddon: false,
      spiceLevel: item.spiceLevel !== undefined ? item.spiceLevel : 1
    };

    setCart(prev => {
      // Look for identical item with identical customizations
      const matchedIdx = prev.findIndex(c => 
        c.menuItem.id === item.id && 
        JSON.stringify(c.customization) === JSON.stringify(defaultCustomizers)
      );

      if (matchedIdx > -1) {
        const next = [...prev];
        next[matchedIdx].quantity += 1;
        return next;
      } else {
        return [...prev, { menuItem: item, quantity: 1, customization: defaultCustomizers }];
      }
    });

    // Alert or confirmation toast feedback (simulated in UI)
    setIsCartOpen(true);
  };

  const handleAddProductWithSpecs = (item: MenuItem, qty: number, customizations: any) => {
    setCart(prev => {
      const matchedIdx = prev.findIndex(c => 
        c.menuItem.id === item.id && 
        JSON.stringify(c.customization) === JSON.stringify(customizations)
      );

      if (matchedIdx > -1) {
        const next = [...prev];
        next[matchedIdx].quantity += qty;
        return next;
      } else {
        return [...prev, { menuItem: item, quantity: qty, customization: customizations }];
      }
    });

    setIsCartOpen(true);
  };

  // Update Cart details
  const handleUpdateCartQuantity = (idx: number, newQty: number) => {
    setCart(prev => {
      const next = [...prev];
      next[idx].quantity = newQty;
      return next;
    });
  };

  const handleRemoveCartItem = (idx: number) => {
    setCart(prev => prev.filter((_, i) => i !== idx));
  };

  // Checkout process simulation
  const handleCheckoutProcess = (address: string, total: number, discountAmount: number) => {
    const orderId = 'TSE-' + Math.floor(100000 + Math.random() * 900000);
    const newOrder: OrderStatus = {
      id: orderId,
      items: [...cart],
      subtotal: total - 50,
      total: total,
      status: 'received',
      eta: 25,
      address: address,
      createdAt: new Date().toLocaleTimeString()
    };

    setActiveOrder(newOrder);
    setCart([]); // Clear cart
    setIsCartOpen(false);
    setCurrentTab('tracking'); // Switch to live tracking
  };

  // Dynamic Navigation & Special Tab routing highlights
  const handleGroupCatalogTransition = (tabId: string, categoryName?: string) => {
    setCurrentTab(tabId);
    if (categoryName) {
      setSelectedCategory(categoryName);
    } else {
      setSelectedCategory('All');
    }
  };

  // Form Submission Contact logic
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactName && contactPhone && contactMessage) {
      setContactSuccess(true);
      setContactName('');
      setContactPhone('');
      setContactEmail('');
      setContactMessage('');
      setTimeout(() => setContactSuccess(false), 6000);
    }
  };

  // Homepage fast email newsletter sub
  const handleHomeNewsletterSub = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterHomeEmail.trim()) {
      setNewsletterHomeSuccess(true);
      setNewsletterHomeEmail('');
      setTimeout(() => setNewsletterHomeSuccess(false), 5000);
    }
  };

  // Calculate shopping metrics
  const cartCount = cart.reduce((sum, c) => sum + c.quantity, 0);

  // Filter and Search Operations
  const getFilteredItems = () => {
    return MENU_ITEMS.filter(item => {
      // 1. Category check
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }
      // 2. Search box query check
      if (activeSearchTerm.trim()) {
        const query = activeSearchTerm.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesCategory = item.category.toLowerCase().includes(query);
        const matchesDesc = item.description.toLowerCase().includes(query);
        if (!matchesName && !matchesCategory && !matchesDesc) {
          return false;
        }
      }
      // 3. Spiciness or VEG constraints
      if (filterVegOnly && !item.isVeg) {
        return false;
      }
      // 4. Maximum permitted rates
      if (item.price > filterMaxPrice) {
        return false;
      }
      return true;
    }).sort((a, b) => {
      if (filterSortBy === 'priceAsc') {
        return a.price - b.price;
      }
      if (filterSortBy === 'priceDesc') {
        return b.price - a.price;
      }
      if (filterSortBy === 'rating') {
        return b.rating - a.rating;
      }
      return b.reviewsCount - a.reviewsCount; // popular
    });
  };

  const currentFilteredProducts = getFilteredItems();

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#1F2937] flex flex-col antialiased relative overflow-hidden">
      
      {/* 1. STICKY NAV HEADER PANEL */}
      <Header
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
        onSearchClick={() => {
          // Bring focus directly to search, transition to shop
          setCurrentTab('menu');
          window.scrollTo({ top: 350, behavior: 'smooth' });
        }}
        wishlistCount={wishlist.length}
        onWishlistClick={() => setShowWishlistModal(true)}
      />

      {/* 2. MAIN WORKSPACE */}
      <main className="flex-grow">
        
        {/* ======================================= */}
        {/* TAB 1: HOMEPAGE (LANDING & OFFERS BRIEF) */}
        {/* ======================================= */}
        {currentTab === 'home' && (
          <div id="home-tab" className="space-y-16 pb-16">
            
            {/* HERO PROMOTIONAL BANNER */}
            <section className="relative overflow-hidden bg-gradient-to-br from-amber-500 via-primary to-orange-600 text-white min-h-[580px] flex items-center">
              {/* Abs grid pattern */}
              <div className="absolute inset-0 opacity-10" style={{ 
                backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', 
                backgroundSize: '24px 24px' 
              }} />
              
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                {/* Hero brand title & CTA descriptors */}
                <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                  <span className="bg-white/20 text-white px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider block w-fit mx-auto lg:mx-0 backdrop-blur-md border border-white/10">
                    🍃 Authentic lineage recipes passed down generations
                  </span>
                  
                  <h2 className="text-4xl sm:text-5xl xl:text-6xl font-black font-display tracking-tight leading-tight md:leading-none text-white drop-shadow-xs">
                    Authentic South Indian Meals <span className="text-amber-300 italic">Delivered Fresh</span> to Your Doorstep
                  </h2>

                  <p className="text-base sm:text-lg text-white/90 font-sans max-w-xl font-medium leading-relaxed leading-7">
                    From crispy, ghee-glazed dosas and cloud-like fluffy idlis to complete sour Andhra meals. Enjoy time-honored southern traditions delivered steaming hot.
                  </p>

                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                    <button
                      onClick={() => handleGroupCatalogTransition('menu')}
                      className="px-8 py-4 bg-white text-primary font-black rounded-2xl hover:bg-neutral-100 shadow-lg hover:shadow-xl hover:scale-103 transition-all cursor-pointer flex items-center gap-2"
                    >
                      <Utensils className="w-5 h-5" />
                      <span>Order Now</span>
                    </button>
                    
                    <button
                      onClick={() => handleGroupCatalogTransition('meals')}
                      className="px-8 py-4 bg-transparent border-2 border-white/70 text-white hover:text-primary hover:bg-white font-bold rounded-2xl transition-all cursor-pointer flex items-center gap-2"
                    >
                      <span>Explore Gran Meals</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex justify-center lg:justify-start items-center gap-6 text-xs font-bold pt-4 text-white/80 border-t border-white/15 w-fit">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
                      <span><strong>4.9/5</strong> Rating</span>
                    </div>
                    <span>•</span>
                    <div>
                      <span>💯 <strong>Eco-friendly</strong> packaging</span>
                    </div>
                  </div>
                </div>

                {/* Hero appetizing graphics container */}
                <div className="lg:col-span-5 relative flex items-center justify-center">
                  <div className="relative w-80 h-80 sm:w-96 sm:h-96 rounded-full overflow-hidden border-8 border-white/20 shadow-2xl animate-float">
                    <img
                      src="https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80"
                      alt="Crispy South Indian Masala Dosa Platter"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  {/* Floating badge */}
                  <div className="absolute top-10 right-2 bg-white/95 backdrop-blur-md rounded-2xl p-3 border border-orange-100 shadow-lg text-gray-900 text-center text-xs animate-pulse">
                    <span className="block font-black text-secondary">TODAY OFFER</span>
                    <strong className="text-lg font-black text-primary">₹60 Only</strong>
                    <span className="text-[9px] text-gray-400 block font-mono">Brass Filter Coffee Cup</span>
                  </div>
                </div>
              </div>
            </section>

            {/* SECTIONS 2: SEARCH WRAPPER */}
            <section className="max-w-4xl mx-auto px-4 -mt-10 relative z-20">
              <div className="bg-white rounded-3xl shadow-xl p-5 border border-orange-100 flex flex-col md:flex-row items-center gap-4">
                
                {/* Search query box */}
                <div className="relative flex-grow w-full">
                  <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        setActiveSearchTerm(searchQuery);
                        setCurrentTab('menu');
                      }
                    }}
                    placeholder="Search crispy dosa, Andhra meals, sweet payasam, filter coffee..."
                    className="w-full bg-gray-50 rounded-2xl pl-11 pr-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary placeholder-gray-400"
                  />
                </div>

                {/* Search buttons */}
                <div className="flex gap-2.5 w-full md:w-auto justify-end text-sm shrink-0">
                  <button
                    onClick={() => {
                      setActiveSearchTerm(searchQuery);
                      setCurrentTab('menu');
                    }}
                    className="px-6 py-3 bg-primary text-white font-bold rounded-2xl hover:bg-primary-hover shadow-sm transition-all cursor-pointer"
                  >
                    Search
                  </button>
                  
                  {/* Voice search action simulate */}
                  <button
                    onClick={() => {
                      setShowVoiceSearchModal(true);
                      handleStartVoiceSearch();
                    }}
                    className="px-4 py-3 bg-red-50 text-red-500 rounded-2xl hover:bg-red-100 transition-colors cursor-pointer flex items-center gap-1"
                    title="Voice search"
                  >
                    <Volume2 className="w-5 h-5 shrink-0" />
                    <span className="text-xs font-bold">Voice Search</span>
                  </button>
                </div>
              </div>

              {/* Suggestions quick tags */}
              <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-xs text-gray-400">
                <span className="font-bold">Trending:</span>
                {SEARCH_SUGGESTIONS.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => {
                      setSearchQuery(tag);
                      setActiveSearchTerm(tag);
                      setCurrentTab('menu');
                    }}
                    className="bg-white hover:bg-orange-50 border border-gray-100 rounded-lg px-2.5 py-1 text-gray-600 font-medium hover:text-primary transition-all cursor-pointer"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </section>

            {/* SECTIONS 3: SWIPEABLE CATEGORIES */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              <div className="text-center">
                <span className="text-[10px] tracking-widest text-[#228B22] font-mono font-black uppercase">CHOOSE YOUR DELIGHTS</span>
                <h3 className="text-2xl sm:text-3xl font-black font-display text-gray-900 mt-1">Explore Visual Categories</h3>
                <p className="text-xs text-gray-400 max-w-sm mx-auto mt-1 leading-relaxed">Delicious delicacies cooked with fresh elements, delivered crisp.</p>
              </div>

              <div id="homepage-category-grid" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-9 gap-4 text-center">
                {[
                  { name: 'Breakfast', icon: '🥞', label: 'Breakfast Hub' },
                  { name: 'Dosas', icon: '🌯', label: 'Crispy Dosas' },
                  { name: 'Lunch Meals', icon: '🍱', label: 'Grand Meals' },
                  { name: 'Rice Specials', icon: '🍚', label: 'Rice Specials' },
                  { name: 'Biryani', icon: '🍲', label: 'Dum Biryani' },
                  { name: 'Dinner Specials', icon: '🌮', label: 'Dinner Combos' },
                  { name: 'Snacks', icon: '🧆', label: 'Street Snacks' },
                  { name: 'Sweets', icon: '🍩', label: 'Sweet Confection' },
                  { name: 'Beverages', icon: '☕', label: 'Hot Beverages' }
                ].map((cat) => (
                  <button
                    key={cat.name}
                    onClick={() => handleGroupCatalogTransition('menu', cat.name)}
                    className="bg-white hover:bg-[#FF7A00]/5 p-5 rounded-3xl border border-gray-100 hover:border-[#FF7A00]/25 shadow-sm hover:shadow-xl hover:scale-103 transition-all duration-350 cursor-pointer flex flex-col items-center justify-center gap-2 group"
                  >
                    <span className="text-3xl transition-transform group-hover:scale-115 duration-200">{cat.icon}</span>
                    <strong className="text-xs font-black text-gray-800 tracking-tight block leading-none">{cat.name}</strong>
                    <span className="text-[9.5px] text-gray-450 font-semibold block leading-none">{cat.label}</span>
                  </button>
                ))}
              </div>
            </section>

            {/* SECTIONS 4: TODAY SPECIALS WITH COUNTDOWN TIMER */}
            <section className="bg-orange-50/40 border-y border-orange-100 py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                  <div>
                    <span className="text-[10px] tracking-widest text-[#228B22] font-mono font-black uppercase">MID-DAY GRAB</span>
                    <h3 className="text-2xl sm:text-3xl font-black font-display text-gray-900 mt-1">Today's Chef Specials</h3>
                    <p className="text-xs text-gray-500 mt-1 max-w-sm">Signature premium recipes loaded with extra butter, chutney and pure ghee at crazy discounts.</p>
                  </div>
                  
                  {/* Countdown UI box */}
                  <div className="flex items-center gap-3 bg-white px-5 py-3 rounded-2xl border border-orange-200 shadow-sm shrink-0">
                    <span className="text-xs text-gray-500 font-bold uppercase tracking-wider font-mono">Offer Ends:</span>
                    <div className="flex items-center gap-1.5 font-mono text-base font-black text-primary">
                      <span className="bg-primary text-white py-1 px-1.5 rounded text-sm">{String(timeLeft.hours).padStart(2, '0')}h</span>
                      <span>:</span>
                      <span className="bg-primary text-white py-1 px-1.5 rounded text-sm">{String(timeLeft.minutes).padStart(2, '0')}m</span>
                      <span>:</span>
                      <span className="bg-primary text-white py-1 px-1.5 rounded text-sm animate-pulse">{String(timeLeft.seconds).padStart(2, '0')}s</span>
                    </div>
                  </div>
                </div>

                {/* 4 Cards Specials list */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {/* Item 1 */}
                  {[
                    { id: 'd3', name: 'Ghee Podi Roast Dosa', price: 150, image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80', tag: 'Dosa Special' },
                    { id: 'm1', name: 'Royal Andhra Veg Meals', price: 240, image: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=800&q=80', tag: 'Signature Lunch' },
                    { id: 'bi1', name: 'Hyderabadi Chicken Biryani', price: 290, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80', tag: 'Famous Dum Style' },
                    { id: 'bev1', name: 'Filter Coffee Combo (2 cups)', price: 100, image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80', tag: 'Degree Special' }
                  ].map((spec) => {
                    // Match full MenuItem
                    const itemMatch = MENU_ITEMS.find(m => m.id === spec.id)!;
                    return (
                      <div key={spec.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-xs hover:shadow-md transition-all hover:scale-101 flex flex-col">
                        <div className="relative h-44 bg-gray-100">
                          <img
                            src={spec.image}
                            alt={spec.name}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <span className="absolute top-3 left-3 bg-secondary text-white text-[9px] font-black uppercase px-2 py-0.5 rounded shadow-xs">
                            {spec.tag}
                          </span>
                        </div>
                        <div className="p-4 flex flex-col flex-grow">
                          <h4 className="font-display font-bold text-gray-900 text-sm mb-1">{spec.name}</h4>
                          <span className="text-[10px] text-gray-400 font-mono">STEADY RATE • STEAMING HOT</span>
                          
                          <div className="flex items-center justify-between mt-4 pt-3 border-t border-dashed border-gray-100">
                            <strong>₹{spec.price}</strong>
                            <button
                              onClick={() => {
                                if (itemMatch) {
                                  handleAddProductDirectCode(itemMatch);
                                }
                              }}
                              className="px-3.5 py-1.5 bg-gradient-to-r from-orange-400 to-primary text-white text-[11px] font-bold rounded-lg hover:from-primary cursor-pointer active:scale-95 transition-all"
                            >
                              Add Direct
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* SECTIONS 5: COMBO OFFERS SECTION */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="text-center">
                <span className="text-[10px] tracking-widest text-[#228B22] font-mono font-black uppercase">MASSIVE COMBOS SELECTIONS</span>
                <h3 className="text-2xl sm:text-3xl font-black font-display text-gray-900 mt-1">Authentic Combos For Mega Savings</h3>
                <p className="text-xs text-gray-400 max-w-sm mx-auto mt-1 leading-relaxed">Enjoy massive combos designed precisely to bring delicious savings.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {COMBOS.map((combo) => (
                  <div key={combo.id} className="bg-white rounded-3xl p-5 border border-dashed border-orange-200 shadow-sm hover:shadow-lg transition-all flex flex-col">
                    <div className="relative h-48 bg-gray-100 rounded-2xl overflow-hidden mb-4">
                      <img
                        src={combo.image}
                        alt={combo.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute top-3 left-3 bg-red-500 text-white font-mono text-[10px] font-black px-2.5 py-1 rounded shadow-md uppercase tracking-wider">
                        ★ {combo.discount}
                      </span>
                    </div>

                    <div className="space-y-2 flex-grow flex flex-col">
                      <div className="flex items-center justify-between">
                        <h4 className="font-display font-bold text-gray-900 text-base">{combo.name}</h4>
                        <span className="bg-amber-100 text-amber-900 text-[10px] px-1.5 rounded font-black">{combo.rating} ★</span>
                      </div>
                      
                      <p className="text-xs text-gray-500 font-sans leading-relaxed flex-grow">
                        {combo.description}
                      </p>

                      <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-auto">
                        <div>
                          <span className="text-[10.5px] text-gray-400 font-semibold block leading-none font-mono">COMBO TOTAL</span>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            <strong className="text-lg font-black text-gray-900">₹{combo.price}</strong>
                            <span className="text-xs text-gray-400 line-through">₹{combo.originalPrice}</span>
                          </div>
                        </div>

                        <button
                          onClick={() => {
                            // Find all nested items and load them to cart
                            combo.itemsIds.forEach((id) => {
                              const match = MENU_ITEMS.find(m => m.id === id);
                              if (match) {
                                handleAddProductDirectCode(match);
                              }
                            });
                          }}
                          className="px-4.5 py-2.5 bg-[#228B22] text-white text-xs font-bold rounded-xl hover:bg-emerald-700 hover:shadow-md transition-all active:scale-95 cursor-pointer"
                        >
                          Add Combo Pack
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* SECTIONS 6: RECENT ORDERS LOOP & LIFETIME REWARDS */}
            <section className="bg-gray-900 text-white py-16 border-t font-sans">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
                
                {/* Left Area: Realtime Orders activity feed block */}
                <div className="lg:col-span-6 space-y-6">
                  <div>
                    <span className="text-[10px] text-primary font-mono font-black uppercase tracking-widest block">TELEMETRY ACTIVATED</span>
                    <h3 className="text-xl sm:text-2xl font-black font-display text-white mt-0.5">Live Delivery Stream activity</h3>
                    <p className="text-xs text-gray-400 font-normal mt-1 leading-relaxed">
                      South Indians inside Hyderabad are shopping right now. Feast upon authentic hot dishes.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {recentOrders.map((ord, i) => (
                      <div key={i} className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 items-center">
                        <span className="text-3xl shrink-0">{ord.avatar}</span>
                        <div>
                          <h4 className="text-xs font-black text-white">{ord.name} <span className="text-gray-400 font-normal text-[10px]">({ord.time})</span></h4>
                          <p className="text-sm font-bold text-primary mt-0.5">✓ {ord.dish}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Area: Loyalty rewards banner details */}
                <div className="lg:col-span-6 bg-white/5 p-6 sm:p-8 rounded-3xl border border-white/5 space-y-6 flex flex-col justify-between">
                  <div className="space-y-3">
                    <span className="bg-[#228B22] text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded inline-block">
                      TAP SHOP LOYALTY PLUS
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black font-display text-white mt-1">Become a South Club Member</h3>
                    <p className="text-xs text-gray-400 font-sans leading-relaxed">
                      Unlock free deliveries on every single order, 5% immediate cashbacks as Tap Coins back into your account wallet, secret menus, and zero packaging fees.
                    </p>

                    <div className="grid grid-cols-2 gap-4 pt-3.5">
                      <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 text-center">
                        <strong className="text-2xl font-black text-amber-400 block font-sans">₹0</strong>
                        <span className="text-[10px] text-gray-400">Monthly Membership Charge</span>
                      </div>
                      <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 text-center">
                        <strong className="text-2xl font-black text-amber-400 block font-sans">10% Off</strong>
                        <span className="text-[10px] text-gray-400">Extra Weekend discounts</span>
                      </div>
                    </div>
                  </div>

                  {/* Sign up form in loyalty plus */}
                  <form onSubmit={handleHomeNewsletterSub} className="space-y-2">
                    <div className="relative">
                      <input
                        type="email"
                        value={newsletterHomeEmail}
                        onChange={(e) => {
                          setNewsletterHomeSuccess(false);
                          setNewsletterHomeEmail(e.target.value);
                        }}
                        placeholder="Join South Club: Enter email address"
                        required
                        className="w-full bg-white/10 text-white text-xs px-4 py-3.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-primary border border-white/10 placeholder-gray-500 font-sans"
                      />
                      <button
                        type="submit"
                        className="absolute right-1 top-1 bottom-1 bg-primary text-white text-xs font-bold px-4 rounded-lg hover:bg-primary-hover shadow-sm transition-all cursor-pointer"
                      >
                        Join Free
                      </button>
                    </div>

                    {newsletterHomeSuccess && (
                      <p className="text-[11px] text-emerald-400 font-black animate-pulse">
                        ✓ Hearty Welcome! Your loyalty badge codes has been dispatched. Check inbox.
                      </p>
                    )}
                  </form>
                </div>

              </div>
            </section>
          </div>
        )}

        {/* ======================================= */}
        {/* TAB 2: SHOP PAGE (MENU & FILTERING LIST) */}
        {/* ======================================= */}
        {currentTab === 'menu' && (
          <div id="shop-tab" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
            
            {/* Headers Area */}
            <div className="text-center md:text-left flex flex-col md:flex-row md:items-end justify-between border-b border-gray-100 pb-5 gap-4">
              <div>
                <span className="text-[10px] tracking-widest text-[#228B22] font-mono font-black uppercase block">TAP SHOP &amp; EAT MENU</span>
                <h2 className="text-3xl font-black font-display text-gray-900 mt-1">Our Grand South Cookbook</h2>
                <p className="text-xs text-gray-500 max-w-sm mt-0.5">Filter by categories or dietary preferences to find your absolute cravings.</p>
              </div>

              {/* Instant Search box inside Shop */}
              <div className="relative w-full md:w-80">
                <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setActiveSearchTerm(e.target.value);
                  }}
                  placeholder="Filter active dishes list..."
                  className="w-full bg-white border border-gray-200 rounded-xl pl-9 pr-3.5 py-2.5 text-xs focus:ring-1 focus:ring-primary focus:border-primary placeholder-gray-400"
                />
                {searchQuery && (
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setActiveSearchTerm('');
                    }}
                    className="absolute right-3.5 top-3 text-xs text-gray-400 hover:text-gray-900"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Side: Advanced filtering filters menu */}
              <aside className="lg:col-span-3 space-y-6">
                
                {/* 1. Category Switch list */}
                <div className="bg-white rounded-3xl p-5 border border-gray-100 shadow-xs space-y-3">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono border-b border-gray-50 pb-2">
                    Dish Category
                  </h4>
                  
                  <div className="space-y-1.5 flex flex-col">
                    {['All', 'Breakfast', 'Dosas', 'Lunch Meals', 'Rice Specials', 'Biryani', 'Dinner Specials', 'Snacks', 'Sweets', 'Beverages'].map((cat) => {
                      const isActive = selectedCategory === cat;
                      return (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategory(cat)}
                          className={`text-left w-full px-3.5 py-2.5 text-xs rounded-2xl font-extrabold transition-all duration-200 cursor-pointer border ${
                            isActive 
                              ? 'bg-[#FF7A00] text-white border-[#FF7A00] shadow-md shadow-orange-500/25 scale-[1.01] pl-4'
                              : 'bg-white border-gray-100 text-gray-700 hover:bg-gray-50/80 hover:text-[#FF7A00] pl-3.5'
                          }`}
                        >
                          {cat} {cat === 'All' ? '' : `(${MENU_ITEMS.filter(m => m.category === cat).length})`}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Advanced filters sliders & checkboxes */}
                <div className="bg-white rounded-3xl p-5 border border-gray-100 shadow-xs space-y-5">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono border-b border-gray-50 pb-2">
                    Filters options
                  </h4>

                  {/* Veg Only Selector */}
                  <label className="flex items-center gap-3 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={filterVegOnly}
                      onChange={(e) => setFilterVegOnly(e.target.checked)}
                      className="rounded text-primary focus:ring-primary w-4.5 h-4.5"
                    />
                    <div>
                      <span className="text-xs font-bold text-gray-800">🍃 Vegetarian Only</span>
                      <p className="text-[9.5px] text-gray-400">Excludes chicken/mutton dishes</p>
                    </div>
                  </label>

                  {/* Price budget slider */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-gray-750">Max Dish Price</span>
                      <strong className="text-primary">₹{filterMaxPrice}</strong>
                    </div>
                    <input
                      type="range"
                      min="50"
                      max="400"
                      step="10"
                      value={filterMaxPrice}
                      onChange={(e) => setFilterMaxPrice(parseInt(e.target.value))}
                      className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                    <div className="flex justify-between text-[10px] text-gray-400 font-mono">
                      <span>₹50</span>
                      <span>₹400</span>
                    </div>
                  </div>

                  {/* Sort Order dropdown */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-700 block font-mono uppercase">Sort Cook list By</label>
                    <select
                      value={filterSortBy}
                      onChange={(e) => setFilterSortBy(e.target.value as any)}
                      className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      <option value="popular">Popularity / Sells</option>
                      <option value="priceAsc">Price: Low to High</option>
                      <option value="priceDesc">Price: High to Low</option>
                      <option value="rating">Review Stars Rating</option>
                    </select>
                  </div>

                  {/* Reset Buttons */}
                  <button
                    onClick={() => {
                      setFilterVegOnly(false);
                      setFilterMaxPrice(400);
                      setFilterSortBy('popular');
                      setSelectedCategory('All');
                      setSearchQuery('');
                      setActiveSearchTerm('');
                    }}
                    className="w-full py-2 border border-blue-50 text-gray-500 hover:text-primary hover:bg-gray-50 rounded-xl text-xs font-bold text-center cursor-pointer"
                  >
                    Reset Active Filters
                  </button>
                </div>
              </aside>

              {/* Right Side: Rendered catalog dishes */}
              <div className="lg:col-span-9 space-y-6">
                
                {/* Result counts display */}
                <div className="flex items-center justify-between text-xs text-gray-500 bg-white px-5 py-3 rounded-2xl border border-gray-100/50">
                  <span>Showing <strong>{currentFilteredProducts.length}</strong> delicious delicacies match</span>
                  <span>Category Code: <strong className="uppercase text-primary">{selectedCategory}</strong></span>
                </div>

                {/* Grid lists */}
                {currentFilteredProducts.length === 0 ? (
                  <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 text-gray-400 space-y-3">
                    <span className="text-4xl block">🥗</span>
                    <strong className="text-base text-gray-850 font-display block">No exact dish matches</strong>
                    <p className="text-xs text-gray-400 max-w-xs mx-auto">Try lowering spiciness constraints, adjusting price filters or picking another category tab.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {currentFilteredProducts.map((p) => (
                      <ProductCard
                        key={p.id}
                        menuItem={p}
                        onAddToCart={handleAddProductDirectCode}
                        onSelect={(item) => setSelectedProduct(item)}
                        isFavorite={wishlist.includes(p.id)}
                        onToggleFavorite={handleToggleFavorite}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ======================================= */}
        {/* TAB 3: SIGNATURE MEALS EXPANDED TAB      */}
        {/* ======================================= */}
        {currentTab === 'meals' && (
          <div id="meals-tab" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
            
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="bg-secondary/10 text-secondary text-[11px] font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full inline-block">
                🍛 THE GRAN BANANA LEAF TRADITION
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-gray-900 tracking-tight">
                Traditional Heritage Meals Platter Design
              </h2>
              <p className="text-sm text-gray-500 font-sans leading-relaxed">
                Enjoy authentic feast trays representing the distinct culinary states of Southern India. Crafted with selected raw spices, natural unrefined oils, and packed beautifully in fresh banana leaf pockets inside thermal delivery chambers.
              </p>
            </div>

            {/* State meals visual layouts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {[
                {
                  id: 'm1',
                  state: 'Andhra Pradesh',
                  title: 'Royal Andhra Veg Meals Platter',
                  includes: ['Rice', 'Sambar', 'Rasam/Curry', 'Bendakaya Fry', 'Kootu Curry', 'Curd', 'Payasam', 'Pachadi', 'Pickles'],
                  price: 240,
                  spice: '🌶️🌶️🌶️ High',
                  desc: 'Perfect fire of red-chillies, Guntur tamarind extracts, and authentic Gongura leaves.',
                  image: 'https://www.google.com/imgres?q=andhra%20special%20meals&imgurl=https%3A%2F%2Fwww.mistay.in%2Ftravel-blog%2Fcontent%2Fimages%2F2020%2F06%2Fandhra-cuisine-cover-2.jpg&imgrefurl=https%3A%2F%2Fwww.mistay.in%2Ftravel-blog%2Ftop-18-must-have-local-foods-in-andhra-pradesh%2F&docid=8Cvzx7kKvJYHcM&tbnid=AEmGGBk-ucMnrM&vet=12ahUKEwiInsOd5f6UAxUTyjgGHX38JVEQnPAOegQIGxAB..i&w=960&h=639&hcb=2&ved=2ahUKEwiInsOd5f6UAxUTyjgGHX38JVEQnPAOegQIGxAB'
                },
                {
                  id: 'm2',
                  state: 'Andhra Pradesh',
                  title: 'Andhra Deluxe Non-Veg Meal Tray',
                  includes: ['Fragrant White Rice Portion', 'Andhra Red Chicken Curry', 'Spicy Mutton Roast pieces', 'Gongura Pickle Pack', 'Thick Sambar & Rasam cups', 'Fresh Sweet Payasam dessert', 'Pure Ghee Clarified Cup', 'Thick Curd & Roasted Papad'],
                  price: 320,
                  spice: '🌶️🌶️🌶️ High',
                  desc: 'Epicurean meat platter balancing juicy mutton fry and chicken gravy seasoned with stone-pounded spice pastes.',
                  image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80'
                },
                {
                  id: 'm3',
                  state: 'Telangana',
                  title: 'Telangana Festive rustic meals',
                  includes: ['Sajja Rotte (Millet Breads)', 'Ponni Rice portion', 'Aromatic Pachi Pulusu soup', 'Spiced Country Brinjal Curry', 'Telangana Mutton Charu', 'Spicy Green Chillies Pickle', 'Sweet local Crispy Sakinalu', 'Farm Fresh buttermilk'],
                  price: 260,
                  spice: '🌶️🌶️ Medium',
                  desc: 'Earthy millet-based preparations utilizing robust cumin seeds and unheated sesame seasoning.',
                  image: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=800&q=80'
                },
                {
                  id: 'm4',
                  state: 'Tamil Nadu',
                  title: 'Tamil Nadu Heritage Platter',
                  includes: ['Steamed Ponni White Rice', 'Thavali Paruppu podi', 'Chidambaram Drumstick Sambar', 'Kara Kuzhambu (Mild Tangy curry)', 'Coconut Poriyal Stir-fry', 'Roasted Kootu Curry', 'Thick Mor (Buttermilk)', 'Aromatic Saffron Elaneer Payasam'],
                  price: 230,
                  spice: '🌶️ Mild & Tasty',
                  desc: 'Subtle balances of roasted black lentils, smooth coconut cream flakes, and drumstick pulses.',
                  image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80'
                }
              ].map((plat) => {
                const itemMatch = MENU_ITEMS.find(m => m.id === plat.id)!;
                return (
                  <div key={plat.id} className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row gap-6 p-5">
                    {/* Image stage */}
                    <div className="w-full md:w-44 h-48 md:h-full shrink-0 rounded-2xl bg-gray-100 overflow-hidden relative">
                      <img
                        src={plat.image}
                        alt={plat.title}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute top-3 left-3 bg-gray-900/80 backdrop-blur-xs text-amber-400 font-mono text-[9px] font-bold px-2 py-0.5 rounded leading-none">
                        {plat.state}
                      </span>
                    </div>

                    {/* text contents state */}
                    <div className="flex-grow flex flex-col justify-between space-y-4">
                      <div>
                        <div className="flex justify-between items-start gap-1">
                          <h3 className="font-display font-extrabold text-gray-900 text-lg leading-tight">{plat.title}</h3>
                          <strong className="text-lg font-black text-primary font-sans">₹{plat.price}</strong>
                        </div>
                        <p className="text-xs text-gray-500 font-sans mt-1 leading-normal">{plat.desc}</p>
                      </div>

                      <div className="space-y-1.5">
                        <span className="text-[10px] text-gray-400 font-mono font-bold block uppercase">Platter Includes Checklist:</span>
                        <div className="grid grid-cols-2 gap-x-2 gap-y-1">
                          {plat.includes.map((inc, i) => (
                            <span key={i} className="text-[11px] text-gray-650 font-sans font-medium flex items-center gap-1">
                              <Check className="w-3 h-3 text-[#228B22] shrink-0" />
                              <span className="truncate">{inc}</span>
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-gray-50 text-xs">
                        <span className="font-mono text-gray-400">🔥 Spice Index: <strong>{plat.spice}</strong></span>
                        <button
                          onClick={() => {
                            if (itemMatch) {
                              handleAddProductDirectCode(itemMatch);
                            }
                          }}
                          className="px-5 py-2 bg-gradient-to-r from-orange-400 to-primary text-white font-bold rounded-xl hover:from-primary hover:to-orange-600 transition-all cursor-pointer shadow-xs active:scale-95"
                        >
                          Book Platter
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ======================================= */}
        {/* TAB 4: HOT OFFERS PAGE (PROMO / COUPONS) */}
        {/* ======================================= */}
        {currentTab === 'offers' && (
          <div id="offers-tab" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
            
            <div className="text-center max-w-xl mx-auto space-y-2">
              <span className="bg-[#228B22]/15 text-secondary text-xs px-3.5 py-1.5 rounded-full font-black uppercase font-mono tracking-wider">
                🎁 PROMOTIONAL SAVINGS
              </span>
              <h2 className="text-3xl font-black font-display text-gray-900 tracking-tight">Active Discount Coupons</h2>
              <p className="text-xs text-gray-500 leading-relaxed font-sans">
                Copy and apply these promo codes in your order cart drawer. Free delivery on subtotals above ₹500!
              </p>
            </div>

            {/* Coupons Card list Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { code: 'SOUTH10', desc: 'Unlock flat 10% cash savings. Generates instant discounts on entire visual menus.', min: 200, style: 'from-orange-500 to-amber-500' },
                { code: 'DOSA20', desc: 'Love Crispy Crepes? Claim direct 20% discount on entire Dosa category list.', min: 150, style: 'from-[#228B22] to-[#2E8B57]' },
                { code: 'MEALS15', desc: 'Enjoy grand banquets. Save massive 15% discount on all Deluxe State Meals and Lunch Platter combo items.', min: 300, style: 'from-blue-600 to-indigo-600' }
              ].map((c) => (
                <div key={c.code} className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-md hover:shadow-xl transition-all flex flex-col justify-between">
                  <div className={`bg-gradient-to-r ${c.style} p-6 text-white text-center rounded-b-3xl relative overflow-hidden`}>
                    <div className="absolute -left-10 -bottom-10 h-24 w-24 bg-white/10 rounded-full blur-xl" />
                    <span className="text-[10px] tracking-widest text-white/85 font-mono uppercase font-black block">PROMO SAVINGS CARD</span>
                    <strong className="text-3xl font-black font-display block uppercase mt-1 tracking-tight">{c.code}</strong>
                  </div>

                  <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
                    <p className="text-sm text-gray-600 font-sans leading-relaxed text-center">
                      "{c.desc}"
                    </p>

                    <div className="space-y-4">
                      <div className="flex justify-between items-center text-xs text-gray-500 font-mono border-t border-dashed border-gray-150 pt-4">
                        <span>Minimum Order value</span>
                        <strong>₹{c.min}</strong>
                      </div>

                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(c.code);
                          alert(`Coupon "${c.code}" copied to clipboard! Paste it inside the checkout cart drawer.`);
                        }}
                        className="w-full py-2.5 bg-gray-150 hover:bg-orange-500 text-gray-700 hover:text-white font-bold text-xs rounded-xl transition-all text-center cursor-pointer"
                      >
                        Copy Promo Code
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Other extra discounts campaigns */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-6 sm:p-10 border border-orange-100/50 flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="space-y-3 max-w-xl text-center lg:text-left">
                <span className="bg-primary/10 text-primary text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded">LOYALTY BONUS</span>
                <h4 className="text-xl sm:text-2xl font-black font-display text-gray-900 mt-1">Unlock Referral Promo Cash</h4>
                <p className="text-xs text-gray-600 font-sans leading-relaxed">
                  Refer premium South Indian meals to friends! When they order their first lacy butter masala dosa combo, both of you collect an absolute, verified <strong>₹100 direct cash coupon</strong> straight into your account wallets.
                </p>
              </div>

              <button
                onClick={() => {
                  alert('Referral links copied to your organic sharing card! Dispatch it to your WhatsApp friends network.');
                }}
                className="px-6 py-3.5 bg-[#228B22] hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-all cursor-pointer shadow-sm shadow-emerald-50 shrink-0"
              >
                Copy My Referral URL link
              </button>
            </div>
          </div>
        )}

        {/* ======================================= */}
        {/* TAB 5: CATERING SERVICES TAB              */}
        {/* ======================================= */}
        {currentTab === 'catering' && (
          <CateringForm />
        )}

        {/* ======================================= */}
        {/* TAB 6: ABOUT US PAGE                      */}
        {/* ======================================= */}
        {currentTab === 'about' && (
          <div id="about-tab" className="max-w-6xl mx-auto px-4 py-16 space-y-16">
            
            {/* Visual rows layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left text story columns */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-[10px] tracking-widest text-[#228B22] font-mono font-black uppercase block">THE LINEAGE RECIPES</span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-gray-900 mt-0.5">Authentic South Indian Lineage, Reimagined For Modern Foodies</h2>
                </div>

                <div className="space-y-4 text-sm text-gray-600 leading-relaxed font-sans font-normal">
                  <p>
                    Tap Shop &amp; Eat was seeded under a simple, sacred oath: protecting and delivering the uncompromised authenticity of Southern heritage culinary treasures without artificial enhancements or preservatives.
                  </p>
                  <p>
                    Every sunrise, our lineage batter artisans slow-grind premium black lentils (Urad dal) and raw raw rice on heavy stone machinery, letting fermentation rise naturally. We use traditional clay pots to boil spices, real wood fires for signature stews, and pure farm-fresh cow ghee (clarified butter) to glaze gold dosas.
                  </p>
                  <p>
                    Our food packaging uses eco-friendly, biodegradable banana leaf linings inside clinical, food-grade thermal insulation chambers. Each dish is delivered steaming warm, maintaining moisture, texture, and taste exactly as served in traditional lineage banquet ceremonies.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100 font-sans">
                  <div>
                    <strong className="text-3xl font-black text-primary block">💯 Fresh</strong>
                    <span className="text-[10.5px] text-gray-500 uppercase font-mono block">Stone ground daily</span>
                  </div>
                  <div>
                    <strong className="text-3xl font-black text-[#228B22] block">☘️ Pure</strong>
                    <span className="text-[10.5px] text-gray-500 uppercase font-mono block">Banana Leaf Wrapping</span>
                  </div>
                  <div>
                    <strong className="text-3xl font-black text-amber-500 block">⚡ Warm</strong>
                    <span className="text-[10.5px] text-gray-500 uppercase font-mono block">Piping-hot delivery</span>
                  </div>
                </div>
              </div>

              {/* Right illustrative photocard */}
              <div className="lg:col-span-5 relative">
                <div className="relative rounded-3xl overflow-hidden aspect-4/5 border border-gray-200 shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80"
                    alt="Traditional south culinary processes spices grinding"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                {/* floating graphics card */}
                <div className="absolute -bottom-6 -left-6 bg-white p-5 rounded-2xl border border-gray-100 shadow-lg max-w-xs space-y-1">
                  <strong className="text-xs font-black text-gray-900 block leading-tight">Lineage Cooking standard</strong>
                  <span className="text-xs text-gray-400 font-sans block leading-relaxed">No color additives, no factory vegetable oils, 100% natural spices only.</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ======================================= */}
        {/* TAB 7: CONTACT US PAGE                    */}
        {/* ======================================= */}
        {currentTab === 'contact' && (
          <div id="contact-tab" className="max-w-6xl mx-auto px-4 py-16 space-y-12">
            
            <div className="text-center max-w-xl mx-auto space-y-2">
              <span className="bg-primary/10 text-primary text-xs px-2.5 py-1 rounded-full font-black uppercase font-mono">SUPPORT TEAM ACTIVE</span>
              <h2 className="text-3xl font-black font-display text-gray-900 tracking-tight">Reach Our Kitchen Headquarters</h2>
              <p className="text-xs text-gray-500 leading-normal font-sans">
                Our kitchen operators, chefs, and catering banquet managers are online. Select your support pathway now!
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left text coordinates cards */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* 1. Direct phone and call coordinates card */}
                <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xs space-y-4">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono border-b border-gray-50 pb-2">
                    Instant Connect Details
                  </h4>

                  <div className="space-y-4 text-sm font-sans text-gray-600">
                    <div className="flex gap-4 items-start">
                      <div className="p-2.5 rounded-xl bg-orange-100 text-primary shrink-0">
                        <Phone className="w-5 h-5 shrink-0" />
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-bold text-gray-400 font-mono">CALL OUR CENTRAL HOST KITCHEN</span>
                        <strong className="text-gray-900 block font-sans text-sm mt-0.5">+91 98765 43210 / 040-4201020</strong>
                      </div>
                    </div>

                    <div className="flex gap-4 items-start border-t border-gray-55 pt-3.5">
                      <div className="p-2.5 rounded-xl bg-emerald-100 text-[#228B22] shrink-0">
                        <MessageSquare className="w-5 h-5 shrink-0" />
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-bold text-gray-400 font-mono">INSTANT SUPPORT TELEGRAM/WHATSAPP</span>
                        <a 
                          href="https://wa.me/919876543210" 
                          target="_blank" 
                          rel="noreferrer"
                          className="text-[#228B22] font-black text-sm block mt-0.5 hover:underline"
                        >
                          Click to Speak on WhatsApp
                        </a>
                      </div>
                    </div>

                    <div className="flex gap-4 items-start border-t border-gray-55 pt-3.5">
                      <div className="p-2.5 rounded-xl bg-amber-100 text-[#D4A017] shrink-0">
                        <MapPin className="w-5 h-5 shrink-0" />
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-bold text-gray-400 font-mono">HQ PHYSICAL LOCATION ADDRESS</span>
                        <span className="text-gray-800 font-semibold block text-xs leading-normal mt-0.5">
                          No. 45, Banana Leaf Arcade, Kavuri Hills, Jubilee Hills, Hyderabad - 500033
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. Customer feedback/Satisfaction stats Card */}
                <div className="bg-gradient-to-br from-[#111827] to-gray-900 text-white rounded-3xl p-6 shadow-md space-y-4">
                  <div className="flex items-center gap-2">
                    <BadgeCheck className="w-5 h-5 text-[#228B22]" />
                    <strong className="text-xs text-primary font-mono font-black uppercase">TAP SAFE COMMITMENT</strong>
                  </div>
                  <h4 className="text-base font-bold font-display text-white">Clinical Hygiene Verified</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    Every batch is temperature checked before leaving our facilities. Our valets are vaccinated, fully sanitize delivery buckets, and offer 100% contactless door-step drops.
                  </p>
                </div>
              </div>

              {/* Right Columns: Email message contact submission form */}
              <aside className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-6">
                
                {contactSuccess ? (
                  <div id="contact-success" className="p-6 bg-emerald-50 border border-emerald-100 rounded-2xl text-center space-y-4 animate-in zoom-in-95">
                    <div className="h-12 w-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                      <Check className="w-6 h-6 stroke-[3]" />
                    </div>
                    <div>
                      <h4 className="font-display font-extrabold text-gray-900 text-lg">Message Received!</h4>
                      <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto font-sans">
                        Namaste! We have received your query message successfully. Our Customer Care team will address your concern via phone or email within 1 hour.
                      </p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4 font-sans text-sm">
                    <h3 className="text-lg font-bold font-display text-gray-900 tracking-tight">
                      Drop Our Culinary Leads a Message
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-600 uppercase tracking-widest font-mono">Your Name *</label>
                        <input
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="Keerthi"
                          className="w-full bg-gray-55/40 border border-gray-200 rounded-lg px-3.5 py-2.5 focus:ring-1 focus:ring-primary focus:outline-none"
                        />
                      </div>

                      {/* Phone */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-600 uppercase tracking-widest font-mono">Phone Number *</label>
                        <input
                          type="tel"
                          required
                          value={contactPhone}
                          onChange={(e) => setContactPhone(e.target.value)}
                          placeholder="+91 98765 XXXXX"
                          className="w-full bg-gray-55/40 border border-gray-200 rounded-lg px-3.5 py-2.5 focus:ring-1 focus:ring-primary focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-600 uppercase tracking-widest font-mono">Email Address (Optional)</label>
                      <input
                        type="email"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="user@example.com"
                        className="w-full bg-gray-55/40 border border-gray-200 rounded-lg px-3.5 py-2.5 focus:ring-1 focus:ring-primary focus:outline-none"
                      />
                    </div>

                    {/* Message */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-600 uppercase tracking-widest font-mono">Your Message Concern *</label>
                      <textarea
                        required
                        rows={4}
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        placeholder="Discuss food allergen details, custom package modifications or ask bulk home order supports..."
                        className="w-full bg-gray-55/40 border border-gray-200 rounded-lg p-3.5 focus:ring-1 focus:ring-primary focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 bg-primary hover:bg-primary-hover text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-sm text-center"
                    >
                      Dispatch Message
                    </button>
                  </form>
                )}
              </aside>
            </div>
          </div>
        )}

        {/* ======================================= */}
        {/* TAB 8: LIVE TRACKING ORDER VIEWS        */}
        {/* ======================================= */}
        {currentTab === 'tracking' && (
          <OrderTracker
            order={activeOrder}
            onClose={() => {
              setCurrentTab('home');
              setActiveOrder(null);
            }}
          />
        )}
      </main>

      {/* 4. FOOTER */}
      <Footer onNavigateToTab={handleGroupCatalogTransition} />

      {/* 5. SIDE CART SLIDE OUT DRAWER OVERLAYS */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onCheckout={handleCheckoutProcess}
      />

      {/* 6. MODALS POPUPS EXECUTIONS */}
      
      {/* A. Dish Detail Modal */}
      <ProductDetailModal
        menuItem={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddProductWithSpecs}
      />

      {/* B. Voice Search Listening visual overlay */}
      {showVoiceSearchModal && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center space-y-6 border border-orange-100 shadow-2xl animate-in zoom-in-95">
            <div className="h-20 w-20 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto relative">
              <span className="absolute inset-0 bg-red-400 rounded-full scale-125 opacity-20 animate-ping"></span>
              <Volume2 className="w-9 h-9" />
            </div>

            <div className="space-y-1.5 focus:outline-none">
              <span className="text-[10px] text-primary font-mono uppercase font-black tracking-widest block animate-pulse">Voice Assistant Activated</span>
              <h4 className="font-display font-extrabold text-gray-900 text-base">Say product name now</h4>
              <p className="text-xs text-gray-500 font-mono font-medium truncate pt-1">{voiceText}</p>
            </div>

            <div className="pt-2">
              {voiceSearchStatus === 'listening' ? (
                <div className="flex gap-1 justify-center py-2 h-6">
                  <span className="w-1.5 h-full bg-primary rounded animate-pulse" style={{ animationDelay: '0.1s' }} />
                  <span className="w-1.5 h-full bg-primary rounded animate-pulse" style={{ animationDelay: '0.2s' }} />
                  <span className="w-1.5 h-full bg-primary rounded animate-pulse" style={{ animationDelay: '0.3s' }} />
                  <span className="w-1.5 h-full bg-primary rounded animate-pulse" style={{ animationDelay: '0.4s' }} />
                </div>
              ) : (
                <span className="text-xs text-[#228B22] font-semibold block h-6">✓ Matches Found! Searching catalog...</span>
              )}
            </div>

            <button
              onClick={() => {
                setShowVoiceSearchModal(false);
                setVoiceSearchStatus('idle');
              }}
              className="px-6 py-2 border border-gray-150 text-gray-500 hover:bg-gray-50 rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              Cancel Speak
            </button>
          </div>
        </div>
      )}

      {/* C. Wishlist saved list dialog */}
      {showWishlistModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-5 sm:p-6 max-w-md w-full shadow-2xl space-y-4 animate-in zoom-in-95 flex flex-col max-h-[80vh]">
            <div className="flex justify-between items-center border-b border-gray-100 pb-3">
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-red-500 fill-red-500" />
                <h4 className="text-lg font-black font-display text-gray-900 tracking-tight">Your Saved Cravings</h4>
              </div>
              <button
                onClick={() => setShowWishlistModal(false)}
                className="p-1 rounded-lg text-gray-400 hover:text-gray-900 hover:bg-gray-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* List */}
            <div className="flex-grow overflow-y-auto space-y-4 py-2">
              {wishlist.length === 0 ? (
                <div className="text-center py-10 text-gray-400 space-y-2">
                  <span className="text-3xl block">❤️</span>
                  <p className="text-xs font-medium">Your favorite cravings drawer is empty.</p>
                  <span className="text-[10px] text-gray-400 block">Save dishes while scanning the menu to secure them here.</span>
                </div>
              ) : (
                wishlist.map((id) => {
                  const dish = MENU_ITEMS.find(m => m.id === id);
                  if (!dish) return null;
                  return (
                    <div key={id} className="flex gap-3.5 items-center justify-between">
                      <div className="flex gap-3 items-center">
                        <img
                          src={dish.image}
                          alt={dish.name}
                          className="h-12 w-12 rounded-lg object-cover bg-gray-150 border border-gray-100"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <strong className="text-xs text-gray-900 block leading-tight">{dish.name}</strong>
                          <span className="text-[10px] text-gray-450 block font-sans font-medium mt-0.5">₹{dish.price} • {dish.deliveryTime}min</span>
                        </div>
                      </div>

                      <div className="flex gap-2 shrink-0">
                        <button
                          onClick={() => {
                            handleAddProductDirectCode(dish);
                            setShowWishlistModal(false);
                          }}
                          className="bg-primary text-white text-[10px] px-3 py-1.5 rounded-lg font-bold shadow-xs cursor-pointer active:scale-95"
                        >
                          Add Cart
                        </button>
                        <button
                          onClick={() => handleToggleFavorite(dish.id)}
                          className="p-1 rounded-lg hover:bg-red-50 text-red-500 cursor-pointer"
                        >
                          <Trash2Icon className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <button
              onClick={() => {
                setShowWishlistModal(false);
                setCurrentTab('menu');
              }}
              className="w-full py-2.5 bg-gray-950 text-white font-bold text-xs rounded-xl hover:bg-gray-800 transition-colors text-center cursor-pointer"
            >
              Continue Scanning Full Menu
            </button>
          </div>
        </div>
      )}

      {/* Backdrop Decorative Text from Immersive UI */}
      <div className="absolute -bottom-24 -left-20 text-[220px] font-black text-gray-100 select-none -z-10 tracking-tighter opacity-10 pointer-events-none md:block hidden font-display">
        SOUTH
      </div>

    </div>
  );
}

// Small helper representing Trash icon cleanly if needed
function Trash2Icon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M3 6h18" />
      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
    </svg>
  );
}
