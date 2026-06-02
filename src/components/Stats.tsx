import React, { useState, useEffect } from 'react';

export default function Stats() {
  const statsList = [
    { target: 150, suffix: '+', icon: '🎨', label: 'Total Projects' },
    { target: 80, suffix: '+', icon: '😊', label: 'Happy Clients' },
    { target: 25000, suffix: '+', icon: '👁️', label: 'Total Views' },
    { target: 3200, suffix: '+', icon: '❤️', label: 'Total Reactions' }
  ];

  return (
    <section id="statistics" className="relative py-24 px-6 md:px-12 bg-transparent">
      <div className="max-w-4xl mx-auto">
        
        {/* Section Heading triggers */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-3 text-xs font-mono tracking-[4px] uppercase text-indigo-400">
            <span>Numbers</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-black text-[#F0F0FF]">
            By the <span className="bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">Numbers</span>
          </h2>
        </div>

        {/* Counter Mapping */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {statsList.map((stat, i) => (
            <CounterCard key={i} stat={stat} />
          ))}
        </div>

      </div>
    </section>
  );
}

function CounterCard({ stat }: { stat: { target: number; suffix: string; icon: string; label: string }; key?: any }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = stat.target;
    if (start === end) return;

    const duration = 1500; // ms
    const increment = end / (duration / 16); // ~60fps

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [stat.target]);

  return (
    <div className="text-center p-6 sm:p-8 rounded-2xl glass-panel glass-panel-hover transition-all relative overflow-hidden group">
      <div className="text-3xl mb-4 group-hover:scale-110 transition-transform select-none">
        {stat.icon}
      </div>
      <div className="font-serif text-2xl sm:text-3xl md:text-3xl font-black bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent mb-2">
        {count.toLocaleString()}{stat.suffix}
      </div>
      <div className="text-[10px] md:text-xs text-slate-400 tracking-wider uppercase font-semibold">
        {stat.label}
      </div>
      
      {/* Visual bottom border accent */}
      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-indigo-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
    </div>
  );
}
