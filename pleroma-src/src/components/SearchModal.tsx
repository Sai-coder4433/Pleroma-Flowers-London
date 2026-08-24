import React, { useState } from 'react';
import { Product } from '../types';
import { Search, X, ArrowRight, Sparkles } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onApplySearch: (query: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  products,
  onSelectProduct,
  onApplySearch
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen) return null;

  const popularKeywords = ['Roses', 'Peonies', 'Subscriptions', 'Same-Day', 'Ranunculus', 'Gifts'];

  const results = searchTerm.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.subtitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.scentProfile.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];

  const handleKeywordClick = (keyword: string) => {
    setSearchTerm(keyword);
    onApplySearch(keyword);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onApplySearch(searchTerm);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-start justify-center p-4 sm:p-6 pt-16 sm:pt-24">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
      />

      {/* Search Container */}
      <div className="relative glass-panel rounded-3xl border border-[var(--border)] max-w-2xl w-full p-6 shadow-2xl z-10 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Search Input Bar */}
        <form onSubmit={handleSearchSubmit} className="relative flex items-center">
          <Search className="absolute left-4 w-5 h-5 text-[var(--accent)]" />
          <input
            type="text"
            autoFocus
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by flower type, occasion, scent or color..."
            className="w-full pl-12 pr-12 py-3.5 glass-card rounded-full text-[var(--text)] text-sm sm:text-base font-modern focus:outline-none focus:border-[var(--accent)] placeholder-[var(--text-muted)]"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm('')}
              className="absolute right-4 text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </form>

        {/* Popular searches */}
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[var(--text-muted)] font-medium">Popular:</span>
          {popularKeywords.map((kw) => (
            <button
              key={kw}
              type="button"
              onClick={() => handleKeywordClick(kw)}
              className="px-3.5 py-1 rounded-full glass-card text-[var(--text-secondary)] hover:text-[var(--text)] font-modern transition-colors cursor-pointer"
            >
              {kw}
            </button>
          ))}
        </div>

        {/* Live Matching Results */}
        {searchTerm && (
          <div className="mt-6 border-t border-[var(--border-subtle)] pt-4 max-h-80 overflow-y-auto space-y-2">
            <p className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-2 font-modern">
              Matching Stems ({results.length})
            </p>
            {results.length > 0 ? (
              results.map((product) => (
                <div
                  key={product.id}
                  onClick={() => {
                    onSelectProduct(product);
                    onClose();
                  }}
                  className="p-3 rounded-2xl glass-card flex items-center justify-between gap-4 cursor-pointer transition-all hover:bg-white/40"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-12 h-12 rounded-xl object-cover"
                    />
                    <div>
                      <h4 className="font-display text-sm font-semibold text-[var(--text)]">{product.name}</h4>
                      <p className="text-[11px] text-[var(--text-secondary)] italic font-serif line-clamp-1">{product.subtitle}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-display text-sm text-[var(--text)] font-bold">£{product.price}</span>
                    <ArrowRight className="w-4 h-4 text-[var(--accent)]" />
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center py-6 text-xs text-[var(--text-muted)]">
                No matching flowers found for "{searchTerm}". Try another query!
              </p>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
