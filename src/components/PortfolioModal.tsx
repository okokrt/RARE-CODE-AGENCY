import React from 'react';
import { PortfolioItem } from '../types';
import { X, ExternalLink, Sparkles, CheckCircle2, Layers, ArrowRight } from 'lucide-react';
import { WHATSAPP_RAW_NUMBER } from '../assets/logo';

interface PortfolioModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
  onOpenWizard: (title: string) => void;
}

export const PortfolioModal: React.FC<PortfolioModalProps> = ({
  item,
  onClose,
  onOpenWizard
}) => {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-[#050b14] border border-cyan-500/30 rounded-2xl shadow-[0_0_50px_rgba(0,240,255,0.3)] overflow-hidden">
        
        {/* Header Image Cover */}
        <div className="relative h-56 sm:h-72 w-full overflow-hidden">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = 'https://picsum.photos/seed/portfolio/800/600';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050b14] via-[#050b14]/50 to-transparent" />
          
          <button
            onClick={onClose}
            className="absolute right-4 top-4 p-2 rounded-xl bg-black/60 border border-slate-700 text-gray-300 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6">
            <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase bg-cyan-950 text-cyan-300 border border-cyan-500/30 mb-2 inline-block">
              {item.clientCategory}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              {item.title}
            </h2>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6">
          <div className="p-4 bg-slate-900/80 border border-cyan-500/20 rounded-xl flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono text-gray-400 uppercase">Impact Metric</span>
              <div className="text-sm font-extrabold text-cyan-300">{item.metrics}</div>
            </div>
            <Sparkles className="w-6 h-6 text-cyan-400 animate-pulse" />
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
              Case Study Overview
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              {item.description}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
              Technologies & Frameworks
            </h3>
            <div className="flex flex-wrap gap-2">
              {item.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg text-xs font-mono bg-cyan-950/60 border border-cyan-500/30 text-cyan-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-cyan-500/20 flex flex-col sm:flex-row items-center justify-between gap-3">
            <a
              href={`https://wa.me/${WHATSAPP_RAW_NUMBER}?text=${encodeURIComponent(`Hello Rare Code Agency! I saw your portfolio case study '${item.title}' and want a similar solution.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-xs text-black bg-emerald-400 hover:bg-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.4)] flex items-center justify-center gap-2"
            >
              Request Similar Project (+91 8979143560)
            </a>

            <button
              onClick={() => {
                onClose();
                onOpenWizard(item.title);
              }}
              className="w-full sm:w-auto px-6 py-3 rounded-xl font-extrabold text-xs text-black bg-cyan-400 hover:bg-cyan-300 shadow-[0_0_15px_rgba(0,240,255,0.4)] flex items-center justify-center gap-2"
            >
              <span>Get Custom Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
