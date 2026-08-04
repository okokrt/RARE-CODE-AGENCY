import React, { useState } from 'react';
import { useOwner, CategoryItem, PricingPlanItem } from '../context/OwnerContext';
import { ServiceItem, PortfolioItem, TestimonialItem, FaqItem } from '../types';
import { LOGO_URL } from '../assets/logo';
import { 
  X, Save, RotateCcw, Eye, EyeOff, Send, LogOut, Plus, Trash2, Edit3, 
  Layers, DollarSign, FileText, Globe, Palette, FormInput, Sparkles, 
  ArrowUp, ArrowDown, Check, Link as LinkIcon, RefreshCw, MessageSquare, Phone, Mail, MapPin, Building2, Loader2
} from 'lucide-react';

export const OwnerDashboard: React.FC = () => {
  const { 
    ownerDashboardOpen, 
    setOwnerDashboardOpen, 
    logout, 
    draftData, 
    updateDraft, 
    saveDraft, 
    discardDraft, 
    publishChanges,
    isPreviewingDraft,
    setIsPreviewingDraft,
    addCategory,
    removeCategory,
    toggleHideCategory,
    reorderCategories,
    enquiries
  } = useOwner();

  const [activeTab, setActiveTab] = useState<
    'enquiries' | 'services' | 'content' | 'pricing' | 'seo' | 'forms' | 'theme' | 'buttons'
  >('enquiries');

  const [publishNotification, setPublishNotification] = useState<string | null>(null);

  // Modal editing states for items
  const [editingService, setEditingService] = useState<ServiceItem | null>(null);
  const [newCategoryName, setNewCategoryName] = useState('');
  
  // Custom Plan editing
  const [editingPackage, setEditingPackage] = useState<PricingPlanItem | null>(null);

  // Portfolio editing
  const [editingPortfolio, setEditingPortfolio] = useState<PortfolioItem | null>(null);

  // Testimonial editing
  const [editingTestimonial, setEditingTestimonial] = useState<TestimonialItem | null>(null);

  // FAQ editing
  const [editingFaq, setEditingFaq] = useState<FaqItem | null>(null);

  // Async action loading states
  const [isPublishing, setIsPublishing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isDiscarding, setIsDiscarding] = useState(false);

  if (!ownerDashboardOpen) return null;

  const showToast = (msg: string) => {
    setPublishNotification(msg);
    setTimeout(() => setPublishNotification(null), 4000);
  };

  const handlePublish = async () => {
    if (isPublishing || isSaving || isDiscarding) return;
    setIsPublishing(true);
    try {
      await publishChanges();
      showToast('🚀 Changes Saved & Published Permanently! All visitors on every device see updated content immediately.');
    } catch (err: any) {
      showToast(`❌ Publish Failed: ${err?.message || 'Database connection error'}`);
    } finally {
      setIsPublishing(false);
    }
  };

  const handleSave = async () => {
    if (isPublishing || isSaving || isDiscarding) return;
    setIsSaving(true);
    try {
      await saveDraft();
      showToast('💾 All Working Draft Changes Saved Permanently to Database!');
    } catch (err: any) {
      showToast(`❌ Save Failed: ${err?.message || 'Database connection error'}`);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDiscard = async () => {
    if (isPublishing || isSaving || isDiscarding) return;
    if (window.confirm('Discard current edits and reload from last published version?')) {
      setIsDiscarding(true);
      try {
        await discardDraft();
        showToast('🔄 Restored from Live Database Version.');
      } catch (err: any) {
        showToast(`❌ Discard Failed: ${err?.message || 'Database connection error'}`);
      } finally {
        setIsDiscarding(false);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-[90] flex flex-col bg-[#050505] text-white overflow-hidden animate-fadeIn">
      
      {/* Toast Notification */}
      {publishNotification && (
        <div className="fixed top-20 right-6 z-[120] px-5 py-3 rounded-2xl bg-[#00F0FF] text-black font-extrabold text-xs shadow-[0_0_30px_rgba(0,240,255,0.6)] animate-bounce flex items-center gap-2">
          <Sparkles className="w-4 h-4 fill-black" />
          <span>{publishNotification}</span>
        </div>
      )}

      {/* Top Header & Publish Bar */}
      <header className="shrink-0 bg-[#0a0a0e] border-b border-white/10 px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4 sticky top-0 z-10 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl overflow-hidden border border-[#00F0FF]/50 p-0.5 bg-black flex items-center justify-center shadow-[0_0_15px_rgba(0,240,255,0.4)] shrink-0">
            <img 
              src={draftData.theme?.logoUrl || LOGO_URL} 
              alt="Rare Code Agency Logo" 
              className="w-full h-full object-contain rounded-lg bg-black"
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = LOGO_URL;
              }}
            />
          </div>
          <div>
            <div className="text-sm font-black uppercase tracking-tight flex items-center gap-2">
              <span>Owner Control Panel</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[9px] font-mono border border-emerald-500/40 animate-pulse">
                AUTHENTICATED
              </span>
            </div>
            <div className="text-[10px] font-mono text-gray-400">
              Auto-Logout in 30 Min of Inactivity • Live Draft Sync
            </div>
          </div>
        </div>

        {/* Global Action Bar */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setIsPreviewingDraft(!isPreviewingDraft)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all ${
              isPreviewingDraft 
                ? 'bg-[#00F0FF]/20 text-[#00F0FF] border border-[#00F0FF]' 
                : 'bg-white/5 text-gray-300 border border-white/10 hover:bg-white/10'
            }`}
          >
            {isPreviewingDraft ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>{isPreviewingDraft ? 'Previewing Draft' : 'Preview Draft'}</span>
          </button>

          <button
            onClick={handleSave}
            disabled={isSaving || isPublishing || isDiscarding}
            className="px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-white/5 border border-white/15 text-white hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-1.5"
          >
            {isSaving ? (
              <Loader2 className="w-3.5 h-3.5 text-[#00F0FF] animate-spin" />
            ) : (
              <Save className="w-3.5 h-3.5 text-[#00F0FF]" />
            )}
            <span>{isSaving ? 'Saving...' : 'Save Draft'}</span>
          </button>

          <button
            onClick={handleDiscard}
            disabled={isSaving || isPublishing || isDiscarding}
            className="px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-amber-950/40 border border-amber-500/30 text-amber-300 hover:bg-amber-900/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-1.5"
          >
            {isDiscarding ? (
              <Loader2 className="w-3.5 h-3.5 text-amber-300 animate-spin" />
            ) : (
              <RotateCcw className="w-3.5 h-3.5" />
            )}
            <span>{isDiscarding ? 'Restoring...' : 'Discard'}</span>
          </button>

          <button
            onClick={handlePublish}
            disabled={isSaving || isPublishing || isDiscarding}
            className="px-5 py-2 rounded-xl text-xs font-black uppercase tracking-widest bg-[#00F0FF] text-black shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:scale-105 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all flex items-center gap-2"
          >
            {isPublishing ? (
              <>
                <Loader2 className="w-4 h-4 text-black animate-spin" />
                <span>Publishing...</span>
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5 fill-black" />
                <span>Publish Changes</span>
              </>
            )}
          </button>

          <button
            onClick={logout}
            className="p-2 rounded-xl bg-red-950/40 border border-red-500/30 text-red-400 hover:bg-red-900/50 hover:text-red-200 transition-all ml-2"
            title="Logout Owner Mode"
          >
            <LogOut className="w-4 h-4" />
          </button>

          <button
            onClick={() => setOwnerDashboardOpen(false)}
            className="p-2 rounded-xl bg-white/5 border border-white/10 text-white/60 hover:text-white transition-all"
            title="Close Dashboard view"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        
        {/* Navigation Sidebar */}
        <aside className="w-full md:w-64 bg-[#08080c] border-b md:border-b-0 md:border-r border-white/10 p-4 shrink-0 flex md:flex-col gap-2 overflow-x-auto md:overflow-y-auto">
          {[
            { id: 'enquiries', label: `Enquiries (${enquiries.length})`, icon: MessageSquare },
            { id: 'services', label: 'Website Services', icon: Layers },
            { id: 'content', label: 'Content & Copy', icon: FileText },
            { id: 'pricing', label: 'Pricing Plans', icon: DollarSign },
            { id: 'seo', label: 'SEO & Schemas', icon: Globe },
            { id: 'forms', label: 'Forms & Fields', icon: FormInput },
            { id: 'theme', label: 'Theme & Brand', icon: Palette },
            { id: 'buttons', label: 'Buttons & CTAs', icon: LinkIcon }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-3 rounded-xl text-xs font-extrabold uppercase tracking-wider flex items-center gap-2.5 transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-[#00F0FF] text-black shadow-[0_0_15px_rgba(0,240,255,0.3)]'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <tab.icon className={`w-4 h-4 ${activeTab === tab.id ? 'text-black' : 'text-[#00F0FF]'}`} />
              <span>{tab.label}</span>
            </button>
          ))}
        </aside>

        {/* Tab Content Workspace */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-8 bg-[#050505]">
          
          {/* TAB 0: CUSTOMER ENQUIRIES & LEAD INBOX */}
          {activeTab === 'enquiries' && (
            <div className="space-y-6 max-w-6xl mx-auto">
              <div className="flex items-center justify-between flex-wrap gap-4 bg-[#0a0a0e] border border-white/10 rounded-2xl p-6">
                <div>
                  <h3 className="text-xl font-black uppercase text-white tracking-tight flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-[#00F0FF]" />
                    Customer Enquiries & Submissions ({enquiries.length})
                  </h3>
                  <p className="text-xs text-gray-400 mt-1">
                    Real-time leads submitted via Project Wizard, VIP Callbacks, and Contact forms stored securely in Firestore.
                  </p>
                </div>
                <div className="px-3 py-1.5 rounded-full bg-[#00F0FF]/15 border border-[#00F0FF] text-[#00F0FF] text-xs font-mono font-bold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Real-time Sync Active</span>
                </div>
              </div>

              {enquiries.length === 0 ? (
                <div className="bg-[#0a0a0e] border border-white/10 rounded-2xl p-12 text-center space-y-3">
                  <MessageSquare className="w-12 h-12 text-gray-600 mx-auto" />
                  <h4 className="text-lg font-bold text-gray-300">No Enquiries Received Yet</h4>
                  <p className="text-xs text-gray-500 max-w-md mx-auto">
                    When visitors submit project requirements, callbacks, or quote requests, they will instantly appear here.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {enquiries.map((e, idx) => (
                    <div key={e.id || idx} className="bg-[#0a0a0e] border border-white/10 rounded-2xl p-5 space-y-3 hover:border-[#00F0FF]/50 transition-all shadow-lg">
                      <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                        <div className="flex items-center gap-2">
                          <span className="w-8 h-8 rounded-full bg-[#00F0FF]/20 text-[#00F0FF] font-black text-xs flex items-center justify-center border border-[#00F0FF]/40">
                            #{enquiries.length - idx}
                          </span>
                          <div>
                            <div className="text-sm font-extrabold text-white">{e.name || 'Anonymous Client'}</div>
                            <div className="text-[10px] font-mono text-gray-400">
                              {e.createdAt ? new Date(e.createdAt).toLocaleString() : 'Recent'}
                            </div>
                          </div>
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/30 text-[10px] font-mono uppercase font-bold">
                          {e.source || 'Website'}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs">
                        {e.phone && (
                          <div className="flex items-center gap-1.5 text-gray-300 bg-white/5 p-2 rounded-xl">
                            <Phone className="w-3.5 h-3.5 text-[#00F0FF]" />
                            <a href={`tel:${e.phone}`} className="hover:underline font-mono">{e.phone}</a>
                          </div>
                        )}
                        {e.email && (
                          <div className="flex items-center gap-1.5 text-gray-300 bg-white/5 p-2 rounded-xl truncate">
                            <Mail className="w-3.5 h-3.5 text-[#00F0FF] shrink-0" />
                            <a href={`mailto:${e.email}`} className="hover:underline truncate font-mono">{e.email}</a>
                          </div>
                        )}
                        {e.budget && (
                          <div className="text-gray-300 bg-white/5 p-2 rounded-xl col-span-2">
                            <span className="text-gray-500 font-bold uppercase text-[10px] block">Estimated Budget:</span>
                            <span className="text-emerald-400 font-bold">{e.budget}</span>
                          </div>
                        )}
                        {e.timeline && (
                          <div className="text-gray-300 bg-white/5 p-2 rounded-xl col-span-2">
                            <span className="text-gray-500 font-bold uppercase text-[10px] block">Desired Timeline:</span>
                            <span className="text-cyan-300 font-bold">{e.timeline}</span>
                          </div>
                        )}
                      </div>

                      {e.notes && (
                        <div className="bg-black/60 border border-white/5 p-3 rounded-xl text-xs text-gray-300 leading-relaxed font-mono whitespace-pre-wrap">
                          <span className="text-gray-500 font-bold uppercase text-[10px] block mb-1">Project Brief / Notes:</span>
                          {e.notes}
                        </div>
                      )}

                      {e.phone && (
                        <a
                          href={`https://wa.me/${e.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello ${e.name}! Thank you for reaching out to Rare Code Agency regarding your project enquiry.`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full py-2.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 hover:bg-emerald-500 hover:text-black transition-all font-bold text-xs flex items-center justify-center gap-2 mt-2"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Reply to Client on WhatsApp</span>
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 1: WEBSITE SERVICES & CATEGORIES */}
          {activeTab === 'services' && (
            <div className="space-y-10 max-w-6xl mx-auto">
              
              {/* Category Management */}
              <div className="bg-[#0a0a0e] border border-white/10 rounded-2xl p-6 space-y-6">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <h3 className="text-lg font-black uppercase text-white tracking-tight flex items-center gap-2">
                      <Layers className="w-5 h-5 text-[#00F0FF]" />
                      Website Category Management
                    </h3>
                    <p className="text-xs text-gray-400">
                      Add, remove, hide/show, or reorder website categories across the catalog.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="New Category Name..."
                      value={newCategoryName}
                      onChange={(e) => setNewCategoryName(e.target.value)}
                      className="px-3.5 py-2 bg-white/5 border border-white/15 rounded-xl text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#00F0FF]"
                    />
                    <button
                      onClick={() => {
                        if (newCategoryName.trim()) {
                          addCategory(newCategoryName.trim());
                          setNewCategoryName('');
                        }
                      }}
                      className="px-4 py-2 bg-[#00F0FF] text-black font-black text-xs uppercase tracking-wider rounded-xl flex items-center gap-1"
                    >
                      <Plus className="w-4 h-4" />
                      Add
                    </button>
                  </div>
                </div>

                {/* Categories List */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {draftData.categories.map((cat, idx) => (
                    <div
                      key={cat.id}
                      className={`p-3.5 rounded-xl border flex items-center justify-between gap-2 transition-all ${
                        cat.isHidden 
                          ? 'bg-red-950/20 border-red-500/30 opacity-60' 
                          : 'bg-white/5 border-white/10'
                      }`}
                    >
                      <span className="text-xs font-bold text-white truncate">
                        {idx + 1}. {cat.name}
                      </span>

                      <div className="flex items-center gap-1 shrink-0">
                        {/* Move Up */}
                        <button
                          disabled={idx === 0}
                          onClick={() => {
                            const newCats = [...draftData.categories];
                            const temp = newCats[idx];
                            newCats[idx] = newCats[idx - 1];
                            newCats[idx - 1] = temp;
                            reorderCategories(newCats);
                          }}
                          className="p-1 rounded bg-white/5 hover:bg-white/10 text-white/70 disabled:opacity-30"
                          title="Move Up"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>

                        {/* Move Down */}
                        <button
                          disabled={idx === draftData.categories.length - 1}
                          onClick={() => {
                            const newCats = [...draftData.categories];
                            const temp = newCats[idx];
                            newCats[idx] = newCats[idx + 1];
                            newCats[idx + 1] = temp;
                            reorderCategories(newCats);
                          }}
                          className="p-1 rounded bg-white/5 hover:bg-white/10 text-white/70 disabled:opacity-30"
                          title="Move Down"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>

                        {/* Hide / Show */}
                        <button
                          onClick={() => toggleHideCategory(cat.id)}
                          className="p-1 rounded bg-white/5 hover:bg-white/10 text-white/70"
                          title={cat.isHidden ? 'Show Category' : 'Hide Category'}
                        >
                          {cat.isHidden ? <EyeOff className="w-3.5 h-3.5 text-red-400" /> : <Eye className="w-3.5 h-3.5 text-[#00F0FF]" />}
                        </button>

                        {/* Remove */}
                        <button
                          onClick={() => removeCategory(cat.id)}
                          className="p-1 rounded bg-red-950/50 text-red-400 hover:bg-red-900"
                          title="Delete Category"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Service Items Management */}
              <div className="bg-[#0a0a0e] border border-white/10 rounded-2xl p-6 space-y-6">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <h3 className="text-lg font-black uppercase text-white tracking-tight flex items-center gap-2">
                      <DollarSign className="w-5 h-5 text-[#00F0FF]" />
                      Services & Price Manager ({draftData.services.length} Services)
                    </h3>
                    <p className="text-xs text-gray-400">
                      Edit service names, prices, descriptions, and popular features directly.
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      const newSvc: ServiceItem = {
                        id: `svc-${Date.now()}`,
                        title: 'New Enterprise Service',
                        categoryGroup: 'AI & Custom',
                        type: 'Website',
                        description: 'Custom service description engineered for enterprise client needs.',
                        popularFeatures: ['Feature 1', 'Feature 2', 'Feature 3'],
                        startingPrice: '₹19,999 / $249',
                        estimatedDelivery: '3-5 Days',
                        iconName: 'Sparkles'
                      };
                      updateDraft(prev => ({ ...prev, services: [newSvc, ...prev.services] }));
                    }}
                    className="px-4 py-2 bg-[#00F0FF] text-black font-black text-xs uppercase tracking-wider rounded-xl flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    Add New Service
                  </button>
                </div>

                <div className="space-y-3">
                  {draftData.services.map((svc) => (
                    <div
                      key={svc.id}
                      className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:border-[#00F0FF]/50 transition-all"
                    >
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-bold text-white">{svc.title}</span>
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#00F0FF]/15 text-[#00F0FF]">
                            {svc.categoryGroup}
                          </span>
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/10 text-gray-300">
                            {svc.type}
                          </span>
                        </div>
                        <p className="text-xs text-gray-400 line-clamp-1">{svc.description}</p>
                      </div>

                      <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto justify-between sm:justify-end">
                        <div className="text-right">
                          <div className="text-[10px] text-gray-500 uppercase">Price</div>
                          <input
                            type="text"
                            value={svc.startingPrice}
                            onChange={(e) => {
                              const val = e.target.value;
                              updateDraft(prev => ({
                                ...prev,
                                services: prev.services.map(s => s.id === svc.id ? { ...s, startingPrice: val } : s)
                              }));
                            }}
                            className="w-32 px-2.5 py-1 bg-black/60 border border-white/20 rounded-lg text-xs font-bold text-[#00F0FF] text-right focus:outline-none focus:border-[#00F0FF]"
                          />
                        </div>

                        <button
                          onClick={() => setEditingService(svc)}
                          className="px-3 py-1.5 bg-white/10 text-xs font-bold text-white rounded-lg hover:bg-white/20 flex items-center gap-1"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          Edit
                        </button>

                        <button
                          onClick={() => {
                            updateDraft(prev => ({
                              ...prev,
                              services: prev.services.filter(s => s.id !== svc.id)
                            }));
                          }}
                          className="p-1.5 bg-red-950/50 text-red-400 hover:bg-red-900 rounded-lg"
                          title="Delete Service"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: CONTENT MANAGEMENT */}
          {activeTab === 'content' && (
            <div className="space-y-8 max-w-6xl mx-auto">
              
              {/* Hero Section Copy */}
              <div className="bg-[#0a0a0e] border border-white/10 rounded-2xl p-6 space-y-4">
                <h3 className="text-lg font-black uppercase text-white tracking-tight flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#00F0FF]" />
                  Homepage Hero Section Copy
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-gray-400 mb-1">Badge Text</label>
                    <input
                      type="text"
                      value={draftData.hero.badgeText}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateDraft(prev => ({ ...prev, hero: { ...prev.hero, badgeText: val } }));
                      }}
                      className="w-full px-3.5 py-2 bg-white/5 border border-white/15 rounded-xl text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-gray-400 mb-1">Title Highlight Text</label>
                    <input
                      type="text"
                      value={draftData.hero.titleHighlight}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateDraft(prev => ({ ...prev, hero: { ...prev.hero, titleHighlight: val } }));
                      }}
                      className="w-full px-3.5 py-2 bg-white/5 border border-white/15 rounded-xl text-xs text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-gray-400 mb-1">Typing Subtitles (1 per line)</label>
                  <textarea
                    rows={3}
                    value={draftData.hero.subtitles.join('\n')}
                    onChange={(e) => {
                      const subs = e.target.value.split('\n');
                      updateDraft(prev => ({ ...prev, hero: { ...prev.hero, subtitles: subs } }));
                    }}
                    className="w-full p-3 bg-white/5 border border-white/15 rounded-xl text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Contact Information */}
              <div className="bg-[#0a0a0e] border border-white/10 rounded-2xl p-6 space-y-4">
                <h3 className="text-lg font-black uppercase text-white tracking-tight flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-[#00F0FF]" />
                  Contact Information & WhatsApp Number
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-gray-400 mb-1">WhatsApp Display Number</label>
                    <input
                      type="text"
                      value={draftData.contact.whatsappNumber}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateDraft(prev => ({ ...prev, contact: { ...prev.contact, whatsappNumber: val } }));
                      }}
                      className="w-full px-3.5 py-2 bg-white/5 border border-white/15 rounded-xl text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-gray-400 mb-1">WhatsApp Raw Number (No +, spaces, e.g. 918979143560)</label>
                    <input
                      type="text"
                      value={draftData.contact.whatsappRawNumber}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateDraft(prev => ({ ...prev, contact: { ...prev.contact, whatsappRawNumber: val } }));
                      }}
                      className="w-full px-3.5 py-2 bg-white/5 border border-white/15 rounded-xl text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-gray-400 mb-1">Official Email Address</label>
                    <input
                      type="text"
                      value={draftData.contact.email}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateDraft(prev => ({ ...prev, contact: { ...prev.contact, email: val } }));
                      }}
                      className="w-full px-3.5 py-2 bg-white/5 border border-white/15 rounded-xl text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-gray-400 mb-1">Company Physical Address</label>
                    <input
                      type="text"
                      value={draftData.contact.address}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateDraft(prev => ({ ...prev, contact: { ...prev.contact, address: val } }));
                      }}
                      className="w-full px-3.5 py-2 bg-white/5 border border-white/15 rounded-xl text-xs text-white"
                    />
                  </div>
                </div>
              </div>

              {/* Portfolio Items */}
              <div className="bg-[#0a0a0e] border border-white/10 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-black uppercase text-white tracking-tight flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#00F0FF]" />
                    Portfolio Showcase Projects ({draftData.portfolio.length})
                  </h3>

                  <button
                    onClick={() => {
                      const newP: PortfolioItem = {
                        id: `port-${Date.now()}`,
                        title: 'New Client Enterprise Project',
                        clientCategory: 'Software & Tech',
                        tagline: 'High-speed web app delivering outstanding revenue expansion.',
                        metrics: '+200% ROI | 100k Users',
                        techStack: ['React', 'TypeScript', 'Tailwind', 'Node.js'],
                        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
                        description: 'Detailed description of the project deliverables.'
                      };
                      updateDraft(prev => ({ ...prev, portfolio: [newP, ...prev.portfolio] }));
                    }}
                    className="px-3.5 py-1.5 bg-[#00F0FF] text-black font-extrabold text-xs uppercase rounded-xl flex items-center gap-1"
                  >
                    <Plus className="w-4 h-4" /> Add Project
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {draftData.portfolio.map((item) => (
                    <div key={item.id} className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-white">{item.title}</span>
                        <button
                          onClick={() => {
                            updateDraft(prev => ({ ...prev, portfolio: prev.portfolio.filter(p => p.id !== item.id) }));
                          }}
                          className="text-red-400 hover:text-red-300"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="space-y-2">
                        <input
                          type="text"
                          value={item.title}
                          onChange={(e) => {
                            const val = e.target.value;
                            updateDraft(prev => ({
                              ...prev,
                              portfolio: prev.portfolio.map(p => p.id === item.id ? { ...p, title: val } : p)
                            }));
                          }}
                          className="w-full px-3 py-1.5 bg-black/50 border border-white/15 rounded-lg text-xs text-white"
                          placeholder="Project Title"
                        />

                        <input
                          type="text"
                          value={item.image}
                          onChange={(e) => {
                            const val = e.target.value;
                            updateDraft(prev => ({
                              ...prev,
                              portfolio: prev.portfolio.map(p => p.id === item.id ? { ...p, image: val } : p)
                            }));
                          }}
                          className="w-full px-3 py-1.5 bg-black/50 border border-white/15 rounded-lg text-xs text-white"
                          placeholder="Image URL (Unsplash or direct screenshot)"
                        />

                        <input
                          type="text"
                          value={item.metrics}
                          onChange={(e) => {
                            const val = e.target.value;
                            updateDraft(prev => ({
                              ...prev,
                              portfolio: prev.portfolio.map(p => p.id === item.id ? { ...p, metrics: val } : p)
                            }));
                          }}
                          className="w-full px-3 py-1.5 bg-black/50 border border-white/15 rounded-lg text-xs font-mono text-[#00F0FF]"
                          placeholder="Metrics / Results"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 3: PRICING PLANS */}
          {activeTab === 'pricing' && (
            <div className="space-y-8 max-w-6xl mx-auto">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-black uppercase text-white tracking-tight flex items-center gap-2">
                    <DollarSign className="w-6 h-6 text-[#00F0FF]" />
                    Pricing Package Architecture
                  </h3>
                  <p className="text-xs text-gray-400">
                    Edit Basic, Standard, Premium packages or create unlimited custom plans.
                  </p>
                </div>

                <button
                  onClick={() => {
                    const newPlan: PricingPlanItem = {
                      id: `plan-${Date.now()}`,
                      name: 'Custom Tailored Plan',
                      price: '₹39,999 / $499',
                      delivery: '5-7 Days',
                      badge: 'Custom',
                      description: 'Specialized package tailored for high-ticket enterprise clients.',
                      features: ['Custom Feature 1', 'Custom Feature 2', 'Dedicated Developer'],
                      isCustom: true
                    };
                    updateDraft(prev => ({ ...prev, packages: [...prev.packages, newPlan] }));
                  }}
                  className="px-4 py-2 bg-[#00F0FF] text-black font-extrabold text-xs uppercase rounded-xl flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" /> Add Custom Plan
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {draftData.packages.map((pkg) => (
                  <div key={pkg.id} className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <input
                          type="text"
                          value={pkg.name}
                          onChange={(e) => {
                            const val = e.target.value;
                            updateDraft(prev => ({
                              ...prev,
                              packages: prev.packages.map(p => p.id === pkg.id ? { ...p, name: val } : p)
                            }));
                          }}
                          className="font-black text-sm bg-black/60 border border-white/20 p-2 rounded-lg text-white w-full mr-2"
                        />

                        {pkg.isCustom && (
                          <button
                            onClick={() => {
                              updateDraft(prev => ({
                                ...prev,
                                packages: prev.packages.filter(p => p.id !== pkg.id)
                              }));
                            }}
                            className="text-red-400 hover:text-red-300"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-[10px] text-gray-400">Price</label>
                          <input
                            type="text"
                            value={pkg.price}
                            onChange={(e) => {
                              const val = e.target.value;
                              updateDraft(prev => ({
                                ...prev,
                                packages: prev.packages.map(p => p.id === pkg.id ? { ...p, price: val } : p)
                              }));
                            }}
                            className="w-full p-2 bg-black/60 border border-white/20 rounded-lg text-xs font-bold text-[#00F0FF]"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] text-gray-400">Delivery Time</label>
                          <input
                            type="text"
                            value={pkg.delivery}
                            onChange={(e) => {
                              const val = e.target.value;
                              updateDraft(prev => ({
                                ...prev,
                                packages: prev.packages.map(p => p.id === pkg.id ? { ...p, delivery: val } : p)
                              }));
                            }}
                            className="w-full p-2 bg-black/60 border border-white/20 rounded-lg text-xs text-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] text-gray-400">Package Description</label>
                        <textarea
                          rows={2}
                          value={pkg.description}
                          onChange={(e) => {
                            const val = e.target.value;
                            updateDraft(prev => ({
                              ...prev,
                              packages: prev.packages.map(p => p.id === pkg.id ? { ...p, description: val } : p)
                            }));
                          }}
                          className="w-full p-2 bg-black/60 border border-white/20 rounded-lg text-xs text-gray-300"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] text-gray-400">Included Features (1 per line)</label>
                        <textarea
                          rows={5}
                          value={pkg.features.join('\n')}
                          onChange={(e) => {
                            const feats = e.target.value.split('\n');
                            updateDraft(prev => ({
                              ...prev,
                              packages: prev.packages.map(p => p.id === pkg.id ? { ...p, features: feats } : p)
                            }));
                          }}
                          className="w-full p-2 bg-black/60 border border-white/20 rounded-lg text-xs text-white font-mono"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: SEO & SCHEMAS */}
          {activeTab === 'seo' && (
            <div className="space-y-6 max-w-5xl mx-auto bg-[#0a0a0e] border border-white/10 rounded-2xl p-6">
              <h3 className="text-lg font-black uppercase text-white tracking-tight flex items-center gap-2">
                <Globe className="w-5 h-5 text-[#00F0FF]" />
                SEO Metadata, Open Graph & Structured Schema Hub
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-mono text-[#00F0FF] mb-1">SEO Page Title</label>
                  <input
                    type="text"
                    value={draftData.seo.title}
                    onChange={(e) => {
                      const val = e.target.value;
                      updateDraft(prev => ({ ...prev, seo: { ...prev.seo, title: val } }));
                    }}
                    className="w-full p-3 bg-white/5 border border-white/15 rounded-xl text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#00F0FF] mb-1">Meta Description</label>
                  <textarea
                    rows={2}
                    value={draftData.seo.metaDescription}
                    onChange={(e) => {
                      const val = e.target.value;
                      updateDraft(prev => ({ ...prev, seo: { ...prev.seo, metaDescription: val } }));
                    }}
                    className="w-full p-3 bg-white/5 border border-white/15 rounded-xl text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#00F0FF] mb-1">Meta Keywords (Comma separated)</label>
                  <input
                    type="text"
                    value={draftData.seo.keywords}
                    onChange={(e) => {
                      const val = e.target.value;
                      updateDraft(prev => ({ ...prev, seo: { ...prev.seo, keywords: val } }));
                    }}
                    className="w-full p-3 bg-white/5 border border-white/15 rounded-xl text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#00F0FF] mb-1">Schema.org JSON-LD Markup</label>
                  <textarea
                    rows={6}
                    value={draftData.seo.schemaMarkup}
                    onChange={(e) => {
                      const val = e.target.value;
                      updateDraft(prev => ({ ...prev, seo: { ...prev.seo, schemaMarkup: val } }));
                    }}
                    className="w-full p-3 bg-black/80 border border-white/15 rounded-xl text-xs text-emerald-400 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#00F0FF] mb-1">Sitemap.xml Raw Content</label>
                  <textarea
                    rows={4}
                    value={draftData.seo.sitemapContent}
                    onChange={(e) => {
                      const val = e.target.value;
                      updateDraft(prev => ({ ...prev, seo: { ...prev.seo, sitemapContent: val } }));
                    }}
                    className="w-full p-3 bg-black/80 border border-white/15 rounded-xl text-xs text-cyan-300 font-mono"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: FORMS & FIELDS */}
          {activeTab === 'forms' && (
            <div className="space-y-6 max-w-5xl mx-auto bg-[#0a0a0e] border border-white/10 rounded-2xl p-6">
              <h3 className="text-lg font-black uppercase text-white tracking-tight flex items-center gap-2">
                <FormInput className="w-5 h-5 text-[#00F0FF]" />
                Project Inquiry Wizard & Form Options
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-mono text-[#00F0FF] mb-1">Budget Ranges (1 per line)</label>
                  <textarea
                    rows={4}
                    value={draftData.formConfig.budgetRanges.join('\n')}
                    onChange={(e) => {
                      const ranges = e.target.value.split('\n');
                      updateDraft(prev => ({ ...prev, formConfig: { ...prev.formConfig, budgetRanges: ranges } }));
                    }}
                    className="w-full p-3 bg-white/5 border border-white/15 rounded-xl text-xs text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#00F0FF] mb-1">Project Delivery Timelines (1 per line)</label>
                  <textarea
                    rows={3}
                    value={draftData.formConfig.timelines.join('\n')}
                    onChange={(e) => {
                      const tls = e.target.value.split('\n');
                      updateDraft(prev => ({ ...prev, formConfig: { ...prev.formConfig, timelines: tls } }));
                    }}
                    className="w-full p-3 bg-white/5 border border-white/15 rounded-xl text-xs text-white font-mono"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: THEME & BRAND */}
          {activeTab === 'theme' && (
            <div className="space-y-6 max-w-5xl mx-auto bg-[#0a0a0e] border border-white/10 rounded-2xl p-6">
              <h3 className="text-lg font-black uppercase text-white tracking-tight flex items-center gap-2">
                <Palette className="w-5 h-5 text-[#00F0FF]" />
                Theme Colors, Logo & Background Customization
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-gray-400 mb-1">Primary Neon Glow Color</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={draftData.theme.primaryColor}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateDraft(prev => ({ ...prev, theme: { ...prev.theme, primaryColor: val } }));
                      }}
                      className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-none"
                    />
                    <input
                      type="text"
                      value={draftData.theme.primaryColor}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateDraft(prev => ({ ...prev, theme: { ...prev.theme, primaryColor: val } }));
                      }}
                      className="flex-1 p-2 bg-white/5 border border-white/15 rounded-xl text-xs font-mono text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-gray-400 mb-1">Secondary Accent Color</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={draftData.theme.secondaryColor}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateDraft(prev => ({ ...prev, theme: { ...prev.theme, secondaryColor: val } }));
                      }}
                      className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-none"
                    />
                    <input
                      type="text"
                      value={draftData.theme.secondaryColor}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateDraft(prev => ({ ...prev, theme: { ...prev.theme, secondaryColor: val } }));
                      }}
                      className="flex-1 p-2 bg-white/5 border border-white/15 rounded-xl text-xs font-mono text-white"
                    />
                  </div>
                </div>

                <div className="col-span-2">
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-mono text-gray-400">Agency Logo URL</label>
                    <button
                      type="button"
                      onClick={() => {
                        updateDraft(prev => ({ ...prev, theme: { ...prev.theme, logoUrl: LOGO_URL } }));
                        showToast('Reset to official Rare Code Agency logo');
                      }}
                      className="text-[10px] text-[#00F0FF] underline hover:text-white transition-colors"
                    >
                      Reset to Official Logo
                    </button>
                  </div>
                  <div className="flex gap-3 items-center">
                    <input
                      type="text"
                      value={draftData.theme.logoUrl}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateDraft(prev => ({ ...prev, theme: { ...prev.theme, logoUrl: val } }));
                      }}
                      className="flex-1 p-3 bg-white/5 border border-white/15 rounded-xl text-xs text-white"
                      placeholder="Enter logo image URL..."
                    />
                    <div className="w-10 h-10 rounded-xl overflow-hidden border border-[#00F0FF]/50 p-0.5 bg-black flex items-center justify-center shrink-0">
                      <img
                        src={draftData.theme?.logoUrl || LOGO_URL}
                        alt="Logo Preview"
                        className="w-full h-full object-contain rounded-lg"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).src = LOGO_URL;
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: BUTTONS & CTAS */}
          {activeTab === 'buttons' && (
            <div className="space-y-6 max-w-5xl mx-auto bg-[#0a0a0e] border border-white/10 rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-black uppercase text-white tracking-tight flex items-center gap-2">
                  <LinkIcon className="w-5 h-5 text-[#00F0FF]" />
                  Global CTA Buttons & Labels
                </h3>

                <button
                  onClick={() => {
                    const newBtn = {
                      id: `btn-${Date.now()}`,
                      name: 'Custom CTA Button',
                      label: 'Click Here',
                      color: '#00F0FF',
                      textColor: '#000000',
                      link: '#wizard'
                    };
                    updateDraft(prev => ({ ...prev, buttons: [...prev.buttons, newBtn] }));
                  }}
                  className="px-3.5 py-1.5 bg-[#00F0FF] text-black font-extrabold text-xs uppercase rounded-xl flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" /> Add Button
                </button>
              </div>

              <div className="space-y-4">
                {draftData.buttons.map((btn) => (
                  <div key={btn.id} className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col sm:flex-row items-center gap-4 justify-between">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full">
                      <input
                        type="text"
                        value={btn.name}
                        onChange={(e) => {
                          const val = e.target.value;
                          updateDraft(prev => ({
                            ...prev,
                            buttons: prev.buttons.map(b => b.id === btn.id ? { ...b, name: val } : b)
                          }));
                        }}
                        className="p-2 bg-black/60 border border-white/15 rounded-lg text-xs font-bold text-white"
                        placeholder="Button ID Name"
                      />

                      <input
                        type="text"
                        value={btn.label}
                        onChange={(e) => {
                          const val = e.target.value;
                          updateDraft(prev => ({
                            ...prev,
                            buttons: prev.buttons.map(b => b.id === btn.id ? { ...b, label: val } : b)
                          }));
                        }}
                        className="p-2 bg-black/60 border border-white/15 rounded-lg text-xs text-[#00F0FF] font-bold"
                        placeholder="Button Display Label"
                      />

                      <input
                        type="text"
                        value={btn.link}
                        onChange={(e) => {
                          const val = e.target.value;
                          updateDraft(prev => ({
                            ...prev,
                            buttons: prev.buttons.map(b => b.id === btn.id ? { ...b, link: val } : b)
                          }));
                        }}
                        className="p-2 bg-black/60 border border-white/15 rounded-lg text-xs text-gray-300 font-mono"
                        placeholder="Link or Anchor"
                      />
                    </div>

                    <button
                      onClick={() => {
                        updateDraft(prev => ({ ...prev, buttons: prev.buttons.filter(b => b.id !== btn.id) }));
                      }}
                      className="p-2 bg-red-950/50 text-red-400 hover:bg-red-900 rounded-lg shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </main>
      </div>

      {/* Edit Service Modal */}
      {editingService && (
        <div className="fixed inset-0 z-[110] bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0a0a0e] border border-[#00F0FF]/40 rounded-2xl p-6 w-full max-w-lg space-y-4">
            <h4 className="font-black text-base text-white uppercase">Edit Service Details</h4>

            <div>
              <label className="text-xs text-gray-400">Service Title</label>
              <input
                type="text"
                value={editingService.title}
                onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                className="w-full p-2.5 bg-white/5 border border-white/15 rounded-xl text-xs text-white"
              />
            </div>

            <div>
              <label className="text-xs text-gray-400">Starting Price</label>
              <input
                type="text"
                value={editingService.startingPrice}
                onChange={(e) => setEditingService({ ...editingService, startingPrice: e.target.value })}
                className="w-full p-2.5 bg-white/5 border border-white/15 rounded-xl text-xs text-[#00F0FF] font-bold"
              />
            </div>

            <div>
              <label className="text-xs text-gray-400">Description</label>
              <textarea
                rows={3}
                value={editingService.description}
                onChange={(e) => setEditingService({ ...editingService, description: e.target.value })}
                className="w-full p-2.5 bg-white/5 border border-white/15 rounded-xl text-xs text-white"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setEditingService(null)}
                className="px-4 py-2 bg-white/10 text-xs font-bold rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  updateDraft(prev => ({
                    ...prev,
                    services: prev.services.map(s => s.id === editingService.id ? editingService : s)
                  }));
                  setEditingService(null);
                }}
                className="px-4 py-2 bg-[#00F0FF] text-black font-black text-xs uppercase rounded-xl"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
