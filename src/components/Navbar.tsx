import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, LogIn, User, Settings } from 'lucide-react';

interface NavbarProps {
  currentUser: any;
  isAdmin: boolean;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  onOpenAuth: (tab: 'login' | 'signup') => void;
  onOpenPanel: () => void;
  onOpenAdmin: () => void;
}

export default function Navbar({
  currentUser,
  isAdmin,
  theme,
  toggleTheme,
  onOpenAuth,
  onOpenPanel,
  onOpenAdmin
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <nav id="navbar" className={`fixed top-0 left-0 right-0 z-[1000] px-6 py-4 md:px-12 flex items-center justify-between transition-all duration-300 ${
        scrolled 
          ? 'bg-slate-900/80 backdrop-blur-md shadow-lg border-b border-white/10 py-3' 
          : 'bg-transparent border-b border-transparent'
      }`}>
        {/* Brand Logotype */}
        <a href="#home" className="font-serif text-xl sm:text-2xl font-black bg-gradient-to-r from-indigo-300 to-purple-400 bg-clip-text text-transparent hover:opacity-90 transition-opacity">
          SCS™
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {['Home', 'About', 'Services', 'Portfolio', 'Reviews', 'Contact'].map((section) => (
            <li key={section}>
              <a 
                href={`#${section.toLowerCase()}`}
                className="text-[13px] font-medium tracking-wider text-slate-400 hover:text-indigo-300 transition-all relative group uppercase"
              >
                {section}
                <span className="absolute bottom-[-4px] left-0 w-0 h-[1.5px] bg-gradient-to-r from-indigo-400 to-purple-500 group-hover:w-full transition-all duration-300" />
              </a>
            </li>
          ))}
        </ul>

        {/* Global Nav Actions */}
        <div className="flex items-center gap-3">
          {/* Theme switcher */}
          <button 
            onClick={toggleTheme}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-indigo-300 hover:text-indigo-400 transition-colors cursor-pointer"
            title="Toggle color theme"
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          {/* Conditional authorization triggers */}
          {!currentUser ? (
            <button 
              onClick={() => onOpenAuth('login')}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white hover:shadow-lg hover:shadow-indigo-500/40 hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <LogIn size={13} />
              <span>Login</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button 
                onClick={onOpenPanel}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-white/5 border border-white/10 text-[#F0F0FF] hover:bg-white/10 transition-all cursor-pointer"
              >
                <User size={13} />
                <span className="max-w-[70px] truncate">
                  {currentUser.displayName || currentUser.email.split('@')[0]}
                </span>
              </button>

              {isAdmin && (
                <button 
                  onClick={onOpenAdmin}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white hover:shadow-lg hover:shadow-indigo-500/30 hover:-translate-y-0.5 transition-all cursor-pointer"
                  title="Admin Dashboard"
                >
                  <Settings size={13} />
                  <span className="hidden lg:inline">Admin</span>
                </button>
              )}
            </div>
          )}

          {/* Hamburger (Mobile Toggle) */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-10 h-10 rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-[#F0F0FF] cursor-pointer"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div className={`fixed inset-0 bg-slate-950/95 backdrop-blur-xl z-[999] flex flex-col items-center justify-center gap-8 transition-all duration-500 ${
        mobileMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
      }`}>
        <button 
          onClick={closeMenu}
          className="absolute top-5 right-6 w-11 h-11 rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-[#F0F0FF] cursor-pointer"
        >
          <X size={24} />
        </button>

        {['Home', 'About', 'Services', 'Portfolio', 'Reviews', 'Contact'].map((section) => (
          <a 
            key={section}
            href={`#${section.toLowerCase()}`}
            onClick={closeMenu}
            className="font-serif text-2xl font-bold text-[#F0F0FF] hover:text-indigo-400 transition-colors"
          >
            {section}
          </a>
        ))}

        <div className="mt-4 flex flex-col gap-3 w-[200px]">
          {!currentUser ? (
            <button 
              onClick={() => { onOpenAuth('login'); closeMenu(); }}
              className="w-full justify-center inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer"
            >
              <LogIn size={15} />
              <span>Login / Register</span>
            </button>
          ) : (
            <>
              <button 
                onClick={() => { onOpenPanel(); closeMenu(); }}
                className="w-full justify-center inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold bg-white/5 border border-white/10 text-[#F0F0FF] cursor-pointer"
              >
                <User size={15} />
                <span>My Panel</span>
              </button>
              {isAdmin && (
                <button 
                  onClick={() => { onOpenAdmin(); closeMenu(); }}
                  className="w-full justify-center inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer"
                >
                  <Settings size={15} />
                  <span>Admin Portal</span>
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}
