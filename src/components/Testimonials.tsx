export default function Testimonials() {
  const reviews = [
    { name: 'Rafiqul Islam', role: 'Business Owner · Dhaka', letter: 'R', text: '"Sanowar delivered an absolutely stunning logo for my business. The design was exactly what I envisioned — clean, professional, and memorable."' },
    { name: 'Sarah Johnson', role: 'Marketing Manager · USA', letter: 'S', text: '"Incredible social media designs! Our engagement tripled after using his work. Very professional and understands the brand perfectly."' },
    { name: 'Karim Abdullah', role: 'Entrepreneur · Dubai', letter: 'K', text: '"Best business card design I\'ve ever received. The details, color balance, and print quality were impeccable. Will definitely order again!"' },
    { name: 'Tanvir Ahmed', role: 'Event Manager · Chittagong', letter: 'T', text: '"Excellent flyer design for our event. Eye-catching, information was well laid out, and ready within 24 hours. Highly recommended!"' }
  ];

  return (
    <section id="reviews" className="relative py-24 px-6 md:px-12 bg-[#0f172a]/30 backdrop-blur-xs border-y border-white/10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Headings */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-3 text-xs font-mono tracking-[4px] uppercase text-indigo-400">
            <span>Client Reviews</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-black text-[#F0F0FF]">
            What Clients <span className="bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">Say</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-lg mx-auto leading-relaxed mt-3">
            Hear what amazing clients around the world say about working with me.
          </p>
        </div>

        {/* Reviews Mapping Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((rev, i) => (
            <div 
              key={i}
              className="p-8 rounded-2xl glass-panel glass-panel-hover transition-all relative overflow-hidden group"
            >
              {/* Giant elegant background quotation marks */}
              <div className="absolute top-2 right-4 font-serif text-[115px] font-black leading-none bg-gradient-to-br from-indigo-300 to-purple-400 bg-clip-text text-transparent opacity-10 select-none pointer-events-none group-hover:translate-y-1 transition-transform">
                “
              </div>

              {/* Star ratings */}
              <div className="text-indigo-300 text-xs font-bold mb-4 tracking-wider select-none">
                ★★★★★
              </div>

              <p className="text-slate-300 text-xs leading-relaxed italic mb-6 relative z-10">
                {rev.text}
              </p>

              {/* Author metadata information card */}
              <div className="flex items-center gap-3 relative z-10 border-t border-white/5 pt-4 mt-auto">
                <div className="w-[38px] h-[38px] rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-serif text-sm font-bold text-white shadow-md select-none">
                  {rev.letter}
                </div>
                <div className="text-left overflow-hidden">
                  <div className="text-xs font-bold text-[#F0F0FF] truncate">
                    {rev.name}
                  </div>
                  <div className="text-[10px] text-slate-500 truncate font-medium mt-0.5">
                    {rev.role}
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
