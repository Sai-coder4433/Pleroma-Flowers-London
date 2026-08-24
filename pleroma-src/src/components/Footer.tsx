import React, { useState } from 'react';
import { ArrowRight, Flower2, Instagram, Check, ShieldCheck, Mail, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && email.includes('@')) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer id="main-footer" className="glass-panel border-t border-white/10 pt-16 pb-12 transition-colors relative z-10 scroll-reveal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#A3B575] text-black flex items-center justify-center font-bold">
                <Flower2 className="w-5 h-5" />
              </div>
              <span className="font-display text-2xl font-light text-white tracking-tight">
                Pleroma <span className="italic font-normal text-[#A3B575]">Flowers</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-white/70 leading-relaxed max-w-sm font-normal">
              The next era of British floristry. Architectural, long-lasting hand-tied bouquets harvested with precision care and delivered across London via zero-emission couriers.
            </p>

            <div className="flex items-center gap-3 pt-2 text-white/80">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Follow Pleroma Flowers on Instagram"
                className="w-9 h-9 rounded-full glass-card hover:bg-[#A3B575] hover:text-black flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Follow Pleroma Flowers on Pinterest"
                className="w-9 h-9 rounded-full glass-card hover:bg-[#A3B575] hover:text-black flex items-center justify-center transition-colors"
              >
                <Sparkles className="w-4 h-4" />
              </a>

              <a
                href="mailto:concierge@pleromaflowers.co.uk"
                aria-label="Email Pleroma Flowers Concierge"
                className="w-9 h-9 rounded-full glass-card hover:bg-[#A3B575] hover:text-black flex items-center justify-center transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3 font-modern">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#A3B575]">
              Shop Drops
            </h4>
            <ul className="space-y-2 text-xs text-white/70">
              <li><a href="#shop" className="hover:text-[#A3B575] transition-colors">Seasonal Bouquets</a></li>
              <li><a href="#shop" className="hover:text-[#A3B575] transition-colors">English Garden Roses</a></li>
              <li><a href="#subscriptions" className="hover:text-[#A3B575] transition-colors">Aura Subscriptions</a></li>
              <li><a href="#shop" className="hover:text-[#A3B575] transition-colors">Preserved Ikebana</a></li>
              <li><a href="#occasions" className="hover:text-[#A3B575] transition-colors">Luxury Gift Boxes</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3 font-modern">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#A3B575]">
              Atelier & Info
            </h4>
            <ul className="space-y-2 text-xs text-white/70">
              <li><a href="#delivery" className="hover:text-[#A3B575] transition-colors">Same-Day Postcode Checker</a></li>
              <li><a href="#atelier" className="hover:text-[#A3B575] transition-colors">Covent Garden Atelier</a></li>
              <li><a href="#atelier" className="hover:text-[#A3B575] transition-colors">Zero-Waste Standard</a></li>
              <li><a href="#atelier" className="hover:text-[#A3B575] transition-colors">London Reviews</a></li>
              <li><a href="mailto:concierge@pleromaflowers.co.uk" className="hover:text-[#A3B575] transition-colors">Concierge Support</a></li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-4 font-modern">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#A3B575]">
              Join The Atelier Edit
            </h4>
            <p className="text-xs text-white/70 leading-relaxed">
              Subscribe to receive weekly private drop notifications and 10% off your initial order.
            </p>

            <form onSubmit={handleNewsletter} className="relative flex flex-col space-y-2">
              <div className="relative flex items-center">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  required
                  className="w-full pl-4 pr-12 py-3 rounded-full glass-card text-white text-xs placeholder-white/40 focus:outline-none focus:border-[#A3B575]"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="absolute right-1.5 p-2 rounded-full bg-[#A3B575] text-black hover:bg-[#C2D693] transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {subscribed && (
                <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-modern animate-in fade-in">
                  <Check className="w-3.5 h-3.5" />
                  <span>Welcome to Pleroma. Your 10% code is BLOOM10</span>
                </div>
              )}
            </form>

            <div className="flex items-center gap-2 text-[11px] text-white/50">
              <ShieldCheck className="w-3.5 h-3.5 text-[#A3B575]" />
              <span>No spam, strictly botanical beauty.</span>
            </div>
          </div>

        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50 font-modern">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} Pleroma Flowers Ltd. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Covent Garden Dispatch Live
            </span>
            <span>London WC2E 8HD</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
