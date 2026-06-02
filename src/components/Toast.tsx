import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ToastState } from '../types';

interface ToastProps {
  toast: ToastState;
  onClose: () => void;
}

export default function Toast({ toast, onClose }: ToastProps) {
  useEffect(() => {
    if (toast.visible) {
      const timer = setTimeout(() => {
        onClose();
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [toast.visible, onClose]);

  return (
    <AnimatePresence>
      {toast.visible && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className={`fixed bottom-8 right-6 z-[9500] px-5 py-3 rounded-xl shadow-2xl backdrop-blur-md max-w-sm border ${
            toast.type === 'ok' 
              ? 'border-emerald-500/40 bg-[#12121E]/95 text-emerald-400' 
              : 'border-rose-500/40 bg-[#12121E]/95 text-rose-400'
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="text-lg">
              {toast.type === 'ok' ? '✅' : '❌'}
            </span>
            <p className="text-sm font-medium tracking-wide">
              {toast.message}
            </p>
            <button 
              onClick={onClose}
              className="text-[#606080] hover:text-[#F0F0FF] transition-colors ml-2 cursor-pointer"
            >
              ✕
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
