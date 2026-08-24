import React, { useState } from 'react';
import { Product, BouquetSize } from '../types';
import { X, Star, Check, Plus, Wind, Sparkles, Droplets, Info } from 'lucide-react';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: BouquetSize) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  onClose,
  onAddToCart
}) => {
  if (!product) return null;

  const [selectedSize, setSelectedSize] = useState<BouquetSize>('Standard');
  const [isAdded, setIsAdded] = useState(false);

  const currentPrice =
    selectedSize === 'Deluxe'
      ? product.deluxePrice
      : selectedSize === 'Grand Luxe'
      ? product.grandPrice
      : product.price;

  const handleAdd = () => {
    onAddToCart(product, selectedSize);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
      />

      {/* Modal Card */}
      <div className="relative glass-panel rounded-3xl border border-[var(--border)] max-w-3xl w-full overflow-hidden shadow-2xl z-10 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full glass-card text-[var(--text)] hover:bg-[var(--charcoal)] hover:text-white transition-colors z-20 cursor-pointer shadow-sm"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Product Image Showcase */}
          <div className="relative aspect-square md:aspect-auto bg-[var(--charcoal)]/5">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover object-center"
            />
            {product.badge && (
              <span className="absolute top-4 left-4 px-3 py-1 rounded-md bg-[var(--accent)] text-white text-[10px] font-semibold font-modern uppercase tracking-wider shadow-sm">
                {product.badge}
              </span>
            )}
          </div>

          {/* Details Column */}
          <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
            
            <div className="space-y-4">
              {/* Rating & Category */}
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-amber-500">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="font-bold text-[var(--text)] font-modern">{product.rating.toFixed(2)}</span>
                  <span className="text-[var(--text-muted)]">({product.reviewsCount} reviews)</span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full glass-card text-[var(--text-secondary)] font-modern text-[11px] uppercase font-semibold">
                  {product.category}
                </span>
              </div>

              {/* Title & Subtitle */}
              <div>
                <h2 className="font-display text-2xl sm:text-3xl text-[var(--text)] font-light">
                  {product.name}
                </h2>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] italic font-serif mt-1">
                  {product.subtitle}
                </p>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-2">
                <span className="font-display text-3xl font-bold text-[var(--text)]">
                  £{currentPrice}
                </span>
                <span className="text-xs text-[var(--text-muted)] font-modern">
                  {selectedSize} Stem Density
                </span>
              </div>

              {/* Size Selector */}
              <div className="space-y-2">
                <label className="text-xs font-modern font-semibold text-[var(--text)] uppercase tracking-wider">
                  Select Stem Density:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Standard', 'Deluxe', 'Grand Luxe'] as BouquetSize[]).map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`py-2 px-2 rounded-2xl text-xs font-modern font-medium transition-all text-center cursor-pointer ${
                        selectedSize === size
                          ? 'bg-[var(--charcoal)] text-white shadow-sm font-semibold'
                          : 'glass-card text-[var(--text-secondary)] hover:text-[var(--text)]'
                      }`}
                    >
                      <div className="font-bold">{size}</div>
                      <div className="text-[10px] opacity-80 mt-0.5">
                        {size === 'Standard'
                          ? `£${product.price}`
                          : size === 'Deluxe'
                          ? `£${product.deluxePrice}`
                          : `£${product.grandPrice}`}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Scent & Care summary */}
              <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)] text-xs">
                <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                  <Wind className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
                  <span className="font-medium">Scent:</span>
                  <span className="italic">{product.scentProfile}</span>
                </div>
                <div className="flex items-start gap-2 text-[var(--text-secondary)]">
                  <Droplets className="w-3.5 h-3.5 text-[var(--accent)] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-medium">Care:</span> {product.careGuide}
                  </div>
                </div>
              </div>

              {/* Stems list */}
              <div className="glass-card p-3 rounded-2xl space-y-1 text-xs">
                <p className="font-semibold text-[var(--text)] font-modern">Botanical Recipe:</p>
                <div className="flex flex-wrap gap-1.5">
                  {product.stemsSummary.map((stem, i) => (
                    <span key={i} className="text-[11px] glass-card px-2 py-0.5 rounded-md text-[var(--text-secondary)]">
                      {stem}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* Action */}
            <button
              onClick={handleAdd}
              className={`w-full py-4 rounded-full font-modern font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-md ${
                isAdded
                  ? 'bg-emerald-600 text-white scale-[1.02]'
                  : 'bg-[var(--charcoal)] hover:bg-[var(--accent)] text-white hover:shadow-lg'
              }`}
            >
              {isAdded ? (
                <>
                  <Check className="w-4 h-4 animate-bounce" />
                  <span>Added to Floral Bag!</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  <span>Add {selectedSize} to Bag (£{currentPrice})</span>
                </>
              )}
            </button>

          </div>

        </div>
      </div>
    </div>
  );
};
