import React, { useState, useEffect } from 'react';
import { 
  Navbar, 
  Hero, 
  About, 
  Services, 
  Portfolio, 
  Popular, 
  Stats, 
  Testimonials, 
  Contact, 
  Footer,
  BackgroundOrbs,
  Toast,
  AuthModal,
  ProjectModal,
  OrderPopup,
  UserPanel,
  AdminPortal
} from './components';

import { 
  auth, 
  db, 
  ADMIN_EMAIL, 
  WA_NUM, 
  onAuthStateChanged, 
  onSnapshot, 
  collection, 
  query, 
  orderBy, 
  addDocument, 
  writeDocument, 
  fetchDocument,
  updateDocumentFields,
  testConnection
} from './firebase';

import { PortfolioItem, StudioSettings, ToastState, ToastType } from './types';

const defaultPortfolio = [
  { title: 'Minimal Coffee Brand Logo', category: 'logo', emoji: '☕', desc: 'A clean, minimal logo for a premium coffee brand.', tools: 'Adobe Illustrator', views: 412, likes: 87, popular: true, visible: true },
  { title: 'Fashion Brand Identity', category: 'logo', emoji: '👗', desc: 'Elegant fashion brand logo with custom typography.', tools: 'Adobe Illustrator', views: 389, likes: 74, popular: true, visible: true },
  { title: 'Tech Startup Banner', category: 'banner', emoji: '🚀', desc: 'Modern web banner for a SaaS startup.', tools: 'Adobe Photoshop', views: 278, likes: 45, popular: false, visible: true },
  { title: 'Event Flyer Design', category: 'flyer', emoji: '🎉', desc: 'Eye-catching event flyer with gradient accents.', tools: 'Adobe Photoshop', views: 198, likes: 52, popular: false, visible: true },
  { title: 'Premium Business Card', category: 'business-card', emoji: '💼', desc: 'Luxury black & gold business card.', tools: 'Adobe Illustrator', views: 341, likes: 93, popular: true, visible: true },
  { title: 'Instagram Post Set', category: 'social-media', emoji: '📱', desc: 'Cohesive 9-post Instagram feed design.', tools: 'Adobe Illustrator + Photoshop', views: 521, likes: 118, popular: true, visible: true },
  { title: 'Restaurant Logo & Brand', category: 'logo', emoji: '🍽️', desc: 'Warm, inviting restaurant logo.', tools: 'Adobe Illustrator', views: 287, likes: 61, popular: false, visible: true },
  { title: 'YouTube Channel Art', category: 'banner', emoji: '🎬', desc: 'Custom YouTube channel banner for a tech channel.', tools: 'Adobe Photoshop', views: 193, likes: 38, popular: false, visible: true }
];

export default function App() {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [portfolioData, setPortfolioData] = useState<PortfolioItem[]>([]);
  const [likedItems, setLikedItems] = useState<Set<string>>(new Set());
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Settings
  const [settings, setSettings] = useState<StudioSettings>({
    name: 'Sanowar',
    studio: 'Sanowar Creative Studio',
    wa: WA_NUM,
    location: 'Bangladesh',
    available: true
  });

  // Modal Toggles
  const [activeProject, setActiveProject] = useState<PortfolioItem | null>(null);
  const [authModalTab, setAuthModalTab] = useState<'login' | 'signup' | null>(null);
  const [isHireOpen, setIsHireOpen] = useState(false);
  const [isUserPanelOpen, setIsUserPanelOpen] = useState(false);
  const [isAdminPortalOpen, setIsAdminPortalOpen] = useState(false);

  // Toast Notifier
  const [toast, setToast] = useState<ToastState>({
    message: '',
    type: 'ok',
    visible: false
  });

  const showToast = (message: string, type: ToastType = 'ok') => {
    setToast({ message, type, visible: true });
  };

  useEffect(() => {
    // 1. Connection check
    testConnection();

    // 2. Auth onAuthStateChanged
    const unsubAuth = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        const checkAdmin = user.email === ADMIN_EMAIL;
        setIsAdmin(checkAdmin);
        
        // Load User private Bookmark / Reactions
        if (!checkAdmin) {
          try {
            const snap = await fetchDocument(`users/${user.uid}/data`, 'liked');
            if (snap?.exists()) {
              setLikedItems(new Set(snap.data()?.items || []));
            } else {
              setLikedItems(new Set());
            }
          } catch(e) {
            setLikedItems(new Set());
          }
        }
      } else {
        setIsAdmin(false);
        setLikedItems(new Set());
      }
    });

    // 3. Subscribe Portfolio documents
    const qPortfolio = query(collection(db, 'portfolio'), orderBy('createdAt', 'desc'));
    const unsubPortfolio = onSnapshot(qPortfolio, (snap) => {
      if (snap.empty) {
        // DB empty - Seeding portfolio archive defaults
        defaultPortfolio.forEach(async (item) => {
          try {
            await addDocument('portfolio', {
              ...item,
              createdAt: new Date()
            });
          } catch(e) {}
        });
        return;
      }
      const data = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as PortfolioItem));
      setPortfolioData(data);
    }, (err) => {
      // Fallback local list mock if permissions fail or workspace is offline
      setPortfolioData(defaultPortfolio.map((item, id) => ({
        ...item,
        id: `offline_mock_${id}`,
        createdAt: new Date()
      })));
    });

    // 4. Load site configurations settings
    fetchDocument('settings', 'site').then((snap) => {
      if (snap?.exists()) {
        setSettings(snap.data() as StudioSettings);
      }
    }).catch(() => {
      // Offline fallback
    });

    // 5. Scroll triggers
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      unsubAuth();
      unsubPortfolio();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };

  const handleToggleLike = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (!currentUser) {
      showToast('❤️ Like দিতে আগে Login করুন', 'err');
      setAuthModalTab('login');
      return;
    }
    if (isAdmin) {
      showToast('Admin like করতে পারবে না', 'err');
      return;
    }

    const item = portfolioData.find(i => i.id === id);
    if (!item) return;

    const wasLiked = likedItems.has(id);
    const updatedLikes = new Set(likedItems);

    try {
      if (wasLiked) {
        updatedLikes.delete(id);
        await updateDocumentFields('portfolio', id, { likes: Math.max(0, (item.likes || 0) - 1) });
        showToast('💔 Reaction সরানো হয়েছে');
      } else {
        updatedLikes.add(id);
        await updateDocumentFields('portfolio', id, { likes: (item.likes || 0) + 1 });
        showToast('❤️ Reaction দেওয়া হয়েছে!');
      }
      setLikedItems(updatedLikes);
      await writeDocument(`users/${currentUser.uid}/data`, 'liked', { items: Array.from(updatedLikes) });
    } catch(err) {
      setLikedItems(updatedLikes);
    }
  };

  const handleOpenProject = async (item: PortfolioItem) => {
    setActiveProject(item);
    try {
      await updateDocumentFields('portfolio', item.id, { views: (item.views || 0) + 1 });
    } catch(err) {}
  };

  return (
    <div className="relative min-h-screen text-[#F0F0FF]">
      
      {/* Dynamic Animated background orbs grid */}
      <BackgroundOrbs />

      {/* Primary header navbar */}
      <Navbar 
        currentUser={currentUser}
        isAdmin={isAdmin}
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenAuth={(tab) => setAuthModalTab(tab)}
        onOpenPanel={() => setIsUserPanelOpen(true)}
        onOpenAdmin={() => setIsAdminPortalOpen(true)}
      />

      {/* Main sections layouts */}
      <main className="relative z-10">
        <Hero onOpenHire={() => setIsHireOpen(true)} settings={settings} />
        <About />
        <Services onOpenHire={() => setIsHireOpen(true)} />
        <Portfolio 
          portfolioData={portfolioData}
          likedItems={likedItems}
          onToggleLike={handleToggleLike}
          onOpenProject={handleOpenProject}
        />
        <Popular 
          portfolioData={portfolioData}
          likedItems={likedItems}
          onToggleLike={handleToggleLike}
          onOpenProject={handleOpenProject}
        />
        <Stats />
        <Testimonials />
        <Contact onShowToast={showToast} />
      </main>

      {/* Footer layout */}
      <Footer onOpenAuth={(tab) => setAuthModalTab(tab)} />

      {/* Floating Widgets */}
      <div className="fixed bottom-6 right-6 z-[3000] flex flex-col items-end gap-3 pointer-events-none group">
        <div className="bg-[#12121E] border border-purple-500/15 rounded-xl px-4 py-2 text-xs font-semibold text-[#A0A0C0] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-auto">
          💬 WhatsApp-এ Order করুন
        </div>
        <a 
          href={`https://wa.me/${settings.wa}?text=Hi%2520Sanowar!%2520I%2520want%2520to%2520order%2520a%2520design.`}
          target="_blank" 
          rel="noreferrer"
          className="w-14 h-14 rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] shadow-2xl flex items-center justify-center text-2xl hover:scale-110 pointer-events-auto transition-transform animate-pulse"
        >
          💬
        </a>
      </div>

      {showScrollTop && (
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 left-6 w-11 h-11 rounded-full bg-[#12121E] border border-purple-500/15 hover:bg-[#7B2FBE] hover:border-transparent text-[#F0F0FF] flex items-center justify-center cursor-pointer transition-all hover:scale-105 shadow z-[3000]"
        >
          ↑
        </button>
      )}

      {/* Dynamic Modals overlays */}
      <Toast toast={toast} onClose={() => setToast((prev) => ({ ...prev, visible: false }))} />

      <AuthModal 
        isOpen={authModalTab !== null}
        initialTab={authModalTab || 'login'}
        onClose={() => setAuthModalTab(null)}
        onShowToast={showToast}
      />

      <ProjectModal 
        item={activeProject}
        liked={activeProject ? likedItems.has(activeProject.id) : false}
        onClose={() => setActiveProject(null)}
        onToggleLike={handleToggleLike}
      />

      <OrderPopup isOpen={isHireOpen} onClose={() => setIsHireOpen(false)} />

      {currentUser && (
        <UserPanel 
          isOpen={isUserPanelOpen}
          currentUser={currentUser}
          portfolioData={portfolioData}
          likedItems={likedItems}
          onClose={() => setIsUserPanelOpen(false)}
          onShowToast={showToast}
          onOpenProject={handleOpenProject}
        />
      )}

      {currentUser && isAdmin && (
        <AdminPortal 
          isOpen={isAdminPortalOpen}
          portfolioData={portfolioData}
          settings={settings}
          onUpdateSettings={(newSettings) => setSettings(newSettings)}
          onClose={() => setIsAdminPortalOpen(false)}
          onShowToast={showToast}
        />
      )}

    </div>
  );
}
