import { ArrowUpRight } from 'lucide-react';

interface ServicesProps {
  onOpenHire: () => void;
}

export default function Services({ onOpenHire }: ServicesProps) {
  const list = [
    { num: '01', emoji: '🎯', title: 'Logo Design', desc: 'Unique, memorable logos that define your brand identity. All formats (AI, EPS, PNG, SVG) সহ deliver করা হয়।', tools: ['Illustrator', 'Vector'] },
    { num: '02', emoji: '📱', title: 'Social Media', desc: 'FB, IG, YouTube-এর জন্য eye-catching posts, stories, ও cover designs।', tools: ['Photoshop', 'HD'] },
    { num: '03', emoji: '💼', title: 'Business Card', desc: 'Print-ready professional business cards। CMYK color mode সহ।', tools: ['Illustrator', 'CMYK'] },
    { num: '04', emoji: '📄', title: 'Flyer Design', desc: 'Events, offers এবং campaigns-এর জন্য stunning promotional flyers।', tools: ['Photoshop', 'A4/A5'] },
    { num: '05', emoji: '🖼️', title: 'Banner Design', desc: 'Web banners, event banners, roll-up banners — সব সাইজে।', tools: ['Illustrator', 'All Sizes'] },
    { num: '06', emoji: '✨', title: 'Photo Editing', desc: 'Professional retouching, background removal, ও creative photo manipulation।', tools: ['Photoshop', 'Compositing'] }
  ];

  return (
    <section id="services" className="relative py-24 px-6 md:px-12 bg-transparent">
      <div className="max-w-7xl mx-auto">
        
        {/* Typographic Section Headings */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-3 text-xs font-mono tracking-[4px] uppercase text-indigo-400">
            <span>What I Do</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-black text-[#F0F0FF]">
            My <span className="bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-lg mx-auto leading-relaxed mt-3">
            Professional design solutions crafted with passion and precision for your brand.
          </p>
        </div>

        {/* Services mapping grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((svc, i) => (
            <div 
              key={i}
              onClick={onOpenHire}
              className="group p-8 rounded-2xl glass-panel glass-panel-hover cursor-pointer relative overflow-hidden"
            >
              {/* Card numbers decoration */}
              <div className="text-[10px] font-mono tracking-widest text-[#A0A0C0] mb-4">
                {svc.num}
              </div>

              {/* Icon visual component */}
              <div className="w-[52px] h-[52px] rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xl mb-5 group-hover:scale-105 group-hover:rotate-3 transition-transform shadow-lg shadow-indigo-500/10">
                {svc.emoji}
              </div>

              <h3 className="font-serif text-lg font-bold text-[#F0F0FF] mb-2 flex items-center justify-between">
                <span>{svc.title}</span>
                <ArrowUpRight size={15} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all text-indigo-300 duration-300" />
              </h3>

              <p className="text-xs leading-relaxed text-slate-300 mb-5">
                {svc.desc}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {svc.tools.map((tool, ti) => (
                  <span 
                    key={ti} 
                    className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] text-slate-300"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
