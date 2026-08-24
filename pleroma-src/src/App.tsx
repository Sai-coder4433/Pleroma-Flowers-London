import React, { useState, useEffect } from 'react';
import { Product, CartItem, BouquetSize, CategoryType } from './types';
import { PRODUCTS } from './data/products';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { DeliveryChecker } from './components/DeliveryChecker';
import { ShopGrid } from './components/ShopGrid';
import { SubscriptionSection } from './components/SubscriptionSection';
import { OccasionsSection } from './components/OccasionsSection';
import { LondonAtelier } from './components/LondonAtelier';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { QuickViewModal } from './components/QuickViewModal';
import { SearchModal } from './components/SearchModal';
import { Toast } from './components/Toast';
import { ScrollCanvas } from './components/ScrollCanvas';
import { ScrollObserver } from './components/ScrollObserver';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('pleroma-theme');
      if (saved === 'dark' || saved === 'light') return saved;
    }
    return 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('pleroma-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('pleroma-cart');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {
          return [];
        }
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('pleroma-cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  const handleAddToCart = (product: Product, size: BouquetSize = 'Standard', quantity = 1) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.size === size
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prev, { product, size, quantity }];
      }
    });

    showToast(`Added "${product.name}" (${size}) to your floral bag`);
  };

  const handleUpdateQuantity = (index: number, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(index);
      return;
    }
    setCartItems((prev) => {
      const updated = [...prev];
      updated[index].quantity = newQty;
      return updated;
    });
  };

  const handleUpdateSize = (index: number, newSize: BouquetSize) => {
    setCartItems((prev) => {
      const updated = [...prev];
      updated[index].size = newSize;
      return updated;
    });
  };

  const handleRemoveItem = (index: number) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleShopScroll = () => {
    const el = document.getElementById('shop');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubscriptionScroll = () => {
    const el = document.getElementById('subscriptions');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectOccasion = (category: CategoryType, query?: string) => {
    if (query) setSearchQuery(query);
    const el = document.getElementById('shop');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subscriptionProduct = PRODUCTS.find((p) => p.category === 'Subscriptions') || PRODUCTS[3];

  return (
    <div className="relative min-h-screen flex flex-col bg-black text-white selection:bg-[#A3B575]/30 overflow-x-hidden">
      
      {/* Scroll observer triggers animations as sections enter viewport */}
      <ScrollObserver />

      {/* 240-Frame Scroll Animation Canvas */}
      <ScrollCanvas />

      {/* Floating Tablet Island Navbar */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        isDark={theme === 'dark'}
        onToggleTheme={toggleTheme}
        activeSection="shop"
      />

      <main className="flex-1 relative z-10">
        <Hero
          onShopClick={handleShopScroll}
          onSubscriptionClick={handleSubscriptionScroll}
        />

        <DeliveryChecker />

        <ShopGrid
          products={PRODUCTS}
          onAddToCart={(p) => handleAddToCart(p, 'Standard', 1)}
          onQuickView={(p) => setQuickViewProduct(p)}
          searchQuery={searchQuery}
        />

        <SubscriptionSection
          subscriptionProduct={subscriptionProduct}
          onSubscribe={(p, plan) => {
            handleAddToCart(p, 'Standard', 1);
            setIsCartOpen(true);
          }}
        />

        <OccasionsSection onSelectOccasion={handleSelectOccasion} />

        <LondonAtelier />
      </main>

      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onUpdateSize={handleUpdateSize}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={PRODUCTS}
        onSelectProduct={(p) => setQuickViewProduct(p)}
        onApplySearch={(q) => {
          setSearchQuery(q);
          handleShopScroll();
        }}
      />

      <Toast
        message={toastMessage}
        onViewBag={() => {
          setToastMessage(null);
          setIsCartOpen(true);
        }}
      />

    </div>
  );
}
