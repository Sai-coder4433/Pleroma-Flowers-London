import React, { useState, useMemo } from 'react';
import { Product, CategoryType } from '../types';
import { ProductCard } from './ProductCard';
import { Filter } from 'lucide-react';

interface ShopGridProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
  searchQuery: string;
}

const CATEGORIES: CategoryType[] = ['All', 'Roses', 'Seasonal', 'Subscriptions', 'Gifts'];

export const ShopGrid: React.FC<ShopGridProps> = ({
  products,
  onAddToCart,
  onQuickView,
  searchQuery
}) => {
  const [activeCategory, setActiveCategory] = useState<CategoryType>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        const matchesCategory =
          activeCategory === 'All' ? true : product.category === activeCategory;
        const matchesSearch =
          searchQuery.trim() === ''
            ? true
            : product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              product.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
              product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
              product.scentProfile.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
      });
  }, [products, activeCategory, searchQuery, sortBy]);

  return (
    <section 
      id="shop" 
      className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10 scroll-reveal">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-modern font-semibold uppercase tracking-widest text-[#A3B575]">
            <span className="h-[1px] w-6 bg-[#A3B575]" />
            <span>This Week's Drop</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-light text-white tracking-tight">
            Curated <span className="italic font-normal text-gradient-sage">Botanical Drops</span>
          </h2>
          <p className="text-sm sm:text-base text-white/80 max-w-xl font-normal">
            Hand-tied in our London atelier each morning with futuristic precision. Delivered same-day across London.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label htmlFor="sort-dropdown" className="text-xs font-modern text-white/60 font-semibold">
            Sort by:
          </label>
          <select
            id="sort-dropdown"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-4 py-2.5 rounded-full glass-card text-white text-xs font-modern font-semibold focus:outline-none focus:border-[#A3B575] cursor-pointer"
          >
            <option value="featured">Featured / Best Sellers</option>
            <option value="rating">Highest Rated</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="py-6 flex items-center justify-between gap-4 overflow-x-auto scroll-reveal">
        <div className="flex items-center gap-2 sm:gap-3">
          {CATEGORIES.map((category) => {
            const count =
              category === 'All'
                ? products.length
                : products.filter((p) => p.category === category).length;

            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                id={`filter-tab-${category.toLowerCase()}`}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-modern font-semibold transition-all duration-300 cursor-pointer flex items-center gap-2 whitespace-nowrap ${
                  isActive
                    ? 'bg-[#A3B575] text-black shadow-lg scale-105 font-bold'
                    : 'glass-card text-white/80 hover:text-white hover:border-[#A3B575]'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full ${
                    isActive ? 'bg-black text-white' : 'bg-white/10 text-white/60'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {searchQuery && (
          <div className="text-xs text-white/70 whitespace-nowrap font-modern">
            Showing results for: <span className="text-[#A3B575] font-bold">"{searchQuery}"</span>
          </div>
        )}
      </div>

      {filteredProducts.length > 0 ? (
        <div 
          id="products-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 pt-4"
        >
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 glass-panel rounded-3xl">
          <Filter className="w-10 h-10 text-white/40 mx-auto mb-3" />
          <h3 className="font-display text-2xl text-white">No bouquets match your filter</h3>
          <p className="text-sm text-white/70 mt-1">Try selecting another category or clearing your search term.</p>
          <button
            onClick={() => setActiveCategory('All')}
            className="mt-5 px-6 py-3 rounded-full bg-[#A3B575] text-black text-xs font-modern font-bold hover:scale-105 transition-all"
          >
            Reset Filters
          </button>
        </div>
      )}
    </section>
  );
};
