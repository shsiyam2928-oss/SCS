import React from 'react';
import { Eye, Heart } from 'lucide-react';
import { PortfolioItem } from '../types';

interface PopularProps {
  portfolioData: PortfolioItem[];
  likedItems: Set<string>;
  onToggleLike: (e: React.MouseEvent, id: string) => void;
  onOpenProject: (item: PortfolioItem) => void;
}

export default function Popular({
  portfolioData,
  likedItems,
  onToggleLike,
  onOpenProject
}: PopularProps) {
  const pop = portfolioData.filter((i) => i.popular && i.visible).slice(0, 4);

  const getGradient = (cat: string) => {
    switch (cat) {
      case 'logo': return 'linear-gradient(135deg, rgba(123, 47, 190, 0.45), rgba(212, 175, 55, 0.35))';
      case 'banner': return 'linear-gradient(135deg, rgba(59, 130, 246, 0.45), rgba(123, 47, 190, 0.35))';
      case 'business-card': return 'linear-gradient(135deg, rgba(212, 175, 55, 0.45), rgba(123, 47, 190, 0.35))';
      case 'social-media': return 'linear-gradient(135deg, rgba(236, 72, 153, 0.45), rgba(123, 47, 190, 0.35))';
      case 'flyer': return 'linear-gradient(135deg, rgba(34, 197, 94, 0.35), rgba(123, 47, 190, 0.35))';
      default: return 'linear-gradient(135deg, rgba(123, 47, 190, 0.35), rgba(212, 175, 55, 0.25))';
    }
  };

  const getCatLabel = (cat: string) => {
    switch (cat) {
      case 'logo': return 'Logo Design';
      case 'banner': return 'Banner Design';
      case 'business-card': return 'Business Card';
      case 'social-media': return 'Social Media';
      case 'flyer': return 'Flyer Design';
      default: return cat;
    }
  };

  if (pop.length === 0) return null;

  return (
    <section id="popular" className="relative py-24 px-6 md:px-12 bg-transparent border-t border-white/15">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Headings */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-3 text-xs font-mono tracking-[4px] uppercase text-indigo-400">
            <span>Most Loved</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-black text-[#F0F0FF]">
            Popular <span className="bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">Designs</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-lg mx-auto leading-relaxed mt-3">
            Client-দের সবচেয়ে পছন্দের designs।
          </p>
        </div>

        {/* Dynamic Grid Mapping */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pop.map((item) => {
            const liked = likedItems.has(item.id);
            return (
              <div 
                key={item.id}
                onClick={() => onOpenProject(item)}
                className="group rounded-2xl overflow-hidden glass-panel glass-panel-hover cursor-pointer relative"
              >
                {/* Thumbnail graphic area */}
                <div className="relative aspect-[16/11] overflow-hidden bg-slate-950/25 flex items-center justify-center">
                  {item.imgUrl ? (
                    <img 
                      src={item.imgUrl} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div 
                      className="w-full h-full flex items-center justify-center text-4xl select-none"
                      style={{ background: getGradient(item.category) }}
                    >
                      {item.emoji || '🎨'}
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <button className="px-4 py-2 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-semibold shadow">
                      View details →
                    </button>
                  </div>
                </div>

                {/* Info and statistics fields wrapper */}
                <div className="px-4 py-3 border-t border-white/5">
                  <div className="text-[9px] font-mono tracking-widest text-indigo-300 uppercase mb-0.5">
                    {getCatLabel(item.category)}
                  </div>
                  
                  <h3 className="font-serif text-sm font-bold text-[#F0F0FF] truncate mb-2">
                    {item.title}
                  </h3>

                  <div className="flex items-center justify-between">
                    <button
                      onClick={(e) => onToggleLike(e, item.id)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-semibold transition-all ${
                        liked 
                          ? 'border-rose-500/30 text-rose-500 bg-rose-500/5' 
                          : 'border-white/10 text-slate-300 hover:border-rose-500/25 hover:text-rose-500'
                      }`}
                    >
                      <Heart size={11} className={liked ? 'fill-rose-500' : ''} />
                      <span>{item.likes || 0}</span>
                    </button>
                    
                    <div className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                      <Eye size={11} />
                      <span>{item.views || 0}</span>
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
