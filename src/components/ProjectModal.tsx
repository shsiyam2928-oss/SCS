import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, Heart, X } from 'lucide-react';
import { PortfolioItem } from '../types';
import { WA_NUM } from '../firebase';

interface ProjectModalProps {
  item: PortfolioItem | null;
  liked: boolean;
  onClose: () => void;
  onToggleLike: (e: React.MouseEvent, id: string) => void;
}

export default function ProjectModal({
  item,
  liked,
  onClose,
  onToggleLike
}: ProjectModalProps) {
  if (!item) return null;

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

  const bookingMsg = encodeURIComponent(`Hi Sanowar! I loved your project "${item.title}". I'd like a similar design.`);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[5000] flex items-center justify-center p-4">
        
        {/* Backdrop filter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#0f172a]/85 backdrop-blur-md"
        />

        {/* Modal wrap */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
          className="relative w-full max-w-[760px] max-h-[90vh] overflow-y-auto rounded-[32px] glass-panel shadow-2xl z-10 text-left p-1"
        >
          {/* Feature Thumb layout */}
          <div className="relative aspect-[16/9] bg-slate-950/25 overflow-hidden flex items-center justify-center rounded-[28px]">
            {item.imgUrl ? (
              <img 
                src={item.imgUrl} 
                alt={item.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div 
                className="w-full h-full flex items-center justify-center text-[100px] sm:text-[130px] select-none"
                style={{ background: getGradient(item.category) }}
              >
                {item.emoji || '🎨'}
              </div>
            )}

            {/* Float Absolute Closing Badge */}
            <button 
              onClick={onClose}
              className="absolute top-5 right-5 w-10 h-10 rounded-full border border-white/10 bg-slate-950/60 hover:bg-slate-950 text-[#F0F0FF] hover:rotate-90 transition-all flex items-center justify-center cursor-pointer z-20 text-xs"
            >
              ✕
            </button>
          </div>

          {/* Core Body Container */}
          <div className="p-6 sm:p-8">
            <div className="flex justify-between items-start gap-4 mb-4">
              <div>
                <span className="font-mono text-[10px] tracking-[3px] text-indigo-300 uppercase mb-1.5 block font-bold">
                  {getCatLabel(item.category)}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-black text-[#F0F0FF]">
                  {item.title}
                </h3>
              </div>
            </div>

            {/* Quick Metadata highlights */}
            <div className="flex flex-wrap gap-2.5 mb-6">
              <span className="px-3.5 py-1.5 rounded-full border border-white/10 bg-white/5 text-[11px] text-slate-300 flex items-center gap-1.5 font-medium leading-none">
                <span>🛠️ Tools:</span>
                <strong className="text-indigo-300 font-semibold">{item.tools || 'Adobe Suite'}</strong>
              </span>
              <span className="px-3.5 py-1.5 rounded-full border border-white/10 bg-white/5 text-[11px] text-slate-300 flex items-center gap-1.5 font-medium leading-none">
                <Eye size={12} className="text-slate-500" />
                <span>{item.views || 0} Views</span>
              </span>
              <span className="px-3.5 py-1.5 rounded-full border border-white/10 bg-white/5 text-[11px] text-slate-300 flex items-center gap-1.5 font-medium leading-none">
                <Heart size={12} className="text-slate-500" />
                <span>{item.likes || 0} Reactions</span>
              </span>
            </div>

            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-8">
              {item.desc || 'A premium visual identity blueprint designed carefully by Sanowar Creative Studio using Adobe suite components.'}
            </p>

            <div className="flex flex-wrap gap-3 pt-6 border-t border-white/5">
              <a 
                href={`https://wa.me/${WA_NUM}?text=${bookingMsg}`}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold hover:shadow-lg transition-all flex items-center gap-1.5"
              >
                <span>💬 Order Similar</span>
              </a>
              <button 
                onClick={(e) => onToggleLike(e, item.id)}
                className={`px-5 py-3 rounded-full border text-xs font-semibold cursor-pointer transition-all ${
                  liked 
                    ? 'border-rose-500/35 text-rose-500 bg-rose-500/5' 
                    : 'border-white/10 text-slate-300 hover:border-rose-500/30 hover:text-rose-500'
                }`}
              >
                {liked ? '❤️ Reacted' : '🤍 Give Reaction'}
              </button>
              <button 
                onClick={onClose}
                className="px-5 py-3 rounded-full border border-white/10 bg-white/5 text-xs text-slate-300 hover:text-[#F0F0FF] cursor-pointer"
              >
                ✕ Close
              </button>
            </div>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
