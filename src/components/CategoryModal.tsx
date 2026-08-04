import React, { useState, useMemo } from 'react';
import { useOwner } from '../context/OwnerContext';
import { ServiceItem, ServiceCategoryGroup } from '../types';
import { Search, X, Sparkles, ChevronRight, Layers, CheckCircle2, ArrowRight } from 'lucide-react';

interface CategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectService: (service: ServiceItem) => void;
}

const CATEGORY_GROUPS: ServiceCategoryGroup[] = [
  'All',
  'Food & Hospitality',
  'Medical & Healthcare',
  'Retail & E-Commerce',
  'Property & Architecture',
  'Travel & Leisure',
  'Education & Learning',
  'Corporate & Professional',
  'Software & ERP',
  'Mobile Apps',
  'AI & Custom'
];

export const CategoryModal: React.FC<CategoryModalProps> = ({
  isOpen,
  onClose,
  onSelectService
}) => {
  const { data } = useOwner();
  const services = data.services || [];
  const [selectedGroup, setSelectedGroup] = useState<ServiceCategoryGroup>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = useMemo(() => {
    return services.filter((service) => {
      const matchesGroup = selectedGroup === 'All' || service.categoryGroup === selectedGroup;
      const matchesSearch =
        service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.popularFeatures.some((f) => f.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesGroup && matchesSearch;
    });
  }, [services, selectedGroup, searchQuery]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="relative w-full max-w-5xl bg-[#050b14] border border-cyan-500/30 rounded-2xl shadow-[0_0_50px_rgba(0,240,255,0.25)] overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-cyan-500/20 bg-gradient-to-r from-slate-950 via-cyan-950/40 to-slate-950 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono tracking-widest uppercase mb-1">
              <Sparkles className="w-4 h-4 text-cyan-300 animate-pulse" />
              SELECT SERVICE CATEGORY • 50+ OPTIONS AVAILABLE
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white">
              Choose Your Website, Software, or App
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-900/80 border border-slate-700 text-gray-400 hover:text-white hover:border-cyan-400 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Filter Controls */}
        <div className="p-4 sm:p-6 border-b border-cyan-500/15 bg-slate-950/60 space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-3.5 w-5 h-5 text-cyan-400" />
            <input
              type="text"
              placeholder="Search category (e.g. Restaurant, Clinic, POS Software, Android App, Gym, Real Estate...)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-900/90 border border-cyan-500/30 rounded-xl text-sm text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-3.5 text-xs text-cyan-400 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

          {/* Group Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {CATEGORY_GROUPS.map((group) => (
              <button
                key={group}
                onClick={() => setSelectedGroup(group)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedGroup === group
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                    : 'bg-slate-900/80 text-gray-300 border border-slate-800 hover:border-cyan-500/40 hover:text-cyan-300'
                }`}
              >
                {group}
              </button>
            ))}
          </div>
        </div>

        {/* Grid of Service Items */}
        <div className="p-4 sm:p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 flex-1">
          {filteredServices.length === 0 ? (
            <div className="col-span-full py-12 text-center text-gray-400">
              <Layers className="w-12 h-12 mx-auto text-cyan-500/40 mb-3" />
              <p className="text-base font-semibold">No categories found matching "{searchQuery}"</p>
              <p className="text-xs text-gray-500 mt-1">Try searching for general terms or choose "AI & Custom".</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedGroup('All');
                }}
                className="mt-4 px-4 py-2 text-xs font-bold text-cyan-300 bg-cyan-950 border border-cyan-500/30 rounded-lg hover:border-cyan-400"
              >
                Reset Search Filters
              </button>
            </div>
          ) : (
            filteredServices.map((service) => (
              <div
                key={service.id}
                onClick={() => {
                  onSelectService(service);
                  onClose();
                }}
                className="group relative bg-slate-900/70 border border-cyan-500/20 rounded-xl p-4 hover:border-cyan-400 hover:bg-slate-900 transition-all duration-300 cursor-pointer flex flex-col justify-between hover:shadow-[0_0_20px_rgba(0,240,255,0.2)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                      {service.type}
                    </span>
                    {service.badge && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        {service.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors mb-1">
                    {service.title}
                  </h3>

                  <p className="text-xs text-gray-400 line-clamp-2 mb-3">
                    {service.description}
                  </p>

                  <div className="space-y-1 mb-4">
                    {service.popularFeatures.slice(0, 3).map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-1.5 text-[11px] text-gray-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span className="truncate">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-cyan-500/15 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-[10px] text-gray-400 block">Starting From</span>
                    <span className="font-bold text-cyan-300">{service.startingPrice}</span>
                  </div>
                  <div className="flex items-center gap-1 text-cyan-400 font-semibold group-hover:translate-x-1 transition-transform">
                    <span>Select</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-cyan-500/20 bg-slate-950 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400">
          <div>
            Need a custom solution not listed above? Select <strong className="text-cyan-300">Any Custom Website / Software / App</strong>.
          </div>
          <button
            onClick={() => {
              if (services.length > 0) {
                onSelectService(services[services.length - 1]);
              }
              onClose();
            }}
            className="w-full sm:w-auto px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-lg hover:opacity-90 transition-opacity"
          >
            Custom Project Request →
          </button>
        </div>

      </div>
    </div>
  );
};
