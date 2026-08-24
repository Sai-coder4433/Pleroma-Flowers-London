import React, { useState } from 'react';
import { Product } from '../types';
import { Star, Check, Plus, Eye, Wind } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onQuickView
}) => {
  const [isAdded, setIsAdded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 1800);
  };

  return (
    <div
      id={`product-card-${product.id}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onQuickView(product)}
      className="group relative glass-card rounded-3xl p-4 transition-all duration-500 hover:-translate-y-2 hover:border-[#A3B575] flex flex-col cursor-pointer scroll-reveal"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-black/40 mb-4">
        <img
          src={isHovered && product.secondaryImage ? product.secondaryImage : product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-110"
          loading="lazy"
        />

        <div className="absolute top-3 right-3 flex flex-col gap-1.5 z-10">
          {product.badge && (
            <span className="px-2.5 py-1 rounded-md bg-[#A3B575] text-black text-[10px] font-modern uppercase tracking-widest font-bold shadow-md">
              {product.badge}
            </span>
          )}
        </div>

        <div className="absolute inset-0 bg-black/35 backdrop-blur-[3px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="px-4 py-2 rounded-full glass-panel text-white text-xs font-bold font-modern tracking-wide shadow-xl flex items-center gap-1.5 hover:bg-[#A3B575] hover:text-black transition-all transform scale-90 group-hover:scale-100 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick View</span>
          </button>
        </div>

        <div className="absolute bottom-3 left-3 glass-card px-2.5 py-0.5 rounded-full text-[10px] font-modern uppercase tracking-wider font-semibold text-white/80">
          {product.category}
        </div>
      </div>

      <div className="flex flex-col flex-1 justify-between gap-3 px-1">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-modern">
            <div className="flex items-center gap-1 text-amber-400">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span className="font-bold text-white">{product.rating.toFixed(2)}</span>
              <span className="text-white/50">({product.reviewsCount})</span>
            </div>
            <span className="text-[10px] uppercase font-bold text-[#A3B575] tracking-wider">
              London Same Day
            </span>
          </div>

          <div>
            <h3 className="font-display text-xl font-normal text-white group-hover:text-[#A3B575] transition-colors leading-tight">
              {product.name}
            </h3>
            <p className="text-xs text-white/70 italic font-serif line-clamp-1 mt-0.5">
              {product.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-1.5 text-[11px] text-white/70 glass-card px-2.5 py-1 rounded-lg">
            <Wind className="w-3 h-3 text-[#A3B575] shrink-0" />
            <span className="truncate">{product.scentProfile}</span>
          </div>
        </div>

        <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-wider text-white/50 font-modern">From</span>
            <span className="font-display text-2xl font-bold text-white leading-none">
              £{product.price}
            </span>
          </div>

          <button
            type="button"
            id={`add-to-cart-${product.id}`}
            onClick={handleAdd}
            aria-label={`Add ${product.name} to cart`}
            className={`relative p-3 rounded-full font-medium text-xs font-modern tracking-wide transition-all duration-300 flex items-center justify-center cursor-pointer shadow-md ${
              isAdded
                ? 'bg-emerald-500 text-black scale-105 shadow-emerald-500/30 px-3.5'
                : 'bg-[#A3B575] text-black hover:bg-[#C2D693] hover:scale-110'
            }`}
          >
            {isAdded ? (
              <span className="flex items-center gap-1 font-bold">
                <Check className="w-3.5 h-3.5 animate-bounce" />
                <span>Added</span>
              </span>
            ) : (
              <Plus className="w-4 h-4" />
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
