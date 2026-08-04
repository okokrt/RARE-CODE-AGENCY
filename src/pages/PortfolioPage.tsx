import React from 'react';
import { useOwner } from '../context/OwnerContext';
import { PortfolioItem } from '../types';
import { Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';

interface PortfolioPageProps {
  onOpenPortfolioModal: (item: PortfolioItem) => void;
  onOpenWizard: (title: string) => void;
}

export const PortfolioPage: React.FC<PortfolioPageProps> = ({
  onOpenPortfolioModal,
  onOpenWizard
}) => {
  const { data } = useOwner();
  const portfolioItems = data.portfolio || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          CASE STUDIES & SUCCESSFUL DEPLOYMENTS
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white">
          Our High-Impact Work
        </h1>

        <p className="text-gray-400 text-sm leading-relaxed">
          Explore production websites, cloud kitchen ordering systems, doctor EHR portals, and enterprise ERP software engineered by {data.contact.companyName}.
        </p>
      </div>

      {/* Portfolio Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {portfolioItems.map((item) => (

          <div
            key={item.id}
            onClick={() => onOpenPortfolioModal(item)}
            className="glass-card rounded-2xl overflow-hidden cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="relative h-52 w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = 'https://picsum.photos/seed/portfolio/800/600';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050b14] via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-mono font-bold bg-black/80 text-cyan-300 border border-cyan-500/30">
                  {item.clientCategory}
                </span>
              </div>

              <div className="p-6 space-y-2">
                <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-400 line-clamp-2">
                  {item.tagline}
                </p>
              </div>
            </div>

            <div className="p-6 pt-0 space-y-4">
              <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-500/20 text-xs font-mono text-cyan-300 font-bold">
                {item.metrics}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {item.techStack.map((tech) => (
                  <span key={tech} className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 border border-slate-800 text-gray-300">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="pt-2 flex items-center justify-between text-xs font-bold text-cyan-400 group-hover:text-cyan-300">
                <span>Inspect Case Study</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
