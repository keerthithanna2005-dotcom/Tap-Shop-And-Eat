/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Check, Clock, MapPin, Sparkles, Bike, MessageSquare, Phone, ArrowLeft, RotateCcw, AlertTriangle, X } from 'lucide-react';
import { OrderStatus } from '../types';

interface OrderTrackerProps {
  order: OrderStatus | null;
  onClose: () => void;
}

export default function OrderTracker({ order, onClose }: OrderTrackerProps) {
  const [step, setStep] = useState<number>(0); // 0: received, 1: preparing, 2: delivery, 3: delivered
  const [remainingTime, setRemainingTime] = useState<number>(25);
  const [showChatModal, setShowChatModal] = useState(false);
  const [chatInputs, setChatInputs] = useState('');
  const [chatLogs, setChatLogs] = useState<Array<{ sender: 'user' | 'driver'; text: string; time: string }>>([
    { sender: 'driver', text: 'Namaste! I have picked up your steaming hot South Indian platter from the Tap Shop & Eat Kitchen. Enroute to your location now.', time: 'Just now' }
  ]);

  useEffect(() => {
    if (order) {
      setRemainingTime(order.eta);
      setStep(0);
    }
  }, [order]);

  // Timed simulation of order stages
  useEffect(() => {
    if (step >= 3) return;

    const timer = setInterval(() => {
      setStep(prev => {
        const next = prev + 1;
        if (next === 1) setRemainingTime(18);
        if (next === 2) setRemainingTime(10);
        if (next === 3) setRemainingTime(0);
        return next;
      });
    }, 15000); // Progress steps every 15 seconds for nice live demonstration

    return () => clearInterval(timer);
  }, [step]);

  // Countdown timer for ETA simulation
  useEffect(() => {
    if (remainingTime <= 0) return;

    const countdown = setInterval(() => {
      setRemainingTime(prev => Math.max(1, prev - 1));
    }, 60000); // Decrease remaining minutes every real minute

    return () => clearInterval(countdown);
  }, [remainingTime]);

  if (!order) return null;

  const stepsInfo = [
    { title: 'Order Received', desc: 'Secure payment cleared. Kicking off traditional preparation.', icon: '📜' },
    { title: 'Lineage Prep on Banana Leaf', desc: 'Chefs are layering ghee on crisp dosas & steaming fluffy idlis.', icon: '🍃' },
    { title: 'Valet Out for Delivery', desc: 'Ramesh is speeding hot boxes wrapped in insulated thermal packs.', icon: '🚴' },
    { title: 'Delivered Fresh & Hot!', desc: 'Enjoy authentic traditional flavors right at your doorstep.', icon: '🍽️' }
  ];

  const handleSimulateFastForward = () => {
    if (step < 3) {
      setStep(prev => {
        const next = prev + 1;
        if (next === 1) setRemainingTime(15);
        if (next === 2) setRemainingTime(8);
        if (next === 3) setRemainingTime(0);
        return next;
      });
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInputs.trim()) return;

    const userMsg = { sender: 'user' as const, text: chatInputs, time: 'Just now' };
    setChatLogs(prev => [...prev, userMsg]);
    setChatInputs('');

    // Driver auto reply
    setTimeout(() => {
      const answers = [
        'Sure! On my way, traversing the Hi-Tech city flyover. Reaching in 5 mins.',
        'Got it. I will ring your apartment bell or leave it with security as requested.',
        'The boxes are inside the thermal insulated container. They will be piping hot when I arrive!'
      ];
      const botMsg = {
        sender: 'driver' as const,
        text: answers[Math.floor(Math.random() * answers.length)],
        time: 'Just now'
      };
      setChatLogs(prev => [...prev, botMsg]);
    }, 15000);
  };

  return (
    <div id="order-tracker-screen" className="max-w-4xl mx-auto px-4 py-8 space-y-8 animate-in fade-in duration-300">
      
      {/* Tracker Top back banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gray-100 pb-5">
        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            className="p-2.5 rounded-xl border border-gray-200 text-gray-600 hover:text-primary hover:bg-gray-50 bg-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl md:text-2xl font-black font-display text-gray-900 tracking-tight">Live Feast Tracking</h2>
              <span className="bg-secondary/10 text-secondary text-[11px] px-2.5 py-0.5 rounded-md font-black tracking-wide font-mono animate-pulse">
                LIVE STATUS
              </span>
            </div>
            <p className="text-xs text-gray-500 font-mono mt-0.5">Order ID: #{order.id} • Registered via Tap Delivery Network</p>
          </div>
        </div>

        {/* Speed up simulation trigger button */}
        {step < 3 && (
          <button
            onClick={handleSimulateFastForward}
            className="text-xs bg-amber-50 hover:bg-amber-100/80 text-amber-700 font-extrabold border border-amber-200 px-4.5 py-2.5 rounded-xl flex items-center gap-2 shadow-xs transition-all active:scale-95 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
            <span>Fast Forward Delivery</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COMPONENT: Interactive visual milestones and map representation */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Milestone steps stack card */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-6">
            <h3 className="text-sm font-bold text-gray-800 uppercase tracking-widest font-mono border-b border-gray-100 pb-2">
              Step-by-step Milestones
            </h3>

            <div className="space-y-6 relative before:content-[''] before:absolute before:left-6 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-100">
              {stepsInfo.map((st, i) => {
                const isCompleted = step > i;
                const isActive = step === i;
                const isPending = step < i;

                return (
                  <div key={i} className="flex gap-4 relative z-10 items-start">
                    {/* Circle badge */}
                    <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isCompleted 
                        ? 'bg-secondary border-secondary text-white shadow-sm'
                        : isActive
                        ? 'bg-primary border-primary text-white shadow-md scale-108'
                        : 'bg-white border-gray-200 text-gray-400'
                    }`}>
                      {isCompleted ? (
                        <Check className="w-5 h-5 stroke-[3]" />
                      ) : (
                        <span className="text-xl">{st.icon}</span>
                      )}
                    </div>

                    {/* text content details */}
                    <div className="pt-1.5">
                      <h4 className={`text-sm font-black transition-colors ${
                        isActive ? 'text-primary' : isCompleted ? 'text-gray-900' : 'text-gray-400'
                      }`}>
                        {st.title}
                      </h4>
                      <p className="text-xs text-gray-400 font-normal mt-0.5 font-sans leading-relaxed">
                        {st.desc}
                      </p>
                      {isActive && (
                        <span className="text-[10px] font-bold text-primary font-mono inline-block bg-orange-50 px-2 py-0.5 rounded mt-1.5 animate-pulse">
                          Kitchen Working Crew Active...
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Styled Mock Route Map display */}
          <div className="bg-[#E5E9F0]/80 rounded-3xl relative h-64 overflow-hidden border border-gray-200/50 flex flex-col items-center justify-center shadow-inner">
            {/* Grid styling background */}
            <div className="absolute inset-0 opacity-15" style={{ 
              backgroundImage: 'radial-gradient(circle, #ff7a00 1.5px, transparent 1.5px)', 
              backgroundSize: '24px 24px' 
            }} />

            {/* Custom map streets styling representation */}
            <div className="absolute top-1/4 left-5 right-5 h-2 bg-white rounded-full opacity-70 rotate-3" />
            <div className="absolute bottom-1/3 left-10 right-10 h-2 bg-white rounded-full opacity-70 -rotate-2" />
            <div className="absolute left-1/3 top-5 bottom-5 w-2 bg-white rounded-full opacity-70" />
            
            {/* Route track overlay line */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
              <path 
                d="M 50,180 Q 200,90 350,130 T 700,50" 
                fill="none" 
                stroke="#FF7A00" 
                strokeWidth="4" 
                strokeDasharray="6 4" 
              />
            </svg>

            {/* Kitchen Station milestone */}
            <div className="absolute left-12 bottom-12 text-center z-10 bg-white px-2.5 py-1.5 rounded-xl shadow-md border border-orange-100 flex items-center gap-1.5">
              <span className="text-[10px] font-black p-1 bg-gradient-to-tr from-primary to-amber-500 text-white rounded">TS&amp;E 🔥</span>
              <span className="text-[10px] font-bold text-gray-800">Kitchen Base</span>
            </div>

            {/* Destination milestone */}
            <div className="absolute right-12 top-12 text-center z-10 bg-white px-2.5 py-1.5 rounded-xl shadow-md border border-emerald-100 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#228B22] shrink-0" />
              <span className="text-[10px] font-bold text-gray-850">Home Dropoff</span>
            </div>

            {/* Moving delivery valet bike representative */}
            <div 
              className="absolute bg-primary text-white p-2.5 rounded-full shadow-lg border border-white z-20 transition-all duration-1000 flex items-center justify-center animate-float"
              style={{
                left: step === 0 ? '15%' : step === 1 ? '40%' : step === 2 ? '70%' : '85%',
                top: step === 0 ? '60%' : step === 1 ? '45%' : step === 2 ? '35%' : '15%',
              }}
            >
              <Bike className="w-5 h-5 shrink-0" />
            </div>

            {/* Float visual card helper */}
            <div className="absolute bottom-4 right-4 bg-black/75 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg text-[10px] uppercase tracking-wider font-mono">
              ⛳ Simulating Realtime GPS Data
            </div>
          </div>
        </div>

        {/* RIGHT COMPONENT: Delivery details, billing items summary, messenger mockup */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Estimated ETA card */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-950 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden">
            <div className="absolute -right-10 -bottom-10 h-32 w-32 bg-primary/10 rounded-full blur-2xl" />
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] tracking-widest text-primary font-mono uppercase font-black block">
                    Estimated Arrival 
                  </span>
                  <p className="text-3xl sm:text-4xl font-extrabold font-display text-white mt-1">
                    {remainingTime > 0 ? `${remainingTime} mins` : 'Food Arrived'}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/10">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
              </div>

              {/* Status bar visualization */}
              <div className="pt-2">
                <div className="flex items-center justify-between text-xs text-gray-400 mb-1.5">
                  <span>Valet: Ramesh Kumar</span>
                  <span>78% travel route cleared</span>
                </div>
                <div className="w-full bg-white/15 rounded-full h-1">
                  <div 
                    className="bg-primary h-1 rounded-full transition-all duration-500" 
                    style={{ width: `${(step + 1) * 25}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Valet profile description card */}
          <div className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm space-y-4">
            <div className="flex items-center gap-3 border-b border-gray-50 pb-3">
              {/* Valet Avatar */}
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
                  alt="Ramesh Kumar Valet Profile"
                  className="w-12 h-12 rounded-xl object-cover"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute -bottom-1 -right-1 bg-secondary text-white rounded-full p-0.5 border-2 border-white text-[8px] font-black">🍃</span>
              </div>

              <div className="flex-grow">
                <h4 className="text-sm font-black text-gray-900 leading-tight">Ramesh Kumar</h4>
                <div className="flex items-center gap-1 text-[11px] text-gray-500 mt-0.5">
                  <span className="bg-amber-100 text-amber-900 px-1 py-0.2 rounded font-bold">4.9 ★</span>
                  <span>• Vaccinated • 1,200 Deliveries for Tap Shop</span>
                </div>
              </div>
            </div>

            {/* Quick action buttons for messenger fake */}
            <div className="grid grid-cols-2 gap-3.5">
              <button
                type="button"
                onClick={() => setShowChatModal(true)}
                className="py-2.5 rounded-xl border border-gray-200 hover:border-primary text-gray-700 hover:text-primary transition-all text-xs font-bold flex items-center justify-center gap-1.5 bg-white cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 shrink-0" />
                <span>Message Ramesh</span>
              </button>
              <a
                href="tel:+919876543210"
                onClick={(e) => { e.preventDefault(); alert('Calling mock number: +91 98765 43210'); }}
                className="py-2.5 rounded-xl bg-orange-50 text-primary border border-orange-100 text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-primary hover:text-white transition-all"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>Call Valet</span>
              </a>
            </div>
          </div>

          {/* Bill items summary catalog */}
          <div className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm space-y-4">
            <h4 className="text-xs font-bold text-gray-800 uppercase tracking-widest font-mono border-b border-gray-50 pb-2">
              Deliver List summary
            </h4>

            <div className="space-y-3 max-h-48 overflow-y-auto">
              {order.items.map((item, index) => (
                <div key={index} className="flex items-center justify-between text-xs text-gray-700">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-900 w-5 font-mono">{item.quantity}x</span>
                    <span>{item.menuItem.name}</span>
                  </div>
                  <span className="font-bold text-gray-900">₹{item.menuItem.price * item.quantity}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-dashed border-gray-100 pt-3 flex items-center justify-between text-xs">
              <span className="text-gray-500 font-bold">Paid via UPI</span>
              <strong className="text-sm font-black text-gray-950">Grand Paid: ₹{order.total}</strong>
            </div>

            {/* Drop off location target */}
            <div className="bg-gray-50 rounded-xl p-3 border border-gray-100/50 space-y-1">
              <span className="text-[9.5px] uppercase font-bold text-gray-400 block font-mono">DELIVERY DESTINATION</span>
              <p className="text-xs text-gray-600 font-sans leading-relaxed">{order.address}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Internal Mock Messenger chat overlays */}
      {showChatModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl overflow-hidden max-w-md w-full shadow-2xl flex flex-col h-[500px]">
            {/* toolbar */}
            <div className="p-4 bg-primary text-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
                  alt="Ramesh Kumar Valet Avatar"
                  className="w-10 h-10 rounded-full object-cover border-2 border-white/20"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold font-display text-sm">Ramesh Kumar</h4>
                  <span className="text-[10px] text-white/80 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-ping inline-block"></span>
                    Active Delivery Agent
                  </span>
                </div>
              </div>

              <button
                onClick={() => setShowChatModal(false)}
                className="p-1.5 rounded-lg bg-black/10 text-white hover:bg-black/25 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Logs display scroll section */}
            <div className="flex-grow overflow-y-auto p-4 space-y-3.5 bg-gray-50">
              {chatLogs.map((log, index) => {
                const isUser = log.sender === 'user';
                return (
                  <div key={index} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-xs font-sans ${
                      isUser
                        ? 'bg-primary text-white rounded-br-none'
                        : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none'
                    }`}>
                      <p className="leading-relaxed">{log.text}</p>
                      <span className={`text-[9px] block mt-1 text-right ${isUser ? 'text-white/70' : 'text-gray-400'}`}>
                        {log.time}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Input keyboard actions form */}
            <form onSubmit={handleSendMessage} className="p-3 border-t border-gray-100 flex gap-2 items-center shrink-0">
              <input
                type="text"
                value={chatInputs}
                onChange={(e) => setChatInputs(e.target.value)}
                placeholder="Ask Ramesh to ring apartment bell..."
                className="flex-grow bg-white border border-gray-250 rounded-xl px-4 py-2 text-xs focus:ring-1 focus:ring-primary focus:border-primary shrink-0"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-primary text-white text-xs font-bold rounded-xl hover:bg-primary-hover transition-colors shrink-0 cursor-pointer"
              >
                Send
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
