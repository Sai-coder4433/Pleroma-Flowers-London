import React from 'react';
import { CheckCircle2, ShoppingBag } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onViewBag: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onViewBag }) => {
  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-5 duration-300">
      <div className="glass-panel text-[var(--text)] border border-[var(--border)] px-5 py-3.5 rounded-full shadow-2xl flex items-center gap-3">
        <CheckCircle2 className="w-5 h-5 text-[var(--accent)] shrink-0" />
        <span className="text-xs sm:text-sm font-medium font-modern">{message}</span>
        <button
          onClick={onViewBag}
          className="ml-2 px-3.5 py-1 rounded-full bg-[var(--charcoal)] text-white text-xs font-modern font-semibold hover:bg-[var(--accent)] transition-colors cursor-pointer flex items-center gap-1.5 shadow-sm"
        >
          <ShoppingBag className="w-3 h-3" />
          <span>View Bag</span>
        </button>
      </div>
    </div>
  );
};
