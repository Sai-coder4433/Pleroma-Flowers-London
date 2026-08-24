import React, { useState } from 'react';
import { Sparkles, Scissors, RefreshCw, Gift, Shield, ArrowRight } from 'lucide-react';
import { Product } from '../types';

interface SubscriptionSectionProps {
  subscriptionProduct: Product;
  onSubscribe: (product: Product, plan: string) => void;
}

export const SubscriptionSection: React.FC<SubscriptionSectionProps> = ({
  subscriptionProduct,
  onSubscribe
}) => {
  const [frequency, setFrequency] = useState<'weekly' | 'fortnightly' | 'monthly'>('fortnightly');

  const plans = {
    weekly: { name: 'Weekly Harvest', price: 32, savings: 'Save 25%', deliveries: '4 boxes / month' },
    fortnightly: { name: 'Fortnightly Ritual', price: 36, savings: 'Save 20%', deliveries: '2 boxes / month', popular: true },
    monthly: { name: 'Monthly Statement', price: 40, savings: 'Save 15%', deliveries: '1 box / month' }
  };

  const currentPlan = plans[frequency];

  const handleStartSubscription = () => {
    onSubscribe(
      {
        ...subscriptionProduct,
        price: currentPlan.price,
        subtitle: `${currentPlan.name} · ${currentPlan.deliveries}`
      },
      currentPlan.name
    );
  };

  return (
    <section id="subscriptions" className="py-20 border-y border-white/10 relative overflow-hidden scroll-reveal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-3xl p-8 sm:p-12 lg:p-16 shadow-2xl relative">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#A3B575] text-black text-xs font-modern font-bold tracking-widest uppercase shadow-lg">
                <Sparkles className="w-3.5 h-3.5" />
                <span>The Pleroma Botanical Club</span>
              </div>

              <h2 className="font-display text-4xl sm:text-5xl font-light text-white leading-tight">
                Fresh Farm Stems, Delivered On Your <span className="italic font-normal text-gradient-sage">Schedule</span>
              </h2>

              <p className="text-base text-white/80 leading-relaxed font-normal">
                Transform your living or working space with our rotating botanical selections. Cut at sunrise, arranged in unblown bud form for maximum 10+ day vase longevity.
              </p>

              <div className="p-1.5 rounded-full glass-card grid grid-cols-3 gap-1">
                {(['weekly', 'fortnightly', 'monthly'] as const).map((freq) => (
                  <button
                    key={freq}
                    type="button"
                    onClick={() => setFrequency(freq)}
                    className={`py-2.5 px-2 rounded-full text-xs sm:text-sm font-modern font-bold transition-all cursor-pointer capitalize text-center ${
                      frequency === freq
                        ? 'bg-[#A3B575] text-black shadow-lg scale-105'
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    {freq}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                <div className="flex items-center gap-3 text-xs text-white font-modern">
                  <div className="w-6 h-6 rounded-full bg-[#A3B575]/20 text-[#A3B575] flex items-center justify-center shrink-0">
                    <Scissors className="w-3.5 h-3.5" />
                  </div>
                  <span>Free Japanese floral shears in 1st box</span>
                </div>

                <div className="flex items-center gap-3 text-xs text-white font-modern">
                  <div className="w-6 h-6 rounded-full bg-[#A3B575]/20 text-[#A3B575] flex items-center justify-center shrink-0">
                    <RefreshCw className="w-3.5 h-3.5" />
                  </div>
                  <span>Pause, skip or cancel in 1 click</span>
                </div>

                <div className="flex items-center gap-3 text-xs text-white font-modern">
                  <div className="w-6 h-6 rounded-full bg-[#A3B575]/20 text-[#A3B575] flex items-center justify-center shrink-0">
                    <Gift className="w-3.5 h-3.5" />
                  </div>
                  <span>100% letterbox or door safe wrap</span>
                </div>

                <div className="flex items-center gap-3 text-xs text-white font-modern">
                  <div className="w-6 h-6 rounded-full bg-[#A3B575]/20 text-[#A3B575] flex items-center justify-center shrink-0">
                    <Shield className="w-3.5 h-3.5" />
                  </div>
                  <span>Guaranteed 7-day bloom life</span>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-6">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-4xl font-bold text-white">
                      £{currentPlan.price}
                    </span>
                    <span className="text-xs text-white/60 font-modern">/ delivery</span>
                    <span className="px-3 py-1 rounded-full bg-[#A3B575] text-black text-xs font-bold font-modern">
                      {currentPlan.savings}
                    </span>
                  </div>
                  <p className="text-[11px] text-white/50 mt-1 font-modern">Free London courier included · No lock-in contract</p>
                </div>

                <button
                  type="button"
                  id="start-subscription-button"
                  onClick={handleStartSubscription}
                  className="px-8 py-4 rounded-full bg-[#A3B575] hover:bg-[#C2D693] text-black text-sm font-modern font-bold flex items-center gap-2 shadow-xl hover:scale-105 transition-all cursor-pointer"
                >
                  <span>Start Subscription</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-black/40 border border-white/20 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=1100&q=85"
                  alt="Pleroma Botanical Subscription Box Arrangement"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white font-modern">
                  <span className="px-3 py-1 rounded-md glass-card text-[10px] uppercase tracking-wider font-bold text-[#A3B575]">
                    Upcoming Harvest
                  </span>
                  <h3 className="font-display text-2xl mt-2 text-white font-normal">
                    The September Equinox Edit
                  </h3>
                  <p className="text-xs text-white/70 mt-1">
                    Butter ranunculus, olive foliage & velvet garden dahlias
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
