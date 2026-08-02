import React, { useState, useMemo } from 'react';
import { useOwner } from '../context/OwnerContext';
import { ServiceCategoryGroup } from '../types';
import { Search, Sparkles, CheckCircle2, ArrowRight, Layers, ShoppingCart } from 'lucide-react';

interface ServicesPageProps {
  onOpenWizard: (prefilledService?: string) => void;
  onOpenCategoriesModal: () => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onOpenWizard,
  onOpenCategoriesModal
}) => {
  const { data } = useOwner();
  const [selectedGroup, setSelectedGroup] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Active categories from Owner Context
  const categoryGroups = useMemo(() => {
    const visibleCats = data.categories
      .filter(c => !c.isHidden)
      .sort((a, b) => a.order - b.order)
      .map(c => c.name);
    return ['All', ...visibleCats];
  }, [data.categories]);

  const filteredServices = useMemo(() => {
    return data.services.filter((service) => {
      const matchesGroup = selectedGroup === 'All' || service.categoryGroup === selectedGroup;
      const matchesSearch =
        service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.popularFeatures.some((f) => f.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesGroup && matchesSearch;
    });
  }, [data.services, selectedGroup, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
          <Layers className="w-3.5 h-3.5 text-cyan-400" />
          COMPLETE DIGITAL CATALOG • {data.services.length}+ SERVICES
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white">
          All Services & Industry Solutions
        </h1>

        <p className="text-gray-400 text-sm leading-relaxed">
          Select any service below to launch our Multi-Step AI Project Inquiry Wizard and receive an automated WhatsApp project brief.
        </p>
      </div>

      {/* Search & Group Filters Bar */}
      <div className="bg-[#050b14] border border-cyan-500/30 rounded-2xl p-6 shadow-[0_0_30px_rgba(0,240,255,0.15)] space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-3.5 w-5 h-5 text-cyan-400" />
          <input
            type="text"
            placeholder="Search across all categories (e.g., Cloud Kitchen, Clinic, POS Software, Android App, Real Estate, School...)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-slate-900 border border-cyan-500/30 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-3.5 text-xs text-cyan-400 hover:text-white font-bold"
            >
              Clear
            </button>
          )}
        </div>

        {/* Group Filter Badges */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {categoryGroups.map((group) => (
            <button
              key={group}
              onClick={() => setSelectedGroup(group)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedGroup === group
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                  : 'bg-slate-900 text-gray-300 border border-slate-800 hover:border-cyan-500/40 hover:text-cyan-300'
              }`}
            >
              {group}
            </button>
          ))}
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServices.map((service) => (
          <div
            key={service.id}
            className="glass-card p-6 rounded-2xl flex flex-col justify-between hover:border-cyan-400 group cursor-pointer"
            onClick={() => onOpenWizard(service.title)}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-2.5 py-1 rounded text-[10px] font-mono font-bold uppercase bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                  {service.type}
                </span>
                {service.badge && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    {service.badge}
                  </span>
                )}
              </div>

              <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors mb-2">
                {service.title}
              </h3>

              <p className="text-xs text-gray-400 mb-4 line-clamp-2">
                {service.description}
              </p>

              <div className="space-y-1.5 mb-6">
                {service.popularFeatures.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-gray-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-cyan-500/15 flex items-center justify-between">
              <div>
                <div className="text-[10px] text-gray-400">Starting From</div>
                <div className="text-sm font-extrabold text-cyan-300">{service.startingPrice}</div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenWizard(service.title);
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold text-black bg-cyan-400 group-hover:bg-cyan-300 shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all flex items-center gap-1.5"
              >
                <ShoppingCart className="w-3.5 h-3.5 fill-black" />
                <span>Purchase</span>
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

