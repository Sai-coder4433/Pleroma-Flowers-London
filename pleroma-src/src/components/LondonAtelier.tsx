import React from 'react';
import { Leaf, Award, MapPin, HeartHandshake, Star } from 'lucide-react';
import { REVIEWS } from '../data/products';

export const LondonAtelier: React.FC = () => {
  return (
    <section id="atelier" className="py-20 border-t border-white/10 scroll-reveal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] border border-white/20 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1000&q=80"
                alt="Pleroma Flowers London Atelier Floral Workshop"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            
            <div className="absolute -bottom-6 -right-4 sm:right-6 glass-panel p-4 rounded-2xl shadow-xl flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#A3B575]/20 text-[#A3B575] flex items-center justify-center font-bold">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="font-modern">
                <p className="text-xs font-bold text-white">Covent Garden Atelier</p>
                <p className="text-[11px] text-white/60">34 Floral Street, London WC2E</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#A3B575] text-black text-xs font-modern font-bold uppercase tracking-wider shadow-lg">
              <Award className="w-3.5 h-3.5" />
              <span>Our London Heritage</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl font-light text-white leading-tight">
              Where Classical Floristry Meets <span className="italic font-normal text-gradient-sage">Future Botany</span>
            </h2>

            <p className="text-base text-white/80 leading-relaxed font-normal">
              Founded on the belief that luxury flowers should be as kind to the earth as they are breathtaking to behold. 
              We partner directly with family-run English estates in Kent and Surrey, alongside closed-loop hydroponic growers.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 font-modern">
              <div className="p-5 rounded-2xl glass-card space-y-1 hover:border-[#A3B575]">
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <Leaf className="w-4 h-4 text-[#A3B575]" />
                  <span>100% Zero-Waste</span>
                </div>
                <p className="text-xs text-white/70">
                  Every wrapper is water-dissolvable or biodegradable cellulose.
                </p>
              </div>

              <div className="p-5 rounded-2xl glass-card space-y-1 hover:border-[#A3B575]">
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <HeartHandshake className="w-4 h-4 text-[#A3B575]" />
                  <span>Fair Grower Pricing</span>
                </div>
                <p className="text-xs text-white/70">
                  Direct farm trade yielding 35% higher grower margins.
                </p>
              </div>
            </div>

          </div>

        </div>

        <div className="pt-12 border-t border-white/10">
          <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-modern font-semibold uppercase tracking-widest text-[#A3B575]">
              London Verified Reviews
            </span>
            <h3 className="font-display text-3xl sm:text-4xl text-white font-light">
              Loved by <span className="italic font-normal text-gradient-sage">10,000+ Londoners</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map((review) => (
              <div
                key={review.id}
                className="glass-panel p-7 rounded-3xl space-y-4 flex flex-col justify-between hover:border-[#A3B575] transition-all hover:-translate-y-1"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex text-amber-400">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-xs text-white/50 font-modern">{review.date}</span>
                  </div>
                  <p className="text-sm text-white/90 italic font-serif leading-relaxed">
                    "{review.comment}"
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-modern">
                  <div>
                    <p className="font-bold text-white">{review.author}</p>
                    <p className="text-[11px] text-white/60">{review.location}</p>
                  </div>
                  <span className="text-[11px] text-[#A3B575] font-bold bg-[#A3B575]/20 px-3 py-1 rounded-full">
                    {review.productName}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
