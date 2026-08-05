import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useOwner } from '../context/OwnerContext';
import { ServiceItem, PortfolioItem, FaqItem } from '../types';
import { 
  Search, X, Sparkles, ArrowRight, Code2, Bot, Smartphone, 
  Building2, Layers, DollarSign, HelpCircle, CheckCircle2, 
  Filter, Tag, Cpu, Globe, ArrowUpRight
} from 'lucide-react';

export type SearchCategoryFilter = 'all' | 'services' | 'software_ai' | 'portfolio' | 'categories' | 'pricing_faqs';

export interface SearchResultItem {
  id: string;
  type: 'service' | 'category' | 'app' | 'software' | 'ai' | 'pricing' | 'portfolio' | 'faq';
  categoryGroup?: string;
  badgeLabel: string;
  badgeColor: string;
  title: string;
  description: string;
  priceOrDelivery?: string;
  features?: string[];
  originalData?: any;
  score: number;
}

interface HomePageSearchEngineProps {
  onOpenWizard: (serviceTitle?: string) => void;
  onOpenCategoriesModal: () => void;
  onOpenPortfolioModal: (item: PortfolioItem) => void;
  setActiveTab: (tab: 'home' | 'services' | 'seo' | 'pricing' | 'portfolio') => void;
}

export const HomePageSearchEngine: React.FC<HomePageSearchEngineProps> = ({
  onOpenWizard,
  onOpenCategoriesModal,
  onOpenPortfolioModal,
  setActiveTab
}) => {
  const { data } = useOwner();
  const [rawQuery, setRawQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<SearchCategoryFilter>('all');
  const [isFocused, setIsFocused] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Debounce input to prevent high-frequency re-indexing
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(rawQuery.trim());
    }, 120);
    return () => clearTimeout(handler);
  }, [rawQuery]);

  // Click outside listener to collapse results box gracefully
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Quick search query pills for one-tap suggestions
  const popularTags = [
    'Websites',
    'Custom ERP',
    'Android App',
    'Gemini AI',
    'E-Commerce',
    'Healthcare EHR',
    'Food POS',
    'Pricing'
  ];

  // Indexing engine to search across services, categories, packages, portfolio, faqs
  const searchResults = useMemo(() => {
    if (!debouncedQuery) return [];

    const q = debouncedQuery.toLowerCase();
    const tokens = q.split(/\s+/).filter(Boolean);
    const results: SearchResultItem[] = [];

    // Helper synonyms for intelligent partial matching
    const isAppSearch = tokens.some(t => ['app', 'mobile', 'android', 'ios', 'apk', 'phone'].includes(t));
    const isSoftwareSearch = tokens.some(t => ['software', 'erp', 'pos', 'billing', 'inventory', 'crm', 'desktop'].includes(t));
    const isAiSearch = tokens.some(t => ['ai', 'bot', 'gemini', 'automation', 'chat', 'smart', 'ocr'].includes(t));
    const isWebSearch = tokens.some(t => ['web', 'website', 'portal', 'site', 'e-commerce', 'ecommerce', 'store'].includes(t));
    const isPricingSearch = tokens.some(t => ['price', 'cost', 'pricing', 'package', 'plan', 'estimate', 'budget', 'rate', 'rupee', 'dollar'].includes(t));

    // 1. SERVICES & INDUSTRY SOLUTIONS
    (data.services || []).forEach((service) => {
      let score = 0;
      const titleLower = service.title.toLowerCase();
      const descLower = service.description.toLowerCase();
      const categoryLower = service.categoryGroup.toLowerCase();
      const typeLower = service.type.toLowerCase();
      const featuresText = (service.popularFeatures || []).join(' ').toLowerCase();

      if (titleLower === q) score += 120;
      else if (titleLower.startsWith(q)) score += 90;
      else if (titleLower.includes(q)) score += 60;

      tokens.forEach((token) => {
        if (titleLower.includes(token)) score += 30;
        if (categoryLower.includes(token)) score += 20;
        if (typeLower.includes(token)) score += 20;
        if (descLower.includes(token)) score += 10;
        if (featuresText.includes(token)) score += 10;
      });

      if (isAppSearch && (typeLower.includes('app') || categoryLower.includes('mobile'))) score += 35;
      if (isSoftwareSearch && (typeLower.includes('software') || categoryLower.includes('software') || titleLower.includes('erp'))) score += 35;
      if (isAiSearch && (categoryLower.includes('ai') || titleLower.includes('ai') || featuresText.includes('gemini') || featuresText.includes('ai'))) score += 35;
      if (isWebSearch && (typeLower.includes('website') || titleLower.includes('website') || titleLower.includes('e-commerce'))) score += 25;

      if (score > 0) {
        let itemType: SearchResultItem['type'] = 'service';
        let badgeColor = 'bg-cyan-950 text-cyan-300 border-cyan-500/30';
        let badgeLabel = service.type;

        if (service.categoryGroup === 'Mobile Apps' || service.type === 'App') {
          itemType = 'app';
          badgeColor = 'bg-indigo-950 text-indigo-300 border-indigo-500/30';
          badgeLabel = 'Mobile App';
        } else if (service.categoryGroup === 'Software & ERP' || service.type === 'Software') {
          itemType = 'software';
          badgeColor = 'bg-blue-950 text-blue-300 border-blue-500/30';
          badgeLabel = 'Enterprise Software';
        } else if (service.categoryGroup === 'AI & Custom' || service.title.toLowerCase().includes('ai')) {
          itemType = 'ai';
          badgeColor = 'bg-purple-950 text-purple-300 border-purple-500/30';
          badgeLabel = 'AI Solution';
        }

        results.push({
          id: `svc-${service.id}`,
          type: itemType,
          categoryGroup: service.categoryGroup,
          badgeLabel,
          badgeColor,
          title: service.title,
          description: service.description,
          priceOrDelivery: `${service.startingPrice} • Delivery ${service.estimatedDelivery}`,
          features: service.popularFeatures,
          originalData: service,
          score
        });
      }
    });

    // 2. CATEGORIES
    (data.categories || []).filter(c => !c.isHidden).forEach((cat) => {
      let score = 0;
      const catLower = cat.name.toLowerCase();

      if (catLower === q) score += 110;
      else if (catLower.startsWith(q)) score += 80;
      else if (catLower.includes(q)) score += 50;

      tokens.forEach((token) => {
        if (catLower.includes(token)) score += 25;
      });

      if (score > 0) {
        results.push({
          id: `cat-${cat.id}`,
          type: 'category',
          badgeLabel: 'Category',
          badgeColor: 'bg-[#00F0FF]/15 text-[#00F0FF] border-[#00F0FF]/40',
          title: `${cat.name} Solutions`,
          description: `Explore custom websites, ERP software, and mobile apps engineered for ${cat.name}.`,
          score
        });
      }
    });

    // 3. PRICING PACKAGES
    (data.packages || []).forEach((pkg) => {
      let score = 0;
      const nameLower = pkg.name.toLowerCase();
      const descLower = pkg.description.toLowerCase();
      const featuresText = (pkg.features || []).join(' ').toLowerCase();

      if (isPricingSearch) score += 40;
      if (nameLower.includes(q)) score += 70;

      tokens.forEach((token) => {
        if (nameLower.includes(token)) score += 25;
        if (descLower.includes(token)) score += 10;
        if (featuresText.includes(token)) score += 10;
      });

      if (score > 0) {
        results.push({
          id: `pkg-${pkg.id}`,
          type: 'pricing',
          badgeLabel: 'Pricing Plan',
          badgeColor: 'bg-amber-950 text-amber-300 border-amber-500/30',
          title: pkg.name,
          description: pkg.description,
          priceOrDelivery: `${pkg.price} (${pkg.delivery})`,
          features: pkg.features,
          originalData: pkg,
          score
        });
      }
    });

    // 4. PORTFOLIO & CASE STUDIES
    (data.portfolio || []).forEach((p) => {
      let score = 0;
      const titleLower = p.title.toLowerCase();
      const taglineLower = p.tagline.toLowerCase();
      const catLower = p.clientCategory.toLowerCase();
      const descLower = p.description.toLowerCase();
      const techText = (p.techStack || []).join(' ').toLowerCase();

      if (titleLower.includes(q)) score += 75;
      tokens.forEach((token) => {
        if (titleLower.includes(token)) score += 25;
        if (taglineLower.includes(token)) score += 15;
        if (catLower.includes(token)) score += 15;
        if (descLower.includes(token)) score += 10;
        if (techText.includes(token)) score += 10;
      });

      if (score > 0) {
        results.push({
          id: `port-${p.id}`,
          type: 'portfolio',
          badgeLabel: 'Portfolio Case Study',
          badgeColor: 'bg-emerald-950 text-emerald-300 border-emerald-500/30',
          title: p.title,
          description: `${p.tagline} — ${p.description}`,
          priceOrDelivery: `Client: ${p.clientCategory} • ${p.metrics}`,
          originalData: p,
          score
        });
      }
    });

    // 5. FAQS
    (data.faqs || []).forEach((faq, index) => {
      let score = 0;
      const qLower = faq.question.toLowerCase();
      const aLower = faq.answer.toLowerCase();

      if (qLower.includes(q)) score += 60;
      tokens.forEach((token) => {
        if (qLower.includes(token)) score += 20;
        if (aLower.includes(token)) score += 10;
      });

      if (score > 0) {
        results.push({
          id: `faq-${index}`,
          type: 'faq',
          badgeLabel: `FAQ (${faq.category})`,
          badgeColor: 'bg-slate-800 text-gray-200 border-gray-600',
          title: faq.question,
          description: faq.answer,
          originalData: faq,
          score
        });
      }
    });

    // Sort by relevance score descending
    return results.sort((a, b) => b.score - a.score);
  }, [debouncedQuery, data]);

  // Filtered results based on active filter tab
  const filteredResults = useMemo(() => {
    if (activeFilter === 'all') return searchResults;
    if (activeFilter === 'services') {
      return searchResults.filter(r => r.type === 'service');
    }
    if (activeFilter === 'software_ai') {
      return searchResults.filter(r => r.type === 'software' || r.type === 'app' || r.type === 'ai');
    }
    if (activeFilter === 'portfolio') {
      return searchResults.filter(r => r.type === 'portfolio');
    }
    if (activeFilter === 'categories') {
      return searchResults.filter(r => r.type === 'category');
    }
    if (activeFilter === 'pricing_faqs') {
      return searchResults.filter(r => r.type === 'pricing' || r.type === 'faq');
    }
    return searchResults;
  }, [searchResults, activeFilter]);

  const handleResultClick = (item: SearchResultItem) => {
    setIsFocused(false);
    if (item.type === 'service' || item.type === 'app' || item.type === 'software' || item.type === 'ai') {
      onOpenWizard(item.title);
    } else if (item.type === 'portfolio' && item.originalData) {
      onOpenPortfolioModal(item.originalData);
    } else if (item.type === 'category') {
      onOpenCategoriesModal();
    } else if (item.type === 'pricing') {
      setActiveTab('pricing');
    } else if (item.type === 'faq') {
      // Scroll to FAQ section smoothly
      const faqSection = document.querySelector('section:has(h2:contains("Got Questions"))');
      if (faqSection) {
        faqSection.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && filteredResults.length > 0) {
      e.preventDefault();
      handleResultClick(filteredResults[0]);
    } else if (e.key === 'Escape') {
      setIsFocused(false);
      inputRef.current?.blur();
    }
  };

  const clearSearch = () => {
    setRawQuery('');
    setDebouncedQuery('');
    inputRef.current?.focus();
  };

  const handleTagClick = (tag: string) => {
    setRawQuery(tag);
    setIsFocused(true);
    inputRef.current?.focus();
  };

  return (
    <div ref={searchContainerRef} className="w-full max-w-4xl mx-auto my-8 relative z-30">
      
      {/* SEARCH BAR INPUT CONTAINER */}
      <div className={`relative transition-all duration-300 rounded-2xl bg-[#090d16]/90 backdrop-blur-xl border ${
        isFocused || rawQuery 
          ? 'border-[#00F0FF] shadow-[0_0_35px_rgba(0,240,255,0.35)] ring-1 ring-[#00F0FF]' 
          : 'border-white/15 hover:border-[#00F0FF]/50 shadow-2xl'
      }`}>
        <div className="flex items-center px-4 sm:px-6 py-3.5 sm:py-4 gap-3 sm:gap-4">
          
          {/* Left Icon */}
          <div className="flex items-center justify-center shrink-0">
            <Search className={`w-5 h-5 sm:w-6 sm:h-6 transition-colors ${
              isFocused || rawQuery ? 'text-[#00F0FF] animate-pulse' : 'text-gray-400'
            }`} />
          </div>

          {/* Search Input */}
          <input
            ref={inputRef}
            type="text"
            value={rawQuery}
            onChange={(e) => setRawQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onKeyDown={handleKeyDown}
            placeholder="Search websites, software, apps, AI solutions, or services..."
            className="w-full bg-transparent text-white placeholder-gray-400 text-sm sm:text-base font-medium focus:outline-none tracking-wide"
            aria-label="Search websites, software, apps, AI solutions, or services"
          />

          {/* Clear Button or Shortcut badge */}
          {rawQuery ? (
            <button
              onClick={clearSearch}
              className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all shrink-0"
              title="Clear search"
            >
              <X className="w-5 h-5" />
            </button>
          ) : (
            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] font-mono text-gray-400 uppercase tracking-widest shrink-0">
              <Sparkles className="w-3 h-3 text-[#00F0FF]" /> Instant AI Search
            </span>
          )}

          {/* Search Submit Action Button */}
          <button
            onClick={() => {
              setIsFocused(true);
              if (filteredResults.length > 0) {
                handleResultClick(filteredResults[0]);
              }
            }}
            className="px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest bg-[#00F0FF] text-black shadow-[0_0_15px_rgba(0,240,255,0.4)] hover:scale-105 active:scale-95 transition-all shrink-0 flex items-center gap-1.5"
          >
            <span>Search</span>
            <ArrowRight className="w-3.5 h-3.5 text-black hidden xs:inline" />
          </button>
        </div>

        {/* QUICK SEARCH PILLS */}
        <div className="px-4 sm:px-6 pb-3 pt-1 border-t border-white/5 flex items-center gap-2 overflow-x-auto no-scrollbar text-xs">
          <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400/80 shrink-0 flex items-center gap-1">
            <Tag className="w-3 h-3" /> Quick:
          </span>
          {popularTags.map((tag) => (
            <button
              key={tag}
              onClick={() => handleTagClick(tag)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all shrink-0 border ${
                rawQuery.toLowerCase() === tag.toLowerCase()
                  ? 'bg-[#00F0FF] text-black border-[#00F0FF] font-bold'
                  : 'bg-white/5 text-gray-300 border-white/10 hover:border-[#00F0FF]/50 hover:text-white'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* SEARCH RESULTS OVERLAY / DROPDOWN CONTAINER */}
      {(isFocused || debouncedQuery) && (
        <div className="mt-3 rounded-2xl bg-[#070b12]/95 backdrop-blur-2xl border border-[#00F0FF]/40 shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden transition-all animate-fadeIn">
          
          {/* CATEGORY FILTER TABS */}
          <div className="px-4 py-3 bg-black/60 border-b border-white/10 flex items-center gap-2 overflow-x-auto no-scrollbar text-xs">
            <div className="flex items-center gap-1.5 text-gray-400 text-[11px] font-mono uppercase tracking-wider shrink-0 mr-1">
              <Filter className="w-3.5 h-3.5 text-[#00F0FF]" /> Filter:
            </div>

            {[
              { id: 'all', label: 'All Results', count: searchResults.length },
              { id: 'services', label: 'Services', count: searchResults.filter(r => r.type === 'service').length },
              { id: 'software_ai', label: 'Software & AI', count: searchResults.filter(r => r.type === 'software' || r.type === 'app' || r.type === 'ai').length },
              { id: 'portfolio', label: 'Portfolio', count: searchResults.filter(r => r.type === 'portfolio').length },
              { id: 'categories', label: 'Categories', count: searchResults.filter(r => r.type === 'category').length },
              { id: 'pricing_faqs', label: 'Pricing & FAQs', count: searchResults.filter(r => r.type === 'pricing' || r.type === 'faq').length }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id as SearchCategoryFilter)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all shrink-0 flex items-center gap-1.5 ${
                  activeFilter === tab.id
                    ? 'bg-[#00F0FF] text-black font-extrabold shadow-[0_0_12px_rgba(0,240,255,0.4)]'
                    : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white border border-white/10'
                }`}
              >
                <span>{tab.label}</span>
                {debouncedQuery && (
                  <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                    activeFilter === tab.id ? 'bg-black/20 text-black' : 'bg-white/10 text-cyan-300'
                  }`}>
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* RESULTS CONTENT LIST */}
          <div className="max-h-[480px] overflow-y-auto p-4 space-y-3 custom-scrollbar">
            
            {!debouncedQuery ? (
              <div className="py-8 text-center space-y-2">
                <div className="w-12 h-12 mx-auto rounded-full bg-[#00F0FF]/10 border border-[#00F0FF]/30 flex items-center justify-center text-[#00F0FF]">
                  <Search className="w-6 h-6 animate-pulse" />
                </div>
                <div className="text-sm font-bold text-white uppercase tracking-wider">
                  Type any keyword to search whole system
                </div>
                <p className="text-xs text-gray-400 max-w-md mx-auto">
                  Find custom website templates, medical EHR software, food POS systems, Android apps, Gemini AI integrations, pricing packages, or client reviews instantly.
                </p>
              </div>
            ) : filteredResults.length === 0 ? (
              /* NO MATCHING RESULTS EMPTY STATE */
              <div className="py-10 text-center space-y-3 bg-white/5 rounded-xl border border-white/10 p-6">
                <div className="w-12 h-12 mx-auto rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <Search className="w-6 h-6" />
                </div>
                <div className="text-sm font-bold text-amber-300">
                  No matching results found. Please try another keyword.
                </div>
                <p className="text-xs text-gray-400 max-w-md mx-auto">
                  You can search for general terms like <span className="text-cyan-300 font-mono">"Websites"</span>, <span className="text-cyan-300 font-mono">"Mobile Apps"</span>, <span className="text-cyan-300 font-mono">"ERP"</span>, <span className="text-cyan-300 font-mono">"AI Chatbot"</span>, or click below to request a custom solution.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => {
                      setIsFocused(false);
                      onOpenWizard(`Custom Request: ${debouncedQuery}`);
                    }}
                    className="px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest text-black bg-[#00F0FF] hover:scale-105 transition-all shadow-[0_0_15px_rgba(0,240,255,0.4)] inline-flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Request Custom "{debouncedQuery}" Solution</span>
                  </button>
                </div>
              </div>
            ) : (
              /* FOUND RESULTS LIST */
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {filteredResults.map((result) => (
                  <div
                    key={result.id}
                    onClick={() => handleResultClick(result)}
                    className="group p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-[#00F0FF] hover:bg-slate-800/90 transition-all cursor-pointer flex flex-col justify-between space-y-3 relative overflow-hidden"
                  >
                    <div>
                      {/* Badge & Category */}
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase border ${result.badgeColor}`}>
                          {result.badgeLabel}
                        </span>
                        {result.categoryGroup && (
                          <span className="text-[10px] font-mono text-gray-400">
                            {result.categoryGroup}
                          </span>
                        )}
                      </div>

                      {/* Title */}
                      <h4 className="text-sm font-bold text-white group-hover:text-[#00F0FF] transition-colors flex items-center gap-1.5">
                        <span>{result.title}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-[#00F0FF]" />
                      </h4>

                      {/* Description */}
                      <p className="text-xs text-gray-400 line-clamp-2 mt-1 leading-relaxed">
                        {result.description}
                      </p>
                    </div>

                    {/* Bottom Metadata & Action button */}
                    <div className="pt-2 border-t border-white/5 flex items-center justify-between gap-2">
                      {result.priceOrDelivery ? (
                        <div className="text-[11px] font-mono font-bold text-cyan-300">
                          {result.priceOrDelivery}
                        </div>
                      ) : (
                        <div className="text-[10px] text-gray-400 italic">
                          Click to explore
                        </div>
                      )}

                      <span className="text-[11px] font-bold text-[#00F0FF] group-hover:underline flex items-center gap-1">
                        Select
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>

          {/* FOOTER BAR IN DROPDOWN */}
          <div className="px-4 py-2.5 bg-black/80 border-t border-white/10 flex items-center justify-between text-[11px] text-gray-400 font-mono">
            <span>Showing {filteredResults.length} relevant results</span>
            <span className="hidden xs:inline text-cyan-400">Press Enter for top match • Esc to close</span>
          </div>

        </div>
      )}

    </div>
  );
};
