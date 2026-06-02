import React, { useState } from 'react';
import { Eye, Heart } from 'lucide-react';
import { Category, PortfolioItem } from '../types';

interface PortfolioProps {
  portfolioData: PortfolioItem[];
  likedItems: Set<string>;
  onToggleLike: (e: React.MouseEvent, id: string) => void;
  onOpenProject: (item: PortfolioItem) => void;
}

export default function Portfolio({
  portfolioData,
  likedItems,
  onToggleLike,
  onOpenProject
}: PortfolioProps) {
  const [filter, setFilter] = useState<Category | 'all'>('all');
  const [visibleCount, setVisibleCount] = useState(6);

  const categories: { code: Category | 'all'; lbl: string }[] = [
    { code: 'all', lbl: 'All Works' },
    { code: 'logo', lbl: 'Logo Design' },
    { code: 'banner', lbl: 'Banner' },
    { code: 'business-card', lbl: 'Business Card' },
    { code: 'social-media', lbl: 'Social Media' },
    { code: 'flyer', lbl: 'Flyer' }
  ];

  const filtered = portfolioData
    .filter((item) => filter === 'all' || item.category === filter)
    .filter((item) => item.visible);

  const shown = filtered.slice(0, visibleCount);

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

  return (
    <section id="portfolio" className="relative py-24 px-6 md:px-12 bg-transparent border-t border-white/15">
      <div className="max-w-7xl mx-auto">
        
        {/* Typographic Headings */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-3 text-xs font-mono tracking-[4px] uppercase text-indigo-400">
            <span>My Work</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-black text-[#F0F0FF]">
            Portfolio <span className="bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">Gallery</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-lg mx-auto leading-relaxed mt-3">
            আমার সেরা design কাজের showcase। যেকোনো project-এ click করুন details দেখতে।
          </p>
        </div>

        {/* Categories togglers selection row */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.code}
              onClick={() => {
                setFilter(cat.code);
                setVisibleCount(6);
              }}
              className={`px-5 py-2.5 rounded-full border text-xs font-semibold tracking-wider cursor-pointer transition-all ${
                filter === cat.code 
                  ? 'bg-indigo-600 border-transparent text-white shadow-lg shadow-indigo-500/20 scale-[1.03]' 
                  : 'bg-white/5 border-white/10 text-slate-300 hover:border-white/20 hover:text-white'
              }`}
            >
              {cat.lbl}
            </button>
          ))}
        </div>

        {/* Portfolio items grid cards */}
        {portfolioData.length === 0 ? (
          <div className="text-center py-24 text-slate-500">
            <div className="animate-spin text-3xl mb-4">⌛</div>
            <p className="text-sm font-medium tracking-wide">Portfolio লোড হচ্ছে...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-slate-500">
            <div className="text-3xl mb-3">📂</div>
            <p className="text-sm">এই ক্যাটাগরিতে কোনো প্রজেক্ট পাওয়া যায়নি</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {shown.map((item) => {
              const liked = likedItems.has(item.id);
              return (
                <div 
                  key={item.id}
                  onClick={() => onOpenProject(item)}
                  className="group rounded-2xl overflow-hidden glass-panel glass-panel-hover cursor-pointer relative"
                >
                  {/* Spotlight item indicator */}
                  {item.popular && (
                    <div className="absolute top-3 left-4 px-3 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-[10px] font-bold text-white uppercase z-20 shadow">
                      🔥 Popular
                    </div>
                  )}

                  {/* Thumbnail area layout */}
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
                        className="w-full h-full flex items-center justify-center text-5xl select-none"
                        style={{ background: getGradient(item.category) }}
                      >
                        {item.emoji || '🎨'}
                      </div>
                    )}
                    
                    {/* Hover reveal overlays */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <button className="px-5 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold border-none cursor-pointer transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-md">
                        View Project →
                      </button>
                    </div>
                  </div>

                  {/* Operational indicators body information area */}
                  <div className="px-5 py-4 border-t border-white/5">
                    <div className="text-[10px] font-mono tracking-widest text-indigo-300 uppercase mb-1">
                      {getCatLabel(item.category)}
                    </div>
                    
                    <h3 className="font-serif text-[15px] font-bold text-[#F0F0FF] truncate mb-3">
                      {item.title}
                    </h3>

                    <div className="flex items-center justify-between">
                      <button
                        onClick={(e) => onToggleLike(e, item.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11px] font-semibold transition-all ${
                          liked 
                            ? 'border-rose-500/30 text-rose-500 bg-rose-500/5' 
                            : 'border-white/10 text-slate-300 hover:border-rose-500/25 hover:text-rose-500'
                        }`}
                      >
                        <Heart size={12} className={liked ? 'fill-rose-500 animate-[heartPop_0.45s_ease]' : ''} />
                        <span>{item.likes || 0}</span>
                      </button>
                      
                      <div className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                        <Eye size={12} />
                        <span>{item.views || 0}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Load More trigger buttons */}
        {filtered.length > visibleCount && (
          <div className="text-center mt-12">
            <button
              onClick={() => setVisibleCount((prev) => prev + 6)}
              className="px-6 py-3 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-[#F0F0FF] text-xs font-semibold tracking-wider hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              আরো দেখুন ↓
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
