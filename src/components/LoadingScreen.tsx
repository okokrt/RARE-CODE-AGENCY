import React, { useEffect, useState } from 'react';
import { LOGO_URL } from '../assets/logo';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('Initializing Neural Core...');

  useEffect(() => {
    const steps = [
      { p: 25, msg: 'Loading Cybernetic Assets...' },
      { p: 55, msg: 'Establishing Quantum Enclave Connection...' },
      { p: 85, msg: 'Optimizing 50+ Web & Software Categories...' },
      { p: 100, msg: 'Rare Code Agency Core Operational.' }
    ];

    let current = 0;
    const interval = setInterval(() => {
      if (current < steps.length) {
        setProgress(steps[current].p);
        setStatusText(steps[current].msg);
        current++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          onComplete();
        }, 400);
      }
    }, 350);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-[#030712] flex flex-col items-center justify-center p-6 select-none">
      <div className="relative w-32 h-32 mb-8">
        <div className="absolute inset-0 rounded-2xl bg-cyan-500/20 blur-xl animate-pulse" />
        <div className="relative w-full h-full rounded-2xl border-2 border-cyan-400 p-1 bg-black shadow-[0_0_30px_rgba(0,240,255,0.4)] flex items-center justify-center overflow-hidden">
          <img 
            src={LOGO_URL} 
            alt="Rare Code Agency Logo" 
            className="w-full h-full object-contain rounded-xl bg-black animate-pulse"
            referrerPolicy="no-referrer"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = '/logo.jpg';
            }}
          />
        </div>
      </div>

      <div className="text-2xl font-black tracking-widest text-white mb-2 flex items-center gap-2">
        RARE CODE
        <span className="text-cyan-400">AGENCY</span>
      </div>

      <div className="text-xs font-mono text-cyan-400/80 mb-8 tracking-wider">
        PREMIUM SOFTWARE • AI • WEB ENGINEERING
      </div>

      {/* Progress Bar */}
      <div className="w-full max-w-md bg-slate-900/80 border border-cyan-500/30 h-3 rounded-full overflow-hidden p-0.5 mb-3 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
        <div
          className="bg-gradient-to-r from-cyan-500 via-sky-400 to-blue-500 h-full rounded-full transition-all duration-300 shadow-[0_0_10px_#00f0ff]"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex justify-between w-full max-w-md text-[11px] font-mono text-gray-400">
        <span className="text-cyan-400 animate-pulse">{statusText}</span>
        <span className="font-bold text-cyan-300">{progress}%</span>
      </div>
    </div>
  );
};
