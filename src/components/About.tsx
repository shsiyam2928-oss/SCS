import { motion } from 'motion/react';
import { Award, Layers, CheckCircle } from 'lucide-react';

export default function About() {
  const skills = [
    { name: 'Adobe Illustrator', val: '95%', desc: 'Vector Illustration & Typographic Designs' },
    { name: 'Adobe Photoshop', val: '90%', desc: 'Image Editing, Mockups & Post Processing' },
    { name: 'Logo Design', val: '98%', desc: 'Branding Guidelines & Corporate Logotypes' },
    { name: 'Social Media Design', val: '92%', desc: 'Ad Layouts, Posts & Animated Slides' }
  ];

  const tags = [
    'Logo Design', 'Brand Identity', 'Business Cards', 
    'Social Media', 'Flyer Design', 'Banner Design', 'Photo Editing'
  ];

  return (
    <section id="about" className="relative py-24 bg-[#0f172a]/40 backdrop-blur-xs border-y border-white/10 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Column Graphic & Achievements badges */}
        <div className="relative flex justify-center items-center">
          <div className="relative w-full max-w-[380px] aspect-[4/5] glass-panel rounded-3xl overflow-hidden flex items-center justify-center">
            <div className="text-[100px] sm:text-[130px] select-none">🧔</div>
            
            {/* Absolute positioning badges */}
            <div className="absolute top-6 left-6 px-4 py-2.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center gap-2 shadow-xl hover:scale-105 transition-transform">
              <Layers className="text-[#D4AF37]" size={15} />
              <div className="text-left">
                <div className="text-xs font-bold leading-none text-[#F0F0FF]">Adobe Suite</div>
                <div className="text-[9px] text-slate-400 mt-0.5">Illustrator & Photoshop</div>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-6 w-[120px] h-[120px] rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 border-4 border-white/20 shadow-2xl flex flex-col items-center justify-center hover:scale-105 transition-transform z-20 cursor-default">
              <span className="font-serif text-3xl font-black text-white">3+</span>
              <span className="text-[10px] text-white/85 text-center leading-tight">Years<br />Exp.</span>
            </div>
          </div>
        </div>

        {/* Right Info Section with skills mapping */}
        <div className="flex flex-col text-left">
          <div className="flex items-center gap-3 mb-3 text-xs font-mono tracking-[4px] uppercase text-indigo-400">
            <span className="w-8 h-[1px] bg-indigo-400" />
            <span>Who I Am</span>
          </div>
          
          <h2 className="font-serif text-3xl sm:text-4xl font-black leading-tight text-[#F0F0FF] mb-6">
            The Designer <br />
            Behind <span className="bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">Every Pixel</span>
          </h2>
          
          <p className="text-slate-300 text-sm leading-relaxed mb-8">
            আমি <strong>Sanowar</strong>, Bangladesh থেকে একজন passionate Freelance Graphic Designer। Adobe Illustrator ও Photoshop-এ ৩+ বছরের অভিজ্ঞতায় আমি ideas-কে compelling visual stories-এ রূপান্তরিত করি। 
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {skills.map((skill, i) => (
              <div key={i} className="p-4 rounded-xl glass-panel glass-panel-hover transition-all">
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-xs font-bold text-[#F0F0FF]">{skill.name}</span>
                  <span className="text-xs font-bold text-indigo-300">{skill.val}</span>
                </div>
                <div className="h-[4px] bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                    style={{ width: skill.val }}
                  />
                </div>
                <p className="text-[9px] text-[#A0A0C0] mt-1.5 leading-none font-medium truncate">
                  {skill.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {tags.map((tag, i) => (
              <span 
                key={i} 
                className="px-3.5 py-1.5 rounded-full border border-white/10 text-xs text-slate-300 bg-white/5 backdrop-blur-sm hover:border-white/30 hover:text-[#F0F0FF] cursor-default transition-all"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
