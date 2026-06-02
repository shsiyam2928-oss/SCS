import React, { useState } from 'react';
import { Phone, MapPin, Zap, Clock, Send } from 'lucide-react';
import { addDocument, WA_NUM } from '../firebase';

interface ContactProps {
  onShowToast: (msg: string, type?: 'ok' | 'err') => void;
}

export default function Contact({ onShowToast }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('Logo Design');
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const contactOptions = [
    { icon: <Phone size={15} />, label: 'WhatsApp', val: '+880 1409-583781' },
    { icon: <MapPin size={15} />, label: 'Location', val: 'Bangladesh 🇧🇩' },
    { icon: <Zap size={15} />, label: 'Response Time', val: '২ ঘণ্টার মধ্যে' },
    { icon: <Clock size={15} />, label: 'Working Hours', val: 'সকাল ৯টা – রাত ১১টা (GMT+6)' }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return onShowToast('আপনার নাম লিখুন', 'err');
    if (!msg.trim()) return onShowToast('আপনার মেসেজটি লিখুন', 'err');

    setLoading(true);
    try {
      const messageData = {
        name: name.trim(),
        email: email.trim() || 'N/A',
        service: service,
        msg: msg.trim(),
        time: new Date().toLocaleString()
      };

      // 1. WhatsApp redirect
      const messageText = `Hi Sanowar! I'm ${messageData.name}.\n\nService: ${messageData.service}\nEmail: ${messageData.email}\n\nMessage: ${messageData.msg}`;
      const waUrl = `https://wa.me/${WA_NUM}?text=${encodeURIComponent(messageText)}`;
      window.open(waUrl, '_blank');

      // 2. Save document
      await addDocument('messages', messageData);

      onShowToast('WhatsApp খুলছে... এবং মেসেজ সাবমিট হয়েছে! 💬');
      
      // Cleanup
      setName('');
      setEmail('');
      setMsg('');
    } catch (err) {
      onShowToast('মেসেজটি সংরক্ষণ করা সম্ভব হয়নি।', 'err');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 px-6 md:px-12 bg-transparent">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Headings */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-3 text-xs font-mono tracking-[4px] uppercase text-indigo-400">
            <span>Get In Touch</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-black text-[#F0F0FF]">
            Let's Work <span className="bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">Together</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-lg mx-auto leading-relaxed mt-3">
            কোনো project আছে? চলুন একসাথে কিছু amazing তৈরি করি।
          </p>
        </div>

        {/* Contact details grid card wrappers */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* Left Column Information Cards */}
          <div className="text-left flex flex-col h-full">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#F0F0FF] mb-3">
              শুরু করতে প্রস্তুত?
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-8">
              Logo, social media content বা full brand identity — যাই হোক, আমি আপনার vision জীবন্ত করতে এখানে আছি।
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactOptions.map((opt, i) => (
                <div 
                  key={i}
                  className="flex items-start gap-4 p-5 rounded-2xl glass-panel glass-panel-hover transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shrink-0 shadow">
                    {opt.icon}
                  </div>
                  <div className="text-left overflow-hidden">
                    <div className="text-[10px] font-mono tracking-widest text-slate-500 uppercase truncate">
                      {opt.label}
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-[#F0F0FF] mt-1 truncate">
                      {opt.val}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex">
              <a 
                href={`https://wa.me/${WA_NUM}?text=Hi%20Sanowar!%20I%20need%2520a%2520Logo%2520Design.`}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold hover:shadow-lg hover:shadow-indigo-500/25 hover:-translate-y-0.5 transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>💬 WhatsApp-এ Order করুন</span>
              </a>
            </div>
          </div>

          {/* Right Column message submission form schema */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl shadow-xl">
            <h3 className="font-serif text-lg sm:text-xl font-bold text-[#F0F0FF] text-left mb-6">
              Message পাঠান
            </h3>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono tracking-wider text-slate-400 uppercase mb-1.5 font-semibold">
                    আপনার নাম *
                  </label>
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl text-[#F0F0FF] text-xs outline-none transition-all glass-input"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono tracking-wider text-slate-400 uppercase mb-1.5 font-semibold">
                    Email Address
                  </label>
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@email.com"
                    className="w-full px-4 py-3 rounded-xl text-[#F0F0FF] text-xs outline-none transition-all glass-input"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono tracking-wider text-slate-400 uppercase mb-1.5 font-semibold">
                  Service লাগবে
                </label>
                <select 
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl text-[#F0F0FF] text-xs outline-none cursor-pointer text-left glass-input"
                >
                  <option>Logo Design</option>
                  <option>Social Media Design</option>
                  <option>Business Card Design</option>
                  <option>Flyer Design</option>
                  <option>Banner Design</option>
                  <option>Photo Editing</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-mono tracking-wider text-slate-400 uppercase mb-1.5 font-semibold">
                  আপনার Message *
                </label>
                <textarea 
                  rows={4}
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  placeholder="আপনার project সম্পর্কে বলুন..."
                  className="w-full px-4 py-3 rounded-xl text-[#F0F0FF] text-xs outline-none resize-none transition-all glass-input"
                />
              </div>

              <button 
                type="submit"
                disabled={loading}
                className="w-full justify-center py-3.5 rounded-xl border-none bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold hover:shadow-lg hover:shadow-indigo-500/25 hover:-translate-y-0.5 transition-all cursor-pointer flex items-center gap-2"
              >
                <Send size={12} />
                <span>{loading ? 'প্রক্রিয়াধীন...' : '💬 WhatsApp-এ পাঠান'}</span>
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
