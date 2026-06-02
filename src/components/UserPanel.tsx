import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LogOut, LayoutDashboard, Heart, MessageSquare, Send } from 'lucide-react';
import { UserPanelTab, PortfolioItem } from '../types';
import { signOut, auth, addDocument, WA_NUM } from '../firebase';

interface UserPanelProps {
  isOpen: boolean;
  currentUser: any;
  portfolioData: PortfolioItem[];
  likedItems: Set<string>;
  onClose: () => void;
  onShowToast: (msg: string, type?: 'ok' | 'err') => void;
  onOpenProject: (item: PortfolioItem) => void;
}

export default function UserPanel({
  isOpen,
  currentUser,
  portfolioData,
  likedItems,
  onClose,
  onShowToast,
  onOpenProject
}: UserPanelProps) {
  const [activeTab, setActiveTab] = useState<UserPanelTab>('overview');
  
  // Custom Message Inputs
  const [msgName, setMsgName] = useState(currentUser?.displayName || '');
  const [msgService, setMsgService] = useState('Logo Design');
  const [msgContent, setMsgContent] = useState('');
  const [loading, setLoading] = useState(false);

  if (!currentUser) return null;

  const likedList = portfolioData.filter((i) => likedItems.has(i.id));

  const totalViewsAccumulated = portfolioData.reduce((acc, curr) => acc + (curr.views || 0), 0);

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

  const handleLogout = async () => {
    try {
      await signOut(auth);
      onShowToast('👋 Logout সফল হয়েছে');
      onClose();
    } catch (err) {
      onShowToast('লগআউট করতে সমস্যা হয়েছে', 'err');
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgName.trim()) return onShowToast('আপনার নাম দিন', 'err');
    if (!msgContent.trim()) return onShowToast('মেসেজ বিষয়বস্তু লিখুন', 'err');

    setLoading(true);
    try {
      const messagePayload = {
        name: msgName.trim(),
        service: msgService,
        msg: msgContent.trim(),
        userEmail: currentUser.email,
        time: new Date().toLocaleString()
      };

      // WhatsApp redirect link opening
      const text = `Hi Sanowar! I'm ${messagePayload.name}.\n\nService: ${messagePayload.service}\n\nMessage: ${messagePayload.msg}`;
      window.open(`https://wa.me/${WA_NUM}?text=${encodeURIComponent(text)}`, '_blank');

      // Database save
      await addDocument('messages', messagePayload);
      onShowToast('WhatsApp খুলছে... মেসেজ সফলভাবে সাবমিট হয়েছে! 💬');
      setMsgContent('');
    } catch (err) {
      onShowToast('মেসেজটি সংরক্ষণ করা সম্ভব হয়নি।', 'err');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[7000] flex items-center justify-center p-4">
          
          {/* Backdrop screen */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0f172a]/85 backdrop-blur-md"
          />

          {/* Core Panel Content box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative w-full max-w-[680px] max-h-[85vh] overflow-y-auto rounded-[32px] glass-panel shadow-2xl z-10 p-1"
          >
            {/* Top header portion */}
            <div className="px-6 py-5 bg-white/5 border-b border-white/10 flex items-center justify-between">
              <h3 className="font-serif text-base font-bold text-white flex items-center gap-2 select-none">
                <span>👤 My Profile Control board</span>
              </h3>
              <button 
                onClick={onClose}
                className="w-8 h-8 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 hover:rotate-90 transition-all flex items-center justify-center text-white cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Main content body panel */}
            <div className="p-6">
              
              {/* User Identity Highlight Card */}
              <div className="p-5 rounded-2xl glass-panel border border-indigo-500/20 bg-indigo-500/5 flex flex-wrap items-center gap-4 mb-6 relative overflow-hidden text-left">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center font-serif text-lg font-bold text-white shadow select-none uppercase">
                  {(currentUser.displayName || currentUser.email.split('@')[0])[0]}
                </div>
                <div className="flex-1 overflow-hidden">
                  <div className="text-sm font-bold text-[#F0F0FF] truncate">
                    {currentUser.displayName || currentUser.email.split('@')[0]}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5 truncate uppercase select-all font-mono">
                    {currentUser.email}
                  </div>
                </div>
                <button 
                  onClick={handleLogout}
                  className="px-4 py-2 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-semibold hover:bg-rose-500/20 transition-colors cursor-pointer flex items-center gap-1.5 self-center ms-auto"
                >
                  <LogOut size={12} />
                  <span>Logout</span>
                </button>
              </div>

              {/* Functional tabs selection bar */}
              <div className="flex border-b border-white/10 mb-6 gap-2">
                {[
                  { code: 'overview', icon: <LayoutDashboard size={14} />, label: '📊 Overview' },
                  { code: 'liked', icon: <Heart size={14} />, label: '❤️ My Reactions' },
                  { code: 'message', icon: <MessageSquare size={14} />, label: '💬 Message' }
                ].map((tab) => (
                  <button
                    key={tab.code}
                    onClick={() => setActiveTab(tab.code as UserPanelTab)}
                    className={`px-4 py-2 text-xs font-semibold border-b-2 cursor-pointer transition-all flex items-center gap-1.5 focus:outline-none ${
                      activeTab === tab.code 
                        ? 'text-indigo-300 border-indigo-400' 
                        : 'text-slate-500 border-transparent hover:text-slate-300'
                    }`}
                  >
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>

              {/* TAB 1: OVERVIEW */}
              {activeTab === 'overview' && (
                <div className="flex flex-col gap-6 text-left">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="p-4 rounded-xl glass-panel text-center">
                      <div className="font-serif text-lg sm:text-xl font-black bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
                        {likedItems.size}
                      </div>
                      <div className="text-[9px] text-slate-500 tracking-wider uppercase font-bold mt-1">My Reactions</div>
                    </div>
                    <div className="p-4 rounded-xl glass-panel text-center">
                      <div className="font-serif text-lg sm:text-xl font-black bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
                        {totalViewsAccumulated.toLocaleString()}
                      </div>
                      <div className="text-[9px] text-slate-500 tracking-wider uppercase font-bold mt-1">Total Views</div>
                    </div>
                    <div className="p-4 rounded-xl glass-panel text-center">
                      <div className="font-serif text-lg sm:text-xl font-black bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
                        {portfolioData.filter(i=>i.visible).length}
                      </div>
                      <div className="text-[9px] text-slate-500 tracking-wider uppercase font-bold mt-1">Total Projects</div>
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl glass-panel text-center">
                    <div className="text-3xl mb-3 select-none">🎨</div>
                    <div className="font-serif text-sm font-bold text-[#F0F0FF] mb-1.5">SCS™ Portfolio-তে স্বাগতম!</div>
                    <p className="text-xs text-slate-300 leading-relaxed max-w-md mx-auto">
                      Designs দেখুন, react করুন, and WhatsApp-এ order করুন।
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a 
                      href={`https://wa.me/${WA_NUM}?text=Hi%2520Sanowar!%2520I%2520want%2520to%2520order%2520a%2520design.`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 justify-center py-3 rounded-xl border-none bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white text-xs font-bold hover:shadow-lg transition-all flex items-center justify-center gap-1.5 text-center cursor-pointer"
                    >
                      <span>💬 Order করুন</span>
                    </a>
                    
                    <button 
                      onClick={() => {
                        onClose();
                        document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="flex-1 justify-center py-3 rounded-xl border border-white/10 bg-white/5 text-slate-300 text-xs font-bold hover:text-[#F0F0FF] cursor-pointer"
                    >
                      🖼️ Portfolio দেখুন
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 2: MY REACTIONS */}
              {activeTab === 'liked' && (
                <div className="text-left flex flex-col gap-4">
                  {likedList.length === 0 ? (
                    <div className="text-center py-12 text-slate-500">
                      <div className="text-2xl mb-2 select-none">🤍</div>
                      <p className="text-xs font-bold">এখনো কোনো design react করেননি।</p>
                      <p className="text-[10px] text-slate-600 mt-1">কোনো portfolio item-এ ❤️ click করুন।</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {likedList.map((item) => (
                        <div 
                          key={item.id}
                          onClick={() => {
                            onClose();
                            setTimeout(() => {
                              onOpenProject(item);
                            }, 200);
                          }}
                          className="rounded-xl overflow-hidden glass-panel glass-panel-hover transition-all cursor-pointer group"
                        >
                          <div className="relative aspect-[4/3] bg-slate-950/25 overflow-hidden flex items-center justify-center">
                            {item.imgUrl ? (
                              <img 
                                src={item.imgUrl} 
                                alt={item.title} 
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                                referrerPolicy="no-referrer"
                              />
                            ) : (
                              <div 
                                className="w-full h-full flex items-center justify-center text-3xl select-none"
                                style={{ background: getGradient(item.category) }}
                              >
                                {item.emoji || '🎨'}
                              </div>
                            )}
                          </div>
                          
                          <div className="p-3">
                            <h4 className="text-xs font-bold text-[#F0F0FF] truncate">
                              {item.title}
                            </h4>
                            <span className="text-[9px] text-slate-500 uppercase tracking-wider font-semibold block mt-0.5">
                              {item.category}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: MESSAGES */}
              {activeTab === 'message' && (
                <div className="text-left flex flex-col gap-4">
                  <p className="text-xs text-slate-300 leading-relaxed mb-1">
                    নিচের form fill করুন। এটি WhatsApp খুলবে যেখানে সরাসরি message পাঠাতে পারবেন।
                  </p>
                  
                  <form onSubmit={handleSendMessage} className="flex flex-col gap-4">
                    <div>
                      <label className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5 font-bold">
                        আপনার নাম *
                      </label>
                      <input 
                        type="text"
                        value={msgName}
                        onChange={(e) => setMsgName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl text-[#F0F0FF] text-xs outline-none transition-all glass-input"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5 font-bold">
                        Service লাগবে
                      </label>
                      <select 
                        value={msgService}
                        onChange={(e) => setMsgService(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl text-[#F0F0FF] text-xs outline-none cursor-pointer glass-input"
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
                      <label className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5 font-bold">
                        আপনার Message *
                      </label>
                      <textarea 
                        rows={3}
                        value={msgContent}
                        onChange={(e) => setMsgContent(e.target.value)}
                        placeholder="আপনার project বা প্রশ্ন সম্পর্কে বলুন..."
                        className="w-full px-4 py-3 rounded-xl text-[#F0F0FF] text-xs outline-none resize-none transition-all glass-input"
                      />
                    </div>

                    <button 
                      type="submit"
                      disabled={loading}
                      className="w-full justify-center py-3 rounded-xl border-none bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white text-xs font-bold hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Send size={12} />
                      <span>{loading ? 'প্রক্রিয়াধীন...' : '💬 WhatsApp-এ পাঠান'}</span>
                    </button>
                  </form>
                </div>
              )}

            </div>
          </motion.div>

        </div>
      )}
    </AnimatePresence>
  );
}
