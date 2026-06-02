import { WA_NUM } from '../firebase';

interface FooterProps {
  onOpenAuth: (tab: 'login' | 'signup') => void;
}

export default function Footer({ onOpenAuth }: FooterProps) {
  return (
    <footer className="relative bg-[#0E0E1A] border-t border-purple-500/10 pt-20 pb-8 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 mb-16 items-start text-left">
          
          {/* Column 1: Brand description and social indicators */}
          <div>
            <span className="font-serif text-2xl font-black bg-gradient-to-r from-[#D4AF37] to-[#9B4FDE] bg-clip-text text-transparent mb-4 inline-block select-none">
              SCS™
            </span>
            <p className="text-xs leading-relaxed text-[#A0A0C0] max-w-xs mb-6 font-medium">
              Professional Freelance Graphic Designer crafting stunning visual identities using Adobe Illustrator & Photoshop.
            </p>
            <div className="flex gap-2">
              <a 
                href={`https://wa.me/${WA_NUM}`} 
                target="_blank" 
                rel="noreferrer" 
                className="w-9 h-9 rounded-xl border border-purple-500/10 bg-[#12121E] hover:bg-gradient-to-br hover:from-[#7B2FBE] hover:to-[#D4AF37] hover:border-transparent hover:text-white flex items-center justify-center text-xs text-[#A0A0C0] transition-all hover:-translate-y-1"
                title="WhatsApp Direct Contact"
              >
                💬
              </a>
              <span className="w-9 h-9 rounded-xl border border-purple-500/10 bg-[#12121E] hover:bg-gradient-to-br hover:from-[#7B2FBE] hover:to-[#D4AF37] hover:border-transparent hover:text-white flex items-center justify-center text-xs text-[#A0A0C0] transition-all hover:-translate-y-1 cursor-pointer">
                📘
              </span>
              <span className="w-9 h-9 rounded-xl border border-purple-500/10 bg-[#12121E] hover:bg-gradient-to-br hover:from-[#7B2FBE] hover:to-[#D4AF37] hover:border-transparent hover:text-white flex items-center justify-center text-xs text-[#A0A0C0] transition-all hover:-translate-y-1 cursor-pointer">
                📸
              </span>
              <span className="w-9 h-9 rounded-xl border border-purple-500/10 bg-[#12121E] hover:bg-gradient-to-br hover:from-[#7B2FBE] hover:to-[#D4AF37] hover:border-transparent hover:text-white flex items-center justify-center text-xs text-[#A0A0C0] transition-all hover:-translate-y-1 cursor-pointer">
                🔗
              </span>
            </div>
          </div>

          {/* Column 2: Quick navigation */}
          <div>
            <h4 className="text-[11px] font-mono tracking-widest text-[#D4AF37] uppercase mb-5 font-bold">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3">
              {['Home', 'About', 'Services', 'Portfolio', 'Contact'].map((item) => (
                <li key={item}>
                  <a 
                    href={`#${item.toLowerCase()}`}
                    className="text-xs text-[#A0A0C0] hover:text-[#F0F0FF] transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Professional design specs */}
          <div>
            <h4 className="text-[11px] font-mono tracking-widest text-[#D4AF37] uppercase mb-5 font-bold">
              Services
            </h4>
            <ul className="flex flex-col gap-3">
              {['Logo Design', 'Social Media', 'Business Card', 'Flyer Design', 'Banner Design'].map((svc) => (
                <li key={svc}>
                  <a 
                    href="#services"
                    className="text-xs text-[#A0A0C0] hover:text-[#F0F0FF] transition-colors"
                  >
                    {svc}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Account access list elements */}
          <div>
            <h4 className="text-[11px] font-mono tracking-widest text-[#D4AF37] uppercase mb-5 font-bold">
              Account
            </h4>
            <ul className="flex flex-col gap-3">
              <li>
                <button 
                  onClick={() => onOpenAuth('login')}
                  className="text-xs text-[#A0A0C0] hover:text-[#F0F0FF] transition-colors bg-transparent border-none p-0 cursor-pointer text-left focus:outline-none"
                >
                  🔑 Login
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onOpenAuth('signup')}
                  className="text-xs text-[#A0A0C0] hover:text-[#F0F0FF] transition-colors bg-transparent border-none p-0 cursor-pointer text-left focus:outline-none"
                >
                  ✨ Register Account
                </button>
              </li>
              <li className="text-xs text-[#A0A0C0]">
                📱 +880 1409-583781
              </li>
              <li className="text-xs text-[#A0A0C0]">
                📍 Bangladesh 🇧🇩
              </li>
            </ul>
          </div>

        </div>

        {/* Global base bar metadata */}
        <div className="pt-8 border-t border-purple-500/10 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] sm:text-xs text-[#606080] font-medium">
          <div>
            © 2026 <strong>Sanowar Creative Studio</strong> · Freelance Graphic Designer · Adobe Expert
          </div>
          <div>
            Made with ❤️ in Bangladesh · <a href={`https://wa.me/${WA_NUM}`} target="_blank" rel="noreferrer" className="text-[#D4AF37] hover:underline hover:text-[#F0D060]">WhatsApp: 01409583781</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
