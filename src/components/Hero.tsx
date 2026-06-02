import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Award, Zap } from 'lucide-react';

interface HeroProps {
  onOpenHire: () => void;
  settings: {
    available: boolean;
  };
}

export default function Hero({ onOpenHire, settings }: HeroProps) {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-[100px] md:pt-[120px] pb-16 px-6 md:px-12 overflow-hidden">
      <div className="relative max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center z-10">
        
        {/* Left Informational Content Column */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col text-left"
        >
          {settings.available && (
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-xs font-semibold tracking-widest text-indigo-300 uppercase mb-6 self-start">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-400"></span>
              </span>
              <span>Available for Freelance Work</span>
            </div>
          )}

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-black leading-tight tracking-tight mb-4">
            <span className="block text-[#F0F0FF]">Sanowar</span>
            <span className="block bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
              Creative Studio
            </span>
            <span className="block font-sans text-lg sm:text-xl md:text-2xl font-light text-slate-300 tracking-wide mt-2">
              Freelance Graphic Designer · Bangladesh
            </span>
          </h1>

          <p className="text-sm sm:text-base leading-relaxed text-slate-300 mb-8 max-w-md">
            আমি premium visual identity তৈরি করি — logos, branding, social media এবং আরো অনেক কিছু — <strong>Adobe Illustrator</strong> ও <strong>Photoshop</strong> ব্যবহার করে। Every pixel tells your story.
          </p>

          <div className="flex flex-wrap gap-4 items-center">
            <button
              onClick={onOpenHire}
              className="px-6 py-3.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer group"
            >
              <span>✦ Hire Me Now</span>
              <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <a
              href="#portfolio"
              className="px-6 py-3.5 rounded-full border border-white/10 bg-white/5 text-slate-300 text-sm font-semibold hover:bg-white/10 hover:-translate-y-0.5 transition-all flex items-center gap-1.5"
            >
              <span>Portfolio দেখুন</span>
              <span>→</span>
            </a>
          </div>

          {/* Core Experience Metrics Bar */}
          <div className="flex gap-8 md:gap-11 mt-12 pt-8 border-t border-white/10">
            {[
              { num: '150+', label: 'Projects Done' },
              { num: '80+', label: 'Happy Clients' },
              { num: '3+', label: 'Years Exp.' }
            ].map((stat, i) => (
              <div key={i} className="text-left">
                <div className="font-serif text-2xl sm:text-3xl font-black bg-gradient-to-r from-indigo-300 to-purple-400 bg-clip-text text-transparent">
                  {stat.num}
                </div>
                <div className="text-[10px] md:text-xs text-slate-500 tracking-wider uppercase font-medium mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Graphical Visual Showcase Frame */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex justify-center items-center relative py-12"
        >
          <div className="relative w-[280px] h-[360px] sm:w-[350px] sm:h-[450px]">
            {/* Spinning decorative orbital rings */}
            <div className="absolute w-[340px] h-[340px] sm:w-[410px] sm:h-[410px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-indigo-500/20 animate-[spin_40s_linear_infinite]" />
            <div className="absolute w-[380px] h-[380px] sm:w-[460px] sm:h-[460px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/5 animate-[spin_50s_linear_infinite_reverse]" />

            {/* Glowing container frame */}
            <div className="w-full h-full glass-panel overflow-hidden shadow-2xl relative z-10 [clip-path:polygon(10%_0%,100%_0%,90%_100%,0%_100%)] p-2 rounded-[40px]">
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 via-purple-500/5 to-pink-500/5 flex items-center justify-center">
                <span className="text-[130px] sm:text-[160px] selection:bg-transparent">🎨</span>
              </div>
            </div>

            {/* Floating visual badges */}
            <div className="absolute bottom-6 -right-4 sm:-right-8 glass-panel rounded-2xl px-4 py-2 text-xs font-semibold text-indigo-300 flex items-center gap-1.5 shadow-2x z-25 hover:scale-105 transition-transform cursor-default">
              <Award size={14} className="text-indigo-400" />
              <span>Top Rated Designer</span>
            </div>
            
            <div className="absolute top-12 -left-4 sm:-left-8 glass-panel rounded-2xl px-4 py-2 text-xs font-semibold text-indigo-300 flex items-center gap-1.5 shadow-2x z-25 hover:scale-105 transition-transform cursor-default">
              <Zap size={14} className="text-indigo-400" />
              <span>Fast Delivery</span>
            </div>
          </div>
        </motion.div>
        
      </div>
    </section>
  );
}
