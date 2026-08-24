import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Sparkles, Gift, Check, ShieldCheck, CreditCard } from 'lucide-react';
import { CartItem, BouquetSize } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (index: number, newQty: number) => void;
  onUpdateSize: (index: number, newSize: BouquetSize) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onUpdateSize,
  onRemoveItem,
  onClearCart
}) => {
  const [promoCode, setPromoCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [discountError, setDiscountError] = useState('');
  const [giftNote, setGiftNote] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  if (!isOpen) return null;

  const getItemPrice = (item: CartItem) => {
    if (item.size === 'Deluxe') return item.product.deluxePrice;
    if (item.size === 'Grand Luxe') return item.product.grandPrice;
    return item.product.price;
  };

  const rawSubtotal = items.reduce((sum, item) => sum + getItemPrice(item) * item.quantity, 0);
  const discountAmount = discountApplied ? rawSubtotal * 0.1 : 0;
  const deliveryFee = rawSubtotal > 60 || rawSubtotal === 0 ? 0 : 4.95;
  const finalTotal = Math.max(0, rawSubtotal - discountAmount + deliveryFee);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'BLOOM10') {
      setDiscountApplied(true);
      setDiscountError('');
    } else {
      setDiscountError('Invalid code. Try "BLOOM10" for 10% off');
    }
  };

  const handleCompleteOrder = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setOrderComplete(true);
      onClearCart();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Dark overlay backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md glass-panel shadow-2xl border-l border-[var(--border)] flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-[var(--border-subtle)] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-[var(--accent)]" />
              <h2 className="font-display text-xl font-light text-[var(--text)]">Your <span className="italic font-normal">Floral Bag</span></h2>
              <span className="text-xs font-modern font-semibold px-2.5 py-0.5 rounded-full bg-[var(--charcoal)] text-white">
                {items.reduce((s, i) => s + i.quantity, 0)} items
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full glass-card text-[var(--text-muted)] hover:text-[var(--text)] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Order Completed Confirmation View */}
          {orderComplete ? (
            <div className="flex-1 p-8 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center animate-bounce">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="font-display text-2xl text-[var(--text)]">Order Confirmed!</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Thank you for choosing Pleroma Flowers London. Your stems are being hand-tied by our Covent Garden florists.
              </p>
              <div className="p-4 rounded-2xl glass-card w-full text-left text-xs space-y-1.5 font-modern">
                <div className="flex justify-between">
                  <span className="text-[var(--text-muted)]">Order Reference:</span>
                  <span className="font-bold text-[var(--text)]">#PLR-{(Math.random() * 90000 + 10000).toFixed(0)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--text-muted)]">Courier Dispatch:</span>
                  <span className="text-[var(--accent)] font-semibold">Today by 4:30 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--text-muted)]">Recipient:</span>
                  <span className="text-[var(--text)]">{recipientName || 'Valued Recipient'}</span>
                </div>
              </div>
              <button
                onClick={() => {
                  setOrderComplete(false);
                  onClose();
                }}
                className="w-full py-3.5 rounded-full bg-[var(--charcoal)] text-white font-medium text-sm font-modern cursor-pointer mt-4"
              >
                Continue Exploring
              </button>
            </div>
          ) : (
            <>
              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
                {items.length === 0 ? (
                  <div className="py-16 text-center space-y-3">
                    <ShoppingBag className="w-12 h-12 text-[var(--text-muted)] mx-auto opacity-40" />
                    <p className="font-display text-xl text-[var(--text)]">Your bag is empty</p>
                    <p className="text-xs text-[var(--text-secondary)]">Discover our fresh weekly drops to add some bloom.</p>
                    <button
                      onClick={onClose}
                      className="mt-4 px-6 py-2.5 rounded-full bg-[var(--charcoal)] text-white text-xs font-modern font-semibold"
                    >
                      Shop Bouquets
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="space-y-4">
                      {items.map((item, idx) => {
                        const unitPrice = getItemPrice(item);
                        return (
                          <div
                            key={`${item.product.id}-${item.size}-${idx}`}
                            className="p-3.5 rounded-2xl glass-card flex gap-4"
                          >
                            <img
                              src={item.product.image}
                              alt={item.product.name}
                              className="w-20 h-24 object-cover rounded-xl shrink-0"
                            />
                            <div className="flex-1 flex flex-col justify-between">
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <h4 className="font-display text-sm font-medium text-[var(--text)]">
                                    {item.product.name}
                                  </h4>
                                  <span className="text-[11px] text-[var(--text-muted)] font-modern">
                                    £{unitPrice} each
                                  </span>
                                </div>
                                <button
                                  onClick={() => onRemoveItem(idx)}
                                  className="text-[var(--text-muted)] hover:text-rose-500 transition-colors p-1"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>

                              {/* Size Selector */}
                              <div className="flex items-center gap-1.5 my-1.5">
                                {(['Standard', 'Deluxe', 'Grand Luxe'] as BouquetSize[]).map((sz) => (
                                  <button
                                    key={sz}
                                    type="button"
                                    onClick={() => onUpdateSize(idx, sz)}
                                    className={`px-2 py-0.5 rounded-full text-[10px] font-modern ${
                                      item.size === sz
                                        ? 'bg-[var(--charcoal)] text-white font-bold'
                                        : 'glass-card text-[var(--text-secondary)]'
                                    }`}
                                  >
                                    {sz === 'Standard' ? 'Std' : sz === 'Deluxe' ? 'Dlx (+£16)' : 'Grand (+£40)'}
                                  </button>
                                ))}
                              </div>

                              {/* Quantity & Item Total */}
                              <div className="flex items-center justify-between pt-1">
                                <div className="flex items-center gap-2 glass-card rounded-full px-1.5 py-0.5">
                                  <button
                                    onClick={() => onUpdateQuantity(idx, item.quantity - 1)}
                                    className="p-1 text-[var(--text-muted)] hover:text-[var(--text)]"
                                  >
                                    <Minus className="w-3 h-3" />
                                  </button>
                                  <span className="text-xs font-bold font-modern px-1">
                                    {item.quantity}
                                  </span>
                                  <button
                                    onClick={() => onUpdateQuantity(idx, item.quantity + 1)}
                                    className="p-1 text-[var(--text-muted)] hover:text-[var(--text)]"
                                  >
                                    <Plus className="w-3 h-3" />
                                  </button>
                                </div>
                                <span className="font-display text-base font-bold text-[var(--text)]">
                                  £{unitPrice * item.quantity}
                                </span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Free Complimentary Gift Card Builder */}
                    <div className="p-4 rounded-2xl glass-card space-y-3">
                      <div className="flex items-center justify-between text-xs font-semibold text-[var(--text)]">
                        <span className="flex items-center gap-1.5">
                          <Gift className="w-4 h-4 text-[var(--accent)]" />
                          Complimentary Letterpress Card
                        </span>
                        <span className="text-[10px] text-[var(--accent)] uppercase font-modern">Free</span>
                      </div>
                      <input
                        type="text"
                        placeholder="Recipient's Name (e.g. Olivia)"
                        value={recipientName}
                        onChange={(e) => setRecipientName(e.target.value)}
                        className="w-full px-3 py-2 text-xs rounded-full glass-card text-[var(--text)] focus:outline-none focus:border-[var(--accent)]"
                      />
                      <textarea
                        rows={2}
                        placeholder="Your handwritten note (max 180 chars)..."
                        value={giftNote}
                        onChange={(e) => setGiftNote(e.target.value)}
                        className="w-full px-3 py-2 text-xs rounded-2xl glass-card text-[var(--text)] focus:outline-none focus:border-[var(--accent)] resize-none"
                      />
                    </div>

                    {/* Promo Code Input */}
                    <form onSubmit={handleApplyPromo} className="space-y-1">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Promo code (try BLOOM10)"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                          className="flex-1 px-3.5 py-2 text-xs rounded-full glass-card text-[var(--text)] uppercase font-modern focus:outline-none focus:border-[var(--accent)]"
                        />
                        <button
                          type="submit"
                          className="px-4 py-2 rounded-full glass-card hover:bg-[var(--charcoal)] hover:text-white text-xs font-modern font-semibold text-[var(--text)] transition-colors cursor-pointer"
                        >
                          Apply
                        </button>
                      </div>
                      {discountApplied && (
                        <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-modern font-medium">
                          ✓ 10% promotional discount applied!
                        </p>
                      )}
                      {discountError && (
                        <p className="text-[11px] text-rose-500 font-modern">
                          {discountError}
                        </p>
                      )}
                    </form>
                  </>
                )}
              </div>

              {/* Footer Summary & Checkout Action */}
              {items.length > 0 && (
                <div className="p-5 sm:p-6 border-t border-[var(--border-subtle)] glass-panel space-y-3">
                  <div className="space-y-1.5 text-xs text-[var(--text-secondary)] font-modern">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>£{rawSubtotal.toFixed(2)}</span>
                    </div>
                    {discountApplied && (
                      <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                        <span>Promo Discount (10%)</span>
                        <span>-£{discountAmount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>London Same-Day Courier</span>
                      <span>{deliveryFee === 0 ? <strong className="text-[var(--accent)]">FREE (£60+ order)</strong> : `£${deliveryFee.toFixed(2)}`}</span>
                    </div>
                    <div className="flex justify-between text-base font-bold text-[var(--text)] pt-2 border-t border-[var(--border-subtle)] font-display">
                      <span>Total Due</span>
                      <span>£{finalTotal.toFixed(2)}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleCompleteOrder}
                    disabled={isCheckingOut}
                    className="w-full py-4 rounded-full bg-[var(--charcoal)] hover:bg-[var(--accent)] text-white text-sm font-modern font-semibold flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer"
                  >
                    {isCheckingOut ? (
                      <span className="animate-pulse">Securing London Courier Slot...</span>
                    ) : (
                      <>
                        <span>Pay £{finalTotal.toFixed(2)}</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-center gap-3 text-[10px] text-[var(--text-muted)] font-modern">
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-[var(--accent)]" />
                      256-bit Encrypted
                    </span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <CreditCard className="w-3 h-3 text-[var(--accent)]" />
                      Apple Pay / Google Pay / Card
                    </span>
                  </div>
                </div>
              )}
            </>
          )}

        </div>
      </div>
    </div>
  );
};
