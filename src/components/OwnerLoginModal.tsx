import React, { useState } from 'react';
import { useOwner } from '../context/OwnerContext';
import { LOGO_URL } from '../assets/logo';
import { ShieldAlert, Eye, EyeOff, KeyRound, X, Sparkles, Lock } from 'lucide-react';

export const OwnerLoginModal: React.FC = () => {
  const { loginModalOpen, setLoginModalOpen, login, loginError, data } = useOwner();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [shakeError, setShakeError] = useState(false);

  if (!loginModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await login(password);
    if (!success) {
      setShakeError(true);
      setTimeout(() => setShakeError(false), 600);
    } else {
      setPassword('');
    }
  };

  const handleClose = () => {
    setPassword('');
    setLoginModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-fadeIn">
      
      {/* Glow Backdrop Accent */}
      <div className="absolute w-[400px] h-[400px] bg-[#00F0FF]/15 rounded-full blur-[120px] pointer-events-none" />

      <div className={`relative w-full max-w-md bg-[#0a0a0e] border border-[#00F0FF]/40 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(0,240,255,0.25)] space-y-6 ${shakeError ? 'animate-bounce' : ''}`}>
        
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-5 right-5 p-2 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-all"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center space-y-2">
          <div className="relative w-16 h-16 mx-auto rounded-2xl bg-black border border-[#00F0FF]/50 p-1 shadow-[0_0_30px_rgba(0,240,255,0.5)] flex items-center justify-center overflow-hidden">
            <img 
              src={data.theme?.logoUrl || LOGO_URL} 
              alt="Rare Code Agency Logo" 
              className="w-full h-full object-contain bg-black rounded-xl"
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = LOGO_URL;
              }}
            />
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00F0FF]/10 border border-[#00F0FF]/30 text-[#00F0FF] text-[10px] font-mono tracking-widest uppercase">
            <Sparkles className="w-3 h-3 text-[#00F0FF]" />
            RESTRICTED ACCESS
          </div>

          <h2 className="text-2xl font-black text-white uppercase tracking-tight">
            Owner Authentication
          </h2>
          <p className="text-xs text-gray-400">
            Enter the Owner Security Key to unlock full management controls.
          </p>
        </div>

        {/* Error Alert */}
        {loginError && (
          <div className="p-3.5 rounded-xl bg-red-950/80 border border-red-500/50 text-red-300 text-xs flex items-center gap-2.5 animate-pulse shadow-[0_0_15px_rgba(239,68,68,0.3)]">
            <ShieldAlert className="w-4 h-4 text-red-400 shrink-0" />
            <span className="font-semibold">{loginError}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <label className="block text-xs font-mono text-[#00F0FF] uppercase tracking-wider">
              Owner Security Key
            </label>
            <div className="relative">
              <KeyRound className="absolute left-4 top-3.5 w-4 h-4 text-[#00F0FF]/60" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter security key..."
                className="w-full pl-11 pr-11 py-3 bg-white/5 border border-white/15 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#00F0FF] focus:ring-1 focus:ring-[#00F0FF] transition-all"
                autoFocus
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3.5 text-white/50 hover:text-white transition-colors"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider text-white/70 bg-white/5 border border-white/10 hover:bg-white/10 hover:text-white transition-all"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="py-3 px-4 rounded-xl text-xs font-black uppercase tracking-wider text-black bg-[#00F0FF] hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all flex items-center justify-center gap-2"
            >
              <Lock className="w-3.5 h-3.5 fill-black" />
              <span>Unlock Mode</span>
            </button>
          </div>
        </form>

        <div className="text-center pt-2 border-t border-white/10">
          <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
            RARE CODE AGENCY • ENCRYPTED CONTROL PORTAL
          </p>
        </div>

      </div>
    </div>
  );
};
