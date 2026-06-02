import { motion, AnimatePresence } from 'motion/react';
import { WA_NUM } from '../firebase';

interface OrderPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function OrderPopup({ isOpen, onClose }: OrderPopupProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[6000] flex items-center justify-center p-4">
          
          {/* Backdrop elements blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0f172a]/80 backdrop-blur-md"
          />

          {/* Dialog Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.93 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.93 }}
            className="relative w-full max-w-[440px] p-8 rounded-[40px] glass-panel shadow-2xl z-10 text-center"
          >
            <div className="text-4xl mb-4 select-none animate-bounce">
              🎯
            </div>
            
            <h3 className="font-serif text-xl sm:text-2xl font-black text-[#F0F0FF] mb-2">
              চলুন একসাথে তৈরি করি!
            </h3>
            
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-8">
              আপনার idea-কে reality তে রূপ দিতে ready! ২ ঘণ্টার মধ্যে reply দেওয়া হয়।
            </p>

            <div className="flex flex-col gap-3">
              <a 
                href={`https://wa.me/${WA_NUM}?text=Hi%2520Sanowar!%2520I%2520want%2520to%2520order%2520a%2520design.`}
                target="_blank"
                rel="noreferrer"
                onClick={onClose}
                className="w-full justify-center py-3.5 rounded-xl border-none bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white text-xs font-bold hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>💬 WhatsApp-এ Message করুন</span>
              </a>

              <a 
                href="#contact"
                onClick={onClose}
                className="w-full justify-center py-3.5 rounded-xl border-none bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold hover:shadow-lg transition-all flex items-center justify-center gap-1.5"
              >
                <span>📧 Contact Form</span>
              </a>

              <button 
                onClick={onClose}
                className="w-full py-3 rounded-xl border border-white/10 bg-white/5 text-slate-300 text-xs font-semibold hover:text-[#F0F0FF] cursor-pointer"
              >
                পরে করব
              </button>
            </div>
          </motion.div>

        </div>
      )}
    </AnimatePresence>
  );
}
