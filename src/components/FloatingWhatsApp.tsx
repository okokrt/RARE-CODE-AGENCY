import React, { useState } from 'react';
import { WHATSAPP_RAW_NUMBER, WHATSAPP_NUMBER } from '../assets/logo';
import { MessageSquare, X, Send, Sparkles } from 'lucide-react';

interface FloatingWhatsAppProps {
  onOpenWizard: () => void;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ onOpenWizard }) => {
  const [isOpen, setIsOpen] = useState(false);

  const directWhatsAppUrl = `https://wa.me/${WHATSAPP_RAW_NUMBER}?text=${encodeURIComponent('Hello Rare Code Agency! I would like to inquire about building a custom website or software.')}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-auto">
      
      {/* Quick Chat Popup Widget */}
      {isOpen && (
        <div className="w-80 bg-[#050b14] border border-emerald-500/40 rounded-2xl p-4 shadow-[0_0_30px_rgba(16,185,129,0.3)] space-y-3 animate-in fade-in slide-in-from-bottom-5 duration-200">
          <div className="flex items-center justify-between border-b border-emerald-500/20 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="relative w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-emerald-400">
                <MessageSquare className="w-4 h-4 fill-emerald-400" />
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-black" />
              </div>
              <div>
                <div className="text-xs font-bold text-white">Rare Code Agency</div>
                <div className="text-[10px] text-emerald-400 font-mono">Online • Fast Response</div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-3 bg-slate-900/80 rounded-xl text-xs text-gray-300 space-y-1">
            <p className="font-semibold text-emerald-300">👋 Hi there!</p>
            <p>How can Rare Code Agency assist your business today?</p>
          </div>

          <div className="space-y-2 pt-1">
            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded-xl font-bold text-xs text-black bg-gradient-to-r from-emerald-400 to-teal-300 flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(16,185,129,0.4)]"
            >
              <MessageSquare className="w-4 h-4 fill-black" />
              Direct WhatsApp Chat
            </a>

            <button
              onClick={() => {
                setIsOpen(false);
                onOpenWizard();
              }}
              className="w-full py-2 rounded-xl text-xs font-bold text-cyan-300 bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center gap-1.5 hover:border-cyan-400"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              Start Project AI Wizard
            </button>
          </div>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative p-3.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-black shadow-[0_0_25px_rgba(16,185,129,0.6)] hover:scale-105 transition-all duration-300 flex items-center justify-center"
        aria-label="Open WhatsApp Chat"
      >
        <span className="absolute -inset-1 rounded-full bg-emerald-400/40 animate-ping pointer-events-none" />
        {isOpen ? (
          <X className="w-6 h-6 text-black" />
        ) : (
          <MessageSquare className="w-6 h-6 fill-black text-black" />
        )}
      </button>

    </div>
  );
};
