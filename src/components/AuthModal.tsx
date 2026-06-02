import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LogIn, UserPlus, X, Mail, Lock, User as UserIcon } from 'lucide-react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  updateProfile, 
  auth, 
  db,
  WA_NUM
} from '../firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { AuthTab } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  initialTab?: AuthTab;
  onClose: () => void;
  onShowToast: (msg: string, type?: 'ok' | 'err') => void;
}

export default function AuthModal({
  isOpen,
  initialTab = 'login',
  onClose,
  onShowToast
}: AuthModalProps) {
  const [activeTab, setActiveTab] = useState<AuthTab>(initialTab);
  
  // Login States
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  
  // Register States
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPass, setRegPass] = useState('');
  const [regConfirm, setRegConfirm] = useState('');

  // Operational states
  const [loading, setLoading] = useState(false);
  const [errorText, setErrorText] = useState('');

  const clearStates = () => {
    setLoginEmail('');
    setLoginPass('');
    setRegName('');
    setRegEmail('');
    setRegPass('');
    setRegConfirm('');
    setErrorText('');
  };

  const getAuthErrorMsg = (code: string) => {
    switch (code) {
      case 'auth/email-already-in-use': return 'এই Email ইতিমধ্যে ব্যবহার হচ্ছে';
      case 'auth/invalid-email': return 'সঠিক Email দিন';
      case 'auth/wrong-password': return 'Password ভুল হয়েছে';
      case 'auth/user-not-found': return 'এই Email দিয়ে কোনো একাউন্ট নেই';
      case 'auth/weak-password': return 'Password কমপক্ষে ৬ অক্ষর হতে হবে';
      case 'auth/invalid-credential': return 'Email বা Password ভুল হয়েছে';
      case 'auth/too-many-requests': return 'অনেকবার চেষ্টা করেছেন। কিছুক্ষণ পর আবার চেষ্টা করুন';
      default: return 'কিছু সমস্যা হয়েছে। আবার চেষ্টা করুন।';
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText('');
    
    if (!loginEmail.trim() || !loginPass) {
      setErrorText('Email ও Password দিন');
      return;
    }

    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, loginEmail.trim(), loginPass);
      onShowToast('👋 সফলভাবে লগইন হয়েছে!');
      onClose();
      clearStates();
    } catch (err: any) {
      setErrorText(getAuthErrorMsg(err?.code));
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText('');

    if (!regName.trim()) return setErrorText('নাম লিখুন');
    if (!regEmail.trim()) return setErrorText('Email লিখুন');
    if (regPass.length < 6) return setErrorText('Password কমপক্ষে ৬ অক্ষর হতে হবে');
    if (regPass !== regConfirm) return setErrorText('Password মিলছে না');

    setLoading(true);
    try {
      const cred = await createUserWithEmailAndPassword(auth, regEmail.trim(), regPass);
      
      // Update public display Name
      await updateProfile(cred.user, { displayName: regName.trim() });
      
      // Add secure database row representing user context
      await setDoc(doc(db, 'users', cred.user.uid), {
        name: regName.trim(),
        email: regEmail.trim(),
        role: 'user',
        createdAt: serverTimestamp()
      });

      onShowToast(`🎉 একাউন্ট তৈরি হয়েছে! Welcome, ${regName.trim()}!`);
      onClose();
      clearStates();
    } catch (err: any) {
      setErrorText(getAuthErrorMsg(err?.code));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[8500] flex items-center justify-center p-4">
          
          {/* Blur background overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0f172a]/80 backdrop-blur-md"
          />

          {/* Modal Container Body */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative w-full max-w-[420px] rounded-[40px] glass-panel shadow-2xl overflow-hidden z-10 p-1"
          >
            {/* Header portion */}
            <div className="px-6 py-5 bg-white/5 border-b border-white/10 flex items-center justify-between">
              <h3 className="font-serif text-base font-bold text-white flex items-center gap-2">
                {activeTab === 'login' ? <LogIn size={15} /> : <UserPlus size={15} />}
                <span>
                  {activeTab === 'login' ? '🔑 Account Login' : '✨ নতুন Account'}
                </span>
              </h3>
              <button 
                onClick={onClose}
                className="w-8 h-8 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 hover:rotate-90 transition-all flex items-center justify-center text-white cursor-pointer text-xs"
              >
                ✕
              </button>
            </div>

            {/* Body contents */}
            <div className="p-6">
              {/* Toggling Selection Tabs */}
              <div className="flex gap-1.5 p-1 bg-white/5 rounded-2xl border border-white/10 mb-6">
                <button
                  type="button"
                  onClick={() => { setActiveTab('login'); setErrorText(''); }}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'login' 
                      ? 'bg-indigo-600 text-white shadow-md border-none' 
                      : 'text-slate-400 hover:text-[#F0F0FF]'
                  }`}
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => { setActiveTab('signup'); setErrorText(''); }}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'signup' 
                      ? 'bg-indigo-600 text-white shadow-md border-none' 
                      : 'text-slate-400 hover:text-[#F0F0FF]'
                  }`}
                >
                  Sign Up
                </button>
              </div>

              {/* Login block */}
              {activeTab === 'login' ? (
                <form onSubmit={handleLogin} className="flex flex-col gap-4 text-left">
                  <div>
                    <label className="block text-[11px] font-mono tracking-wider text-slate-400 uppercase mb-1.5 font-bold">
                      📧 Email Address
                    </label>
                    <div className="relative">
                      <Mail size={13} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input 
                        type="email"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        placeholder="আপনার email দিন"
                        className="w-full pl-10 pr-4 py-3 rounded-xl text-[#F0F0FF] outline-none glass-input text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono tracking-wider text-slate-400 uppercase mb-1.5 font-bold">
                      🔒 Password
                    </label>
                    <div className="relative">
                      <Lock size={13} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input 
                        type="password"
                        value={loginPass}
                        onChange={(e) => setLoginPass(e.target.value)}
                        placeholder="আপনার password দিন"
                        className="w-full pl-10 pr-4 py-3 rounded-xl text-[#F0F0FF] outline-none glass-input text-xs"
                      />
                    </div>
                  </div>

                  {errorText && (
                    <div className="text-[11px] font-semibold text-rose-400 bg-rose-500/5 border border-rose-500/25 p-3 rounded-xl">
                      ⚠️ {errorText}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full justify-center md:py-3.5 py-3 rounded-xl border-none bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold hover:shadow-lg hover:shadow-indigo-500/25 hover:-translate-y-0.5 transition-all cursor-pointer disabled:opacity-50 disabled:pointer-events-none mt-2"
                  >
                    <span>{loading ? 'প্রক্রিয়াধীন...' : '✅ Login করুন'}</span>
                  </button>

                  <div className="text-center font-mono text-[10px] text-slate-500 my-2 relative">
                    <span className="relative z-10 bg-[#0f172a] px-3">অথবা</span>
                    <hr className="absolute top-1/2 left-0 right-0 border-white/5 z-0" />
                  </div>

                  <a 
                    href={`https://wa.me/${WA_NUM}?text=Hi!%2520I%2520want%2520to%2520order%2520a%2520design.`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3 rounded-xl border-none bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white text-xs font-bold hover:shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <span>💬 WhatsApp-এ সরাসরি Order করুন</span>
                  </a>

                  <div className="text-center text-[11px] text-slate-500 mt-4">
                    একাউন্ট নেই? <span onClick={() => { setActiveTab('signup'); setErrorText(''); }} className="text-indigo-300 underline cursor-pointer hover:text-indigo-200">Sign Up করুন</span>
                  </div>

                </form>
              ) : (
                /* Registration Screen Form portion */
                <form onSubmit={handleRegister} className="flex flex-col gap-4 text-left">
                  <div>
                    <label className="block text-[11px] font-mono tracking-wider text-slate-400 uppercase mb-1.5 font-bold">
                      👤 আপনার নাম
                    </label>
                    <div className="relative">
                      <UserIcon size={13} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input 
                        type="text"
                        value={regName}
                        onChange={(e) => setRegName(e.target.value)}
                        placeholder="আপনার পুরো নাম"
                        className="w-full pl-10 pr-4 py-3 rounded-xl text-[#F0F0FF] outline-none glass-input text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono tracking-wider text-slate-400 uppercase mb-1.5 font-bold">
                      📧 Email Address
                    </label>
                    <div className="relative">
                      <Mail size={13} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input 
                        type="email"
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                        placeholder="john@email.com"
                        className="w-full pl-10 pr-4 py-3 rounded-xl text-[#F0F0FF] outline-none glass-input text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono tracking-wider text-slate-400 uppercase mb-1.5 font-bold">
                        🔒 Password
                      </label>
                      <input 
                        type="password"
                        value={regPass}
                        onChange={(e) => setRegPass(e.target.value)}
                        placeholder="কমপক্ষে ৬ অক্ষর"
                        className="w-full px-4 py-3 rounded-xl text-[#F0F0FF] outline-none glass-input text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono tracking-wider text-slate-400 uppercase mb-1.5 font-bold">
                        🔒 Confirm
                      </label>
                      <input 
                        type="password"
                        value={regConfirm}
                        onChange={(e) => setRegConfirm(e.target.value)}
                        placeholder="Password আবার দিন"
                        className="w-full px-4 py-3 rounded-xl text-[#F0F0FF] outline-none glass-input text-xs"
                      />
                    </div>
                  </div>

                  {errorText && (
                    <div className="text-[11px] font-semibold text-rose-400 bg-rose-500/5 border border-rose-500/25 p-3 rounded-xl">
                      ⚠️ {errorText}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full justify-center md:py-3.5 py-3 rounded-xl border-none bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold hover:shadow-lg hover:shadow-indigo-500/25 hover:-translate-y-0.5 transition-all cursor-pointer disabled:opacity-50 disabled:pointer-events-none mt-2"
                  >
                    <span>{loading ? 'প্রক্রিয়াধীন...' : '✨ একাউন্ট তৈরি করুন'}</span>
                  </button>

                  <div className="text-center text-[11px] text-slate-500 mt-4">
                    ইতিমধ্যে একাউন্ট আছে? <span onClick={() => { setActiveTab('login'); setErrorText(''); }} className="text-indigo-300 underline cursor-pointer hover:text-indigo-200">Login করুন</span>
                  </div>

                </form>
              )}
            </div>

          </motion.div>

        </div>
      )}
    </AnimatePresence>
  );
}
