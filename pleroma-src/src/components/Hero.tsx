import React, { useState, useEffect } from 'react';
import { ArrowRight, Star, ShieldCheck, Zap, Sparkles, Compass } from 'lucide-react';
import { TypewriterText } from './TypewriterText';

interface HeroProps {
  onShopClick: () => void;
  onSubscriptionClick: () => void;
}

const STACKED_CARDS = [
  {
    id: 1,
    title: 'Nova Rose Cluster',
    subtitle: 'Refined White & Silver Eucalyptus',
    price: '£48',
    badge: 'Bestseller Drop',
    stock: 'In Stock',
    image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=1000&q=85',
    tagIcon: '100%',
    tagTitle: 'Compostable Wrap',
    tagSub: 'Zero single-use plastics'
  },
  {
    id: 2,
    title: 'Nebula Ranunculus',
    subtitle: 'Butterfly ranunculus & chartreuse hellebores',
    price: '£52',
    badge: 'Atelier Favorite',
    stock: 'Limited Harvest',
    image: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=1000&q=85',
    tagIcon: '2hr',
    tagTitle: 'Express Courier',
    tagSub: 'Refrigerated electric cargo'
  },
  {
    id: 3,
    title: 'Solstice Peonies',
    subtitle: 'Coral Peonies & Wild Larkspur',
    price: '£56',
    badge: 'Seasonal Peak',
    stock: 'Fresh Sunrise Cut',
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=1000&q=85',
    tagIcon: '7-Day',
    tagTitle: 'Vase Guarantee',
    tagSub: 'Unblown stem bud delivery'
  }
];

export const Hero: React.FC<HeroProps> = ({ onShopClick, onSubscriptionClick }) => {
  const [activeOffset, setActiveOffset] = useState(0);

  // Auto-rotate the 3 stacked cards every 2 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveOffset((prev) => (prev + 1) % STACKED_CARDS.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section 
      id="hero-section" 
      className="relative overflow-hidden pt-10 sm:pt-16 pb-24 md:pb-32 border-b border-white/10"
    >
      {/* Soft Ambient Glow Effect */}
      <div 
        className="absolute top-1/3 right-1/4 w-[500px] sm:w-[750px] h-[450px] rounded-full pointer-events-none -z-10 animate-glow"
        style={{
          background: 'radial-gradient(circle, rgba(163, 181, 117, 0.25) 0%, transparent 70%)',
          filter: 'blur(80px)'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6 scroll-reveal">
            
            {/* Pill Eyebrow */}
            <div 
              id="hero-eyebrow" 
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-card text-xs font-modern font-semibold tracking-widest text-[#A3B575]"
            >
              <span className="w-2 h-2 rounded-full bg-[#A3B575] animate-ping" />
              <span className="text-white tracking-wider">LONDON SAME-DAY DISPATCH</span>
              <span className="text-white/40">/</span>
              <span className="text-[#A3B575] font-bold">FRESH BLOOM</span>
            </div>

            {/* Headline */}
            <h1 
              id="hero-headline"
              className="font-display text-4xl sm:text-6xl md:text-7xl xl:text-8xl font-light tracking-tight text-white leading-[1.04]"
            >
              The Next Era of <br />
              <span className="italic font-normal text-gradient-sage">Fresh Bloom.</span>
            </h1>

            {/* Typewriter Subtext */}
            <p 
              id="hero-subtext"
              className="text-base sm:text-xl text-white/90 leading-relaxed max-w-xl font-normal min-h-[60px]"
            >
              <TypewriterText 
                text="Hand-tied bouquets and subscription flowers designed with botanical precision. Delivered same-day across London via zero-emission couriers."
                speed={25}
              />
            </p>

            {/* Action Buttons */}
            <div id="hero-actions" className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto">
              <button
                id="hero-primary-cta"
                onClick={onShopClick}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#A3B575] text-black font-modern font-bold text-sm tracking-wide flex items-center justify-center gap-2.5 shadow-xl hover:bg-[#C2D693] hover:scale-105 transition-all cursor-pointer group"
              >
                <span>Shop Bouquets</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                id="hero-secondary-cta"
                onClick={onSubscriptionClick}
                className="w-full sm:w-auto px-8 py-4 rounded-full glass-card text-white font-modern font-semibold text-sm tracking-wide flex items-center justify-center gap-2 hover:border-[#A3B575] hover:scale-105 transition-all cursor-pointer shadow-md"
              >
                <span>Subscriptions</span>
                <Sparkles className="w-4 h-4 text-[#A3B575]" />
              </button>
            </div>

            {/* Trust Badges */}
            <div 
              id="hero-trust-row"
              className="pt-6 border-t border-white/10 w-full flex flex-wrap items-center gap-y-3 gap-x-6 sm:gap-x-8 text-xs sm:text-sm text-white/80 font-modern"
            >
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="font-bold text-white">4.9 rating</span>
                  <span className="text-white/60">· 10,000+ bouquets sent</span>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-[#A3B575]" />
                <span className="font-medium text-white">Same-Day Dispatch</span>
              </div>

              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#A3B575]" />
                <span className="font-medium text-white">7-Day Fresh Guarantee</span>
              </div>
            </div>

          </div>

          {/* Right Showcase: 3 Stacked, Tilted & Layered Cards rotating every 2 seconds ("tedhe medhe") */}
          <div className="lg:col-span-5 relative flex justify-center items-center h-[520px] scroll-reveal">
            
            {/* Ambient Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#A3B575]/30 to-transparent rounded-3xl -rotate-3 scale-95 opacity-60 blur-xl" />

            {/* Stacked Cards Container */}
            <div className="relative w-full max-w-md h-full flex items-center justify-center">
              {STACKED_CARDS.map((card, index) => {
                // Determine order position relative to activeOffset
                const pos = (index - activeOffset + STACKED_CARDS.length) % STACKED_CARDS.length;

                // Tilted / Angled Card Stacking Styles
                let styleClasses = '';
                if (pos === 0) {
                  // TOP CARD: Centered, prominent, full opacity, zero tilt or slight gentle tilt
                  styleClasses = 'z-30 scale-100 rotate-0 opacity-100 shadow-2xl translate-x-0 translate-y-0';
                } else if (pos === 1) {
                  // MIDDLE CARD: Tilted right (+6deg), slightly smaller, shifted right
                  styleClasses = 'z-20 scale-95 rotate-[7deg] opacity-75 shadow-xl translate-x-6 -translate-y-4';
                } else {
                  // BOTTOM CARD: Tilted left (-7deg), smaller, shifted left
                  styleClasses = 'z-10 scale-90 -rotate-[8deg] opacity-50 shadow-lg -translate-x-6 -translate-y-8';
                }

                return (
                  <div
                    key={card.id}
                    onClick={() => setActiveOffset(index)}
                    className={`absolute inset-x-0 glass-card rounded-3xl p-5 border border-white/25 transition-all duration-700 cubic-bezier(0.16, 1, 0.3, 1) cursor-pointer ${styleClasses}`}
                  >
                    {/* Image Area */}
                    <div className="relative overflow-hidden rounded-2xl aspect-[4/5] bg-black/40">
                      <img
                        src={card.image}
                        alt={card.title}
                        className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-110"
                        loading="eager"
                      />

                      <div className="absolute top-3 left-3 bg-[#A3B575] text-black px-3 py-1 rounded-full text-[10px] font-modern font-bold uppercase tracking-wider shadow-md flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-black animate-pulse" />
                        {card.badge}
                      </div>

                      <div className="absolute bottom-3 right-3 glass-card px-3.5 py-1.5 rounded-full text-xs font-modern font-bold text-white shadow-md">
                        From {card.price} · Same Day
                      </div>
                    </div>

                    {/* Meta Details */}
                    <div className="mt-4 flex items-center justify-between">
                      <div>
                        <h3 className="font-display text-xl text-white">{card.title}</h3>
                        <p className="text-xs text-white/70 italic font-serif line-clamp-1">{card.subtitle}</p>
                      </div>
                      <div className="flex flex-col items-end">
                        <span className="text-base font-bold font-modern text-white">{card.price}</span>
                        <span className="text-[10px] text-[#A3B575] font-bold uppercase font-modern tracking-wider">{card.stock}</span>
                      </div>
                    </div>

                    {/* Bottom Pill Indicator */}
                    {pos === 0 && (
                      <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-white/70 font-modern">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-[#A3B575] animate-ping" />
                          <span className="font-semibold text-white">{card.tagTitle}</span>
                        </div>
                        <span className="text-white/50">{card.tagSub}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Static Atelier Center Tag */}
            <div className="hidden sm:flex absolute -top-4 -right-4 glass-card shadow-xl rounded-2xl p-4 items-center gap-3 z-40">
              <div className="w-9 h-9 rounded-full bg-[#A3B575]/20 text-[#A3B575] flex items-center justify-center">
                <Compass className="w-4 h-4" />
              </div>
              <div className="text-left font-modern">
                <p className="text-xs font-bold text-white">Covent Garden</p>
                <p className="text-[10px] text-white/60">Atelier Dispatch Center</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
