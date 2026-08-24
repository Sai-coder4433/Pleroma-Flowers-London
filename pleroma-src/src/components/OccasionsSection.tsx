import React from 'react';
import { Heart, Sparkles, Home, Cake, ArrowUpRight } from 'lucide-react';
import { CategoryType } from '../types';

interface OccasionsSectionProps {
  onSelectOccasion: (category: CategoryType, query?: string) => void;
}

export const OccasionsSection: React.FC<OccasionsSectionProps> = ({ onSelectOccasion }) => {
  const occasions = [
    {
      title: 'Modern Romance',
      category: 'Roses' as CategoryType,
      query: 'Rose',
      description: 'Deep velvety garden roses & blush astrantia',
      image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=600&q=80',
      icon: Heart
    },
    {
      title: 'Architectural Interiors',
      category: 'Seasonal' as CategoryType,
      query: 'Ranunculus',
      description: 'Sculptural stems engineered for modern homes',
      image: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=600&q=80',
      icon: Home
    },
    {
      title: 'Celebrations & Birthdays',
      category: 'Seasonal' as CategoryType,
      query: 'Peonies',
      description: 'Luminescent peonies and vibrant seasonal drama',
      image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80',
      icon: Cake
    },
    {
      title: 'Everlasting Luxury Gifts',
      category: 'Gifts' as CategoryType,
      query: 'Preserved',
      description: 'Preserved botanicals in custom ceramic vessels',
      image: 'https://images.unsplash.com/photo-1507290439931-a861b5a38200?auto=format&fit=crop&w=600&q=80',
      icon: Sparkles
    }
  ];

  return (
    <section id="occasions" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-reveal">
      <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
        <span className="text-xs font-modern font-semibold uppercase tracking-widest text-[#A3B575]">
          Curated by Sentiment
        </span>
        <h2 className="font-display text-4xl sm:text-5xl text-white font-light">
          Florals for Every <span className="italic font-normal text-gradient-sage">Milestone</span>
        </h2>
        <p className="text-sm text-white/80 font-normal">
          Every bouquet is hand-tied with custom bespoke wrapping and accompanied by a complimentary letterpress card.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {occasions.map((occ) => {
          const Icon = occ.icon;
          return (
            <div
              key={occ.title}
              onClick={() => onSelectOccasion(occ.category, occ.query)}
              className="group relative rounded-3xl overflow-hidden aspect-[3/4] bg-black/40 border border-white/20 cursor-pointer shadow-xl hover:shadow-2xl hover:border-[#A3B575] transition-all duration-500 hover:-translate-y-2"
            >
              <img
                src={occ.image}
                alt={occ.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full glass-card text-white flex items-center justify-center transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <ArrowUpRight className="w-5 h-5 text-[#A3B575]" />
              </div>

              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1.5 font-modern">
                <div className="flex items-center gap-1.5 text-xs text-[#A3B575] font-bold uppercase tracking-wider">
                  <Icon className="w-4 h-4 text-[#A3B575]" />
                  <span>Curated Edit</span>
                </div>
                <h3 className="font-display text-2xl font-normal leading-snug text-white group-hover:text-[#A3B575] transition-colors">
                  {occ.title}
                </h3>
                <p className="text-xs text-white/70 font-normal line-clamp-2">
                  {occ.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
