import React, { useState } from 'react';
import { MapPin, Search, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { LONDON_DISTRICTS } from '../data/products';

export const DeliveryChecker: React.FC = () => {
  const [postcode, setPostcode] = useState('');
  const [result, setResult] = useState<{
    searched: boolean;
    found: boolean;
    district?: typeof LONDON_DISTRICTS[0];
    query?: string;
  }>({ searched: false, found: false });

  const handleCheck = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const clean = postcode.trim().toUpperCase();
    if (!clean) return;

    const matched = LONDON_DISTRICTS.find(
      (d) => clean.startsWith(d.code) || d.area.toUpperCase().includes(clean)
    );

    if (matched) {
      setResult({ searched: true, found: true, district: matched, query: clean });
    } else {
      setResult({ searched: true, found: false, query: clean });
    }
  };

  const handleQuickSelect = (code: string) => {
    setPostcode(code);
    const matched = LONDON_DISTRICTS.find((d) => d.code === code);
    if (matched) {
      setResult({ searched: true, found: true, district: matched, query: code });
    }
  };

  return (
    <section id="delivery" className="py-12 border-b border-white/10 scroll-reveal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-3xl p-6 sm:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-modern font-semibold text-[#A3B575] tracking-widest uppercase">
                <span className="h-[1px] w-6 bg-[#A3B575]" />
                <span>London Express Dispatch</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl text-white font-light">
                Check Same-Day <span className="italic font-normal text-gradient-sage">Courier Slot</span>
              </h2>
              <p className="text-sm text-white/80 leading-relaxed font-normal">
                Enter your London postcode prefix (e.g. SW1, W1, EC1, N1) to verify live delivery capacity from our Covent Garden atelier.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <form onSubmit={handleCheck} className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
                  <input
                    type="text"
                    id="postcode-input"
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                    placeholder="Enter London postcode (e.g. SW1, EC1, E1)"
                    className="w-full pl-11 pr-4 py-3.5 rounded-full glass-card text-white placeholder-white/40 focus:outline-none focus:border-[#A3B575] text-sm font-modern uppercase transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  id="check-postcode-button"
                  className="px-8 py-3.5 rounded-full bg-[#A3B575] hover:bg-[#C2D693] text-black font-modern font-bold text-sm flex items-center justify-center gap-2 cursor-pointer transition-all shadow-lg hover:scale-105"
                >
                  <Search className="w-4 h-4" />
                  <span>Check Slots</span>
                </button>
              </form>

              <div className="flex flex-wrap items-center gap-2 text-xs font-modern">
                <span className="text-white/60 font-medium">Quick select:</span>
                {['SW1', 'W1', 'EC1', 'E1', 'N1', 'SE1', 'W11'].map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleQuickSelect(code)}
                    className="px-3.5 py-1 rounded-full glass-card text-white/80 hover:text-white hover:border-[#A3B575] font-modern text-xs transition-colors cursor-pointer"
                  >
                    {code}
                  </button>
                ))}
              </div>

              {result.searched && (
                <div className="pt-2 animate-in fade-in">
                  {result.found && result.district ? (
                    <div className="p-4 rounded-2xl glass-card border-[#A3B575] flex items-start gap-3 bg-[#A3B575]/10">
                      <CheckCircle2 className="w-5 h-5 text-[#A3B575] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-semibold text-white font-modern">
                          Same-day courier active for <span className="underline text-[#A3B575]">{result.district.code} ({result.district.area})</span>
                        </p>
                        <p className="text-xs text-white/80 mt-0.5 flex items-center gap-1.5 font-modern">
                          <Clock className="w-3.5 h-3.5 text-[#A3B575]" />
                          Estimated arrival: <strong>{result.district.deliveryTime}</strong> via refrigerated electric cargo.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 rounded-2xl glass-card border-amber-500/40 flex items-start gap-3 bg-amber-500/10">
                      <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-semibold text-white font-modern">
                          Standard London & Greater London delivery available for "{result.query}"
                        </p>
                        <p className="text-xs text-white/70 mt-0.5 font-modern">
                          Guaranteed next-morning arrival before 12:00 PM across all UK postal codes.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}

            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
