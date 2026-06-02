import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Trash2, 
  Eye, 
  EyeOff, 
  Edit, 
  Settings as SettingsIcon, 
  BarChart, 
  Upload, 
  Folders, 
  Mail,
  Download,
  Search,
  CheckCircle,
  FileDown
} from 'lucide-react';
import { 
  PortfolioItem, 
  Category, 
  UserMessage, 
  StudioSettings, 
  AdminPortalTab 
} from '../types';
import { 
  addDocument, 
  deleteDocument, 
  updateDocumentFields, 
  ref, 
  storage, 
  uploadString, 
  getDownloadURL,
  db,
  ADMIN_EMAIL,
  fetchCollection,
  onSnapshot,
  query,
  orderBy,
  collection,
  serverTimestamp
} from '../firebase';
import { getDoc, setDoc, doc } from 'firebase/firestore';

interface AdminPortalProps {
  isOpen: boolean;
  portfolioData: PortfolioItem[];
  settings: StudioSettings;
  onUpdateSettings: (newSettings: StudioSettings) => void;
  onClose: () => void;
  onShowToast: (msg: string, type?: 'ok' | 'err') => void;
}

export default function AdminPortal({
  isOpen,
  portfolioData,
  settings,
  onUpdateSettings,
  onClose,
  onShowToast
}: AdminPortalProps) {
  const [activeTab, setActiveTab] = useState<AdminPortalTab>('analytics');
  
  // Real-time Messages State
  const [messagesList, setMessagesList] = useState<UserMessage[]>([]);

  // 1. Uploader Form States
  const [upTitle, setUpTitle] = useState('');
  const [upCategory, setUpCategory] = useState<Category>('logo');
  const [upDesc, setUpDesc] = useState('');
  const [upTools, setUpTools] = useState('');
  const [upEmoji, setUpEmoji] = useState('');
  const [upPopular, setUpPopular] = useState(false);
  const [upImage, setUpImage] = useState<File | null>(null);
  const [previewSrc, setPreviewSrc] = useState('');
  const [upLoading, setUpLoading] = useState(false);

  // 2. Manage Portfolio List Table States
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'views' | 'likes'>('newest');

  // 3. Settings States
  const [setName, setSetName] = useState(settings.name);
  const [setStudio, setSetStudio] = useState(settings.studio);
  const [setWA, setSetWA] = useState(settings.wa);
  const [setLocation, setSetLocation] = useState(settings.location);
  const [setAvailable, setSetAvailable] = useState(settings.available);
  const [setSaving, setSetSaving] = useState(false);

  // Subscribe to real-time Messages updates
  useEffect(() => {
    if (!isOpen) return;
    const qMsg = query(collection(db, 'messages'), orderBy('timestamp', 'desc'));
    const unsub = onSnapshot(qMsg, (snap) => {
      const msgs = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as UserMessage));
      setMessagesList(msgs);
    }, () => {
      // Offline logs
    });
    return () => unsub();
  }, [isOpen]);

  if (!isOpen) return null;

  // Analytics helper calculations
  const totalLikes = portfolioData.reduce((acc, curr) => acc + (curr.likes || 0), 0);
  const totalViews = portfolioData.reduce((acc, curr) => acc + (curr.views || 0), 0);
  
  const sortedByViews = [...portfolioData].sort((a, b) => (b.views || 0) - (a.views || 0));
  const sortedByLikes = [...portfolioData].sort((a, b) => (b.likes || 0) - (a.likes || 0));

  const mostViewedItem = sortedByViews[0]?.title || '--';
  const mostLikedItem = sortedByLikes[0]?.title || '--';

  // Toggle Visibility Operational Function
  const handleToggleVisible = async (id: string, currentVal: boolean) => {
    try {
      await updateDocumentFields('portfolio', id, { visible: !currentVal });
      onShowToast(!currentVal ? '👁️ দেখানো হচ্ছে' : '🙈 লুকানো হয়েছে');
    } catch (err) {
      onShowToast('আপডেট করা ব্যর্থ হয়েছে', 'err');
    }
  };

  // Portfolio Document Deletion
  const handleDeleteProject = async (id: string) => {
    if (!confirm('এই project মুছে দেবেন?')) return;
    try {
      await deleteDocument('portfolio', id);
      onShowToast('🗑️ মুছে দেওয়া হয়েছে');
    } catch (err) {
      onShowToast('মুছে ফেলা ব্যর্থ হয়েছে', 'err');
    }
  };

  // Portfolio Document Content metadata prompts Editing
  const handleEditProject = async (item: PortfolioItem) => {
    const newTitle = prompt('Project Title:', item.title);
    if (newTitle === null) return; // Cancelled
    const newDesc = prompt('Description:', item.desc || '');
    const newTools = prompt('Tools Used:', item.tools || '');
    const markPop = confirm('Popular হিসেবে mark করবেন?');

    try {
      await updateDocumentFields('portfolio', item.id, {
        title: newTitle.trim() || item.title,
        desc: newDesc !== null ? newDesc.trim() : item.desc,
        tools: newTools !== null ? newTools.trim() : item.tools,
        popular: markPop
      });
      onShowToast('✅ Update হয়েছে!');
    } catch (err) {
      onShowToast('আপডেট করা ব্যর্থ হয়েছে', 'err');
    }
  };

  // Image parsing handler for Upload Form
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUpImage(file);

    const reader = new FileReader();
    reader.onload = (loadEvent) => {
      setPreviewSrc(loadEvent.target?.result as string || '');
    };
    reader.readAsDataURL(file);
  };

  // Upload Form Submission handler
  const handleUploadProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!upTitle.trim()) return onShowToast('প্রজেক্টের শিরোনাম দিন', 'err');

    setUpLoading(true);
    try {
      let imgUrl: string | null = null;
      if (upImage && previewSrc) {
        // Prepare storage references path
        const fileRef = ref(storage, `portfolio/${Date.now()}_${upImage.name}`);
        await uploadString(fileRef, previewSrc, 'data_url');
        imgUrl = await getDownloadURL(fileRef);
      }

      const defaultEmojis: Record<Category, string> = {
        logo: '🎯',
        banner: '🖼️',
        'business-card': '💼',
        'social-media': '📱',
        flyer: '📄'
      };

      const newItem = {
        title: upTitle.trim(),
        category: upCategory,
        emoji: upEmoji.trim() || defaultEmojis[upCategory] || '🎨',
        imgUrl,
        desc: upDesc.trim() || 'A stunning design project.',
        tools: upTools.trim() || 'Adobe Suite',
        views: 0,
        likes: 0,
        popular: upPopular,
        visible: true,
        createdAt: serverTimestamp()
      };

      await addDocument('portfolio', newItem);
      
      // Cleanup inputs
      setUpTitle('');
      setUpDesc('');
      setUpTools('');
      setUpEmoji('');
      setUpPopular(false);
      setUpImage(null);
      setPreviewSrc('');

      onShowToast('✅ Project upload হয়েছে!');
      setActiveTab('manage');
    } catch (err) {
      onShowToast('আপলোড করা সম্ভব হয়নি', 'err');
    } finally {
      setUpLoading(false);
    }
  };

  // Wipe messages collection
  const handleClearMessages = async () => {
    if (messagesList.length === 0) return onShowToast('কোনো মেসেজ নেই', 'err');
    if (!confirm('সব message মুছবেন?')) return;

    try {
      await Promise.all(messagesList.map(m => deleteDocument('messages', m.id!)));
      onShowToast('🗑️ Message মুছে গেছে');
    } catch (e) {
      onShowToast('মেসেজ মুছতে সমস্যা হয়েছে', 'err');
    }
  };

  // Delete individual Message Document
  const handleDeleteMessage = async (id: string) => {
    try {
      await deleteDocument('messages', id);
      onShowToast('🗑️ Message মুছে গেছে');
    } catch (err) {
      onShowToast('মুছে ফেলা ব্যর্থ হয়েছে', 'err');
    }
  };

  // Settings Save function
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!setName.trim() || !setStudio.trim() || !setWA.trim()) {
      return onShowToast('প্রয়োজনীয় ক্ষেত্রসমূহ পূরণ করুন', 'err');
    }

    setSaving(true);
    try {
      const updated = {
        name: setName.trim(),
        studio: setStudio.trim(),
        wa: setWA.trim(),
        location: setLocation.trim(),
        available: setAvailable
      };

      await setDoc(doc(db, 'settings', 'site'), updated);
      onUpdateSettings(updated);
      onShowToast('💾 Settings সেভ হয়েছে!');
    } catch (err) {
      onShowToast('সেটিংস সংরক্ষণ ব্যর্থ হয়েছে', 'err');
    } finally {
      setSaving(false);
    }
  };

  // Offline metadata exports matching specifications
  const handleExportJSON = () => {
    const data = { portfolio: portfolioData, exported_at: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const uRef = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = uRef;
    a.download = 'scs_portfolio_analytics.json';
    a.click();
    onShowToast('📥 Data export হয়েছে!');
  };

  // Manage List Sorting/Filtering helpers
  const filteredPort = portfolioData
    .filter(item => item.title.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'views') return (b.views || 0) - (a.views || 0);
      if (sortBy === 'likes') return (b.likes || 0) - (a.likes || 0);
      if (sortBy === 'oldest') return 1; // Native default ordered by timestamp
      return -1; // Newest
    });

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[8000] flex items-center justify-center p-4">
        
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
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ type: 'spring', damping: 26 }}
          className="relative w-full max-w-[960px] max-h-[92vh] overflow-y-auto rounded-[32px] glass-panel shadow-2xl z-10 text-left flex flex-col p-1"
        >
          {/* Main header block */}
          <div className="px-6 py-5 bg-white/5 border-b border-white/10 flex items-center justify-between">
            <h3 className="font-serif text-base sm:text-lg font-black text-white flex items-center gap-2">
              <span>⚙️ Admin Studio Controlboard</span>
              <span className="text-[10px] uppercase tracking-widest bg-indigo-500/10 text-indigo-300 px-2.5 py-0.5 rounded-full border border-indigo-500/20 font-bold select-none">
                SCS™ Backoffice
              </span>
            </h3>
            <button 
              onClick={onClose}
              className="w-8 h-8 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 hover:rotate-90 transition-all flex items-center justify-center text-white cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="p-6">
            {/* Horizontal Toggling Navigation bar */}
            <div className="flex gap-2 border-b border-white/10 mb-6 overflow-x-auto pb-px">
              {[
                { code: 'analytics', icon: <BarChart size={14} />, label: '📊 Analytics' },
                { code: 'upload', icon: <Upload size={14} />, label: '📤 Upload' },
                { code: 'manage', icon: <Folders size={14} />, label: '🗂️ Manage' },
                { code: 'messages', icon: <Mail size={14} />, label: '📨 Messages' },
                { code: 'settings', icon: <SettingsIcon size={14} />, label: '⚙️ Settings' }
              ].map((tab) => (
                <button
                  key={tab.code}
                  onClick={() => setActiveTab(tab.code as AdminPortalTab)}
                  className={`px-4 py-2.5 rounded-t-xl text-xs font-bold border-b-2 cursor-pointer transition-all flex items-center gap-1.5 focus:outline-none shrink-0 ${
                    activeTab === tab.code 
                      ? 'text-indigo-300 border-indigo-400 bg-white/5' 
                      : 'text-slate-500 border-transparent hover:text-slate-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* TAB 1: ANALYTICS */}
            {activeTab === 'analytics' && (
              <div className="flex flex-col gap-6 text-left">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-5 rounded-xl glass-panel">
                    <div className="font-serif text-2xl font-black text-indigo-300">{portfolioData.length}</div>
                    <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold mt-1">Total Designs</div>
                  </div>
                  <div className="p-5 rounded-xl glass-panel">
                    <div className="font-serif text-2xl font-black text-indigo-300">{totalLikes.toLocaleString()}</div>
                    <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold mt-1">Reactions/Likes</div>
                  </div>
                  <div className="p-5 rounded-xl glass-panel">
                    <div className="font-serif text-2xl font-black text-indigo-300">{totalViews.toLocaleString()}</div>
                    <div className="text-[10px] text-[#606080] uppercase tracking-wider font-bold mt-1">Views Aggregate</div>
                  </div>
                  <div className="p-5 rounded-xl glass-panel">
                    <div className="font-serif text-2xl font-black text-emerald-400">Live</div>
                    <div className="text-[10px] text-[#606080] uppercase tracking-wider font-bold mt-1">Firebase Cloud</div>
                  </div>
                </div>

                <div className="p-5 rounded-2xl glass-panel grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl border border-white/5 bg-slate-905/30">
                    <div className="text-[10px] font-mono text-slate-500 uppercase font-semibold">MOST VIEWED BRAND DESIGN</div>
                    <div className="text-sm font-bold text-[#F0F0FF] truncate mt-1">{mostViewedItem}</div>
                  </div>
                  <div className="p-4 rounded-xl border border-white/5 bg-slate-905/30">
                    <div className="text-[10px] font-mono text-slate-500 uppercase font-semibold">MOST LIKED CREATIVE BRAND</div>
                    <div className="text-sm font-bold text-[#FF4D6D] truncate mt-1">{mostLikedItem}</div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={handleExportJSON}
                    className="px-5 py-3 rounded-full border border-white/10 text-slate-300 bg-white/5 text-xs font-semibold hover:bg-white/10 transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <FileDown size={13} />
                    <span>Export Data (JSON)</span>
                  </button>
                </div>
              </div>
            )}

            {/* TAB 2: UPLOAD (PROJ CREATOR FORM) */}
            {activeTab === 'upload' && (
              <form onSubmit={handleUploadProject} className="flex flex-col gap-5 text-left">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-mono tracking-wider text-slate-400 uppercase mb-1.5 font-bold">
                      Project Title *
                    </label>
                    <input 
                      type="text"
                      value={upTitle}
                      onChange={(e) => setUpTitle(e.target.value)}
                      placeholder="e.g. Modern Coffee Brand Logo"
                      className="w-full px-4 py-3 rounded-xl text-[#F0F0FF] text-xs outline-none glass-input"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono tracking-wider text-slate-400 uppercase mb-1.5 font-bold">
                      Category *
                    </label>
                    <select 
                      value={upCategory}
                      onChange={(e) => setUpCategory(e.target.value as Category)}
                      className="w-full px-4 py-3 rounded-xl text-[#F0F0FF] text-xs outline-none cursor-pointer glass-input"
                    >
                      <option value="logo">Logo Design</option>
                      <option value="banner">Banner Design</option>
                      <option value="business-card">Business Card</option>
                      <option value="social-media">Social Media</option>
                      <option value="flyer">Flyer Design</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono tracking-wider text-slate-400 uppercase mb-1.5 font-bold">
                    Description
                  </label>
                  <textarea 
                    rows={2}
                    value={upDesc}
                    onChange={(e) => setUpDesc(e.target.value)}
                    placeholder="Project সম্পর্কে সংক্ষেপে লিখুন..."
                    className="w-full px-4 py-3 rounded-xl text-[#F0F0FF] text-xs outline-none glass-input"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-mono tracking-wider text-slate-400 uppercase mb-1.5 font-bold">
                      Tools Used
                    </label>
                    <input 
                      type="text"
                      value={upTools}
                      onChange={(e) => setUpTools(e.target.value)}
                      placeholder="e.g. Adobe Illustrator, Photoshop"
                      className="w-full px-4 py-3 rounded-xl text-[#F0F0FF] text-xs outline-none glass-input"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono tracking-wider text-slate-400 uppercase mb-1.5 font-bold">
                      Emoji placeholder
                    </label>
                    <input 
                      type="text"
                      value={upEmoji}
                      onChange={(e) => setUpEmoji(e.target.value)}
                      placeholder="e.g. ☕ 🚀 💼 📱"
                      className="w-full px-4 py-3 rounded-xl text-[#F0F0FF] text-xs outline-none glass-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono tracking-wider text-slate-400 uppercase mb-1.5 font-bold">
                    Image File Upload
                  </label>
                  <input 
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="w-full px-4 py-2.5 rounded-xl text-slate-400 text-xs outline-none glass-input file:mr-4 file:py-1.5 file:px-3 file:rounded-lg file:border-none file:bg-indigo-500/10 file:text-indigo-300 file:text-xs file:font-semibold hover:file:bg-indigo-500/20"
                  />
                </div>

                {previewSrc && (
                  <div>
                    <div className="text-[10px] text-slate-500 font-mono uppercase mb-1.5 font-bold">Image Preview:</div>
                    <img 
                      src={previewSrc} 
                      alt="uploaded preview item" 
                      className="w-[120px] aspect-[4/3] object-cover rounded-xl border border-white/10 shadow"
                    />
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <input 
                    type="checkbox"
                    id="popToggle"
                    checked={upPopular}
                    onChange={(e) => setUpPopular(e.target.checked)}
                    className="w-4 h-4 rounded border-white/10 accent-indigo-500 cursor-pointer"
                  />
                  <label htmlFor="popToggle" className="text-xs text-slate-400 select-none cursor-pointer">
                    🔥 Popular হিসেবে mark করুন
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={upLoading}
                  className="w-full justify-center md:py-3.5 py-3 rounded-xl border-none bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold hover:shadow-lg transition-all cursor-pointer flex items-center justify-center"
                >
                  <span>{upLoading ? 'Uploading...' : '📤 Portfolio-তে Upload করুন'}</span>
                </button>
              </form>
            )}

            {/* TAB 3: MANAGE (PORTFOLIO LIST TABLE) */}
            {activeTab === 'manage' && (
              <div className="text-left flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="text-xs text-slate-400">
                    Total: <strong className="text-indigo-300">{filteredPort.length}</strong> listings
                  </div>
                  
                  {/* Sorting & Search */}
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <div className="relative">
                      <Search size={13} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                      <input 
                        type="text"
                        placeholder="🔍 Search projs..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9 pr-4 py-2 text-xs rounded-xl outline-none transition-all w-[180px] glass-input"
                      />
                    </div>

                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as any)}
                      className="px-3.5 py-2 text-xs rounded-xl outline-none cursor-pointer glass-input"
                    >
                      <option value="newest">Newest first</option>
                      <option value="oldest">Oldest first</option>
                      <option value="views">Most Viewed</option>
                      <option value="likes">Most Liked</option>
                    </select>
                  </div>
                </div>

                {/* Database Table representational lists */}
                <div className="overflow-x-auto rounded-2xl glass-panel">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 bg-slate-950/40 font-mono text-[10px] tracking-wider text-slate-400 uppercase select-none">
                        <th className="p-4">Thumb</th>
                        <th className="p-4">Title</th>
                        <th className="p-4">Category</th>
                        <th className="p-4">Views</th>
                        <th className="p-4">Likes</th>
                        <th className="p-4">Status</th>
                        <th className="p-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredPort.map((item) => (
                        <tr key={item.id} className="border-b border-white/5 hover:bg-white/5 transition-all">
                          <td className="p-4">
                            {item.imgUrl ? (
                              <img 
                                src={item.imgUrl} 
                                alt={item.title} 
                                className="w-9 h-9 object-cover rounded-md border border-white/10"
                                referrerPolicy="no-referrer"
                              />
                            ) : (
                              <div className="w-9 h-9 rounded-md bg-white/5 flex items-center justify-center text-lg select-none">
                                {item.emoji || '🎨'}
                              </div>
                            )}
                          </td>
                          <td className="p-4 text-xs font-bold text-[#F0F0FF] max-w-[160px] truncate">
                            {item.title}
                          </td>
                          <td className="p-4 text-[10px] font-semibold text-indigo-400 uppercase">
                            {item.category}
                          </td>
                          <td className="p-4 text-xs font-mono text-slate-400">
                            {item.views || 0}
                          </td>
                          <td className="p-4 text-xs font-mono text-slate-400">
                            {item.likes || 0}
                          </td>
                          <td className="p-4 text-xs">
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                              item.visible 
                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                                : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                            }`}>
                              {item.visible ? 'দেখা যাচ্ছে' : 'লুকানো'}
                            </span>
                          </td>
                          <td className="p-4">
                            <div className="flex gap-2">
                              <button 
                                onClick={() => handleEditProject(item)}
                                className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 text-orange-400 flex items-center justify-center hover:bg-orange-500/20 transition-all cursor-pointer"
                                title="Edit specs"
                              >
                                <Edit size={12} />
                              </button>
                              <button 
                                onClick={() => handleToggleVisible(item.id, item.visible)}
                                className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 flex items-center justify-center hover:bg-indigo-500/20 transition-all cursor-pointer"
                                title="Toggle visibility"
                              >
                                {item.visible ? <EyeOff size={12} /> : <Eye size={12} />}
                              </button>
                              <button 
                                onClick={() => handleDeleteProject(item.id)}
                                className="w-8 h-8 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center hover:bg-rose-500/20 transition-all cursor-pointer"
                                title="Wipe out listing"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {filteredPort.length === 0 && (
                        <tr>
                          <td colSpan={7} className="text-center p-8 text-slate-500 text-xs">
                            কোনো প্রজেক্ট পাওয়া যায়নি।
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 4: LIVE USER INQUIRIES MESSAGES */}
            {activeTab === 'messages' && (
              <div className="text-left flex flex-col gap-4">
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1.5 select-none">
                    <span>📨 User Inquiries logs</span>
                    <span className="text-[10px] bg-indigo-500/10 text-indigo-300 px-2 rounded-full border border-indigo-500/15">
                      {messagesList.length}
                    </span>
                  </h4>
                  <button 
                    onClick={handleClearMessages}
                    className="px-4 py-2 rounded-xl bg-rose-500/10 border border-rose-500/15 text-rose-400 hover:bg-rose-500/25 transition-all text-xs font-semibold cursor-pointer"
                  >
                    Wipe Database Logs
                  </button>
                </div>

                <div className="flex flex-col gap-3 max-h-[50vh] overflow-y-auto pr-1">
                  {messagesList.map((m) => (
                    <div key={m.id} className="p-4 rounded-xl glass-panel text-xs">
                      <div className="flex items-start justify-between flex-wrap gap-2 mb-2 select-all">
                        <div>
                          <strong className="text-indigo-300 text-sm">{m.name}</strong>
                          {m.email && m.email !== 'N/A' && (
                            <span className="text-[10px] text-slate-500 block mt-0.5 font-mono">{m.email}</span>
                          )}
                          {m.userEmail && (
                            <span className="text-[10px] text-indigo-400 block font-mono">sender_acc: {m.userEmail}</span>
                          )}
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-slate-500 font-mono text-[9px] uppercase tracking-wider">{m.time}</span>
                          <button 
                            onClick={() => handleDeleteMessage(m.id!)}
                            className="text-rose-400 bg-rose-500/5 hover:bg-rose-500/20 border border-rose-500/10 w-7 h-7 rounded flex items-center justify-center cursor-pointer transition-colors text-xs"
                            title="Delete entry log"
                          >
                            🗑️
                          </button>
                        </div>
                      </div>
                      
                      <p className="text-slate-300 bg-slate-950/45 p-3 rounded-lg leading-relaxed whitespace-pre-line text-xs">
                        {m.msg}
                      </p>
                      
                      <div className="mt-2.5">
                        <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/15 text-[9px] text-indigo-300 font-semibold uppercase tracking-wider">
                          Service: {m.service || 'General'}
                        </span>
                      </div>
                    </div>
                  ))}
                  {messagesList.length === 0 && (
                    <div className="text-center py-20 text-slate-500">
                      <div className="text-3xl mb-2 select-none">📭</div>
                      <p className="text-xs">কোনো message বা Inquiry নেই</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 5: SYSTEM AND PORTFOLIO CONTACTS SETTINGS */}
            {activeTab === 'settings' && (
              <form onSubmit={handleSaveSettings} className="flex flex-col gap-5 text-left">
                <div className="border-b border-white/5 pb-3">
                  <h4 className="text-xs font-bold text-indigo-300 uppercase tracking-widest flex items-center gap-1.5 select-none">
                    <span>👤 Dynamic Branding profile</span>
                  </h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-mono tracking-wider text-slate-400 uppercase mb-1.5 font-bold">
                      Designer Name
                    </label>
                    <input 
                      type="text"
                      value={setName}
                      onChange={(e) => setSetName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl text-[#F0F0FF] text-xs outline-none glass-input"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono tracking-wider text-slate-400 uppercase mb-1.5 font-bold">
                      Studio Name
                    </label>
                    <input 
                      type="text"
                      value={setStudio}
                      onChange={(e) => setSetStudio(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl text-[#F0F0FF] text-xs outline-none glass-input"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-mono tracking-wider text-slate-400 uppercase mb-1.5 font-bold">
                      WhatsApp Number (full format, no spacer)
                    </label>
                    <input 
                      type="text"
                      value={setWA}
                      onChange={(e) => setSetWA(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl text-[#F0F0FF] text-xs outline-none font-mono glass-input"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono tracking-wider text-slate-400 uppercase mb-1.5 font-bold">
                      Location / Region
                    </label>
                    <input 
                      type="text"
                      value={setLocation}
                      onChange={(e) => setSetLocation(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl text-[#F0F0FF] text-xs outline-none glass-input"
                    />
                  </div>
                </div>

                <div className="border-b border-white/5 pb-3 mt-4">
                  <h4 className="text-xs font-bold text-indigo-300 uppercase tracking-widest flex items-center gap-1.5 select-none font-sans">
                    <span>🔔 Freelancing Status Badge</span>
                  </h4>
                </div>

                <div className="flex items-center gap-3 p-4 rounded-xl glass-panel">
                  <input 
                    type="checkbox"
                    id="setAvailToggle"
                    checked={setAvailable}
                    onChange={(e) => setSetAvailable(e.target.checked)}
                    className="w-4.5 h-4.5 rounded border-white/10 accent-indigo-500 cursor-pointer"
                  />
                  <label htmlFor="setAvailToggle" className="text-xs text-slate-400 select-none cursor-pointer font-bold">
                    "Available for Freelance Work" badge দেখান
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={setSaving}
                  className="w-full justify-center md:py-3.5 py-3 rounded-xl border-none bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold hover:shadow-lg transition-all cursor-pointer mt-4 flex items-center justify-center"
                >
                  <span>{setSaving ? 'সংরক্ষণ করা হচ্ছে...' : '💾 Settings সেভ করুন'}</span>
                </button>
              </form>
            )}

          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
