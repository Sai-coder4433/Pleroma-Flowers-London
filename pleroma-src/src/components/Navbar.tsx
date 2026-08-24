import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, Sun, Moon, Flower2, Menu, X, Clock, Sparkles } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenSearch,
  isDark,
  onToggleTheme
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Shop', href: '#shop' },
    { name: 'Occasions', href: '#occasions' },
    { name: 'Subscriptions', href: '#subscriptions' },
    { name: 'London Atelier', href: '#atelier' },
    { name: 'Same-Day', href: '#delivery' }
  ];

  const scrollTo = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Top Dispatch Banner */}
      <div 
        id="top-banner"
        className="w-full bg-black/60 backdrop-blur-md text-white/90 text-xs py-2 px-4 border-b border-white/10 z-50 relative"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 font-modern">
            <span className="inline-block w-2 h-2 rounded-full bg-[#A3B575] animate-ping" />
            <span className="tracking-wider uppercase font-semibold text-[#DDE5C9]">LONDON ATELIER DISPATCH</span>
            <span className="hidden sm:inline text-white/40">|</span>
            <span className="hidden sm:inline text-white/80">Order within <span className="text-[#A3B575] font-semibold">2 hrs 40 mins</span> for guaranteed same-day London hand-delivery</span>
          </div>
          <div className="flex items-center gap-4 text-xs font-modern text-white/70">
            <span className="hidden md:inline">Complimentary letterpress card on all drops</span>
            <span className="text-[#A3B575] font-bold">Code: BLOOM10 for 10% off</span>
          </div>
        </div>
      </div>

      {/* Floating Curved Tablet Navigation Island */}
      <div className="sticky top-4 z-50 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pointer-events-none">
        <header
          id="main-navbar"
          className={`pointer-events-auto w-full transition-all duration-500 rounded-full tablet-header-floating px-5 py-3 flex items-center justify-between ${
            isScrolled ? 'scale-[0.99] shadow-2xl' : 'scale-100'
          }`}
        >
          {/* Logo Left */}
          <a
            href="#"
            id="brand-logo"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group flex items-center gap-2.5 focus:outline-none"
          >
            <div className="w-10 h-10 rounded-full bg-[#A3B575] text-black flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
              <Flower2 className="w-5 h-5 transition-transform group-hover:rotate-45 duration-500" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xl sm:text-2xl font-light tracking-tight text-white leading-none">
                Pleroma <span className="italic font-normal text-[#A3B575]">Flowers</span>
              </span>
              <span className="text-[9px] tracking-[0.25em] uppercase font-modern font-semibold text-white/60 mt-0.5">
                London · Floral Atelier
              </span>
            </div>
          </a>

          {/* Desktop Nav Links Center */}
          <nav id="desktop-navigation" className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <button
                key={link.name}
                id={`nav-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => scrollTo(link.href)}
                className="relative text-xs sm:text-sm font-modern font-semibold uppercase tracking-wider text-white/80 hover:text-[#A3B575] transition-colors py-1 cursor-pointer group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#A3B575] transition-all duration-300 group-hover:w-full rounded-full" />
              </button>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div id="navbar-actions" className="flex items-center gap-2.5">
            {/* Search */}
            <button
              id="search-trigger-button"
              onClick={onOpenSearch}
              aria-label="Search bouquets"
              className="p-2.5 rounded-full glass-card text-white hover:text-[#A3B575] hover:border-[#A3B575] transition-all cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Dark/Light Mode Morph Switcher */}
            <button
              id="theme-toggle-button"
              onClick={onToggleTheme}
              aria-label="Switch theme"
              className="p-2.5 rounded-full glass-card text-white hover:text-[#A3B575] hover:border-[#A3B575] transition-all cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-[#A3B575]" />}
            </button>

            {/* Cart Trigger Badge */}
            <button
              id="cart-trigger-button"
              onClick={onOpenCart}
              aria-label="View shopping bag"
              className="relative p-2.5 px-4 rounded-full bg-[#A3B575] text-black font-modern font-bold text-xs hover:bg-[#C2D693] hover:scale-105 transition-all cursor-pointer flex items-center gap-2 shadow-lg"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Bag</span>
              {cartCount > 0 && (
                <span
                  id="cart-badge-count"
                  className="w-5 h-5 rounded-full bg-black text-white text-[11px] font-bold flex items-center justify-center"
                >
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-full glass-card text-white"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </header>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div id="mobile-nav-menu" className="lg:hidden mt-3 p-5 rounded-3xl glass-panel text-white shadow-2xl animate-in slide-in-from-top-2 pointer-events-auto">
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollTo(link.href)}
                  className="text-left px-4 py-2.5 rounded-xl text-sm font-modern font-semibold text-white/90 hover:bg-white/10 hover:text-[#A3B575] transition-colors"
                >
                  {link.name}
                </button>
              ))}
              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-white/60 font-modern px-2">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#A3B575]" />
                  Same-day dispatch active
                </span>
                <span>London Zones 1–4</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
