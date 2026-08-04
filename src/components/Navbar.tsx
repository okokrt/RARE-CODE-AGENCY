import React, { useState } from 'react';
import { useOwner } from '../context/OwnerContext';
import { LOGO_URL } from '../assets/logo';
import { Menu, X, Sparkles, Code2, ChevronRight, Layers, HelpCircle, FileText, Lock, LayoutDashboard, MessageSquare } from 'lucide-react';

interface NavbarProps {
  activeTab: 'home' | 'services' | 'seo' | 'pricing' | 'portfolio';
  setActiveTab: (tab: 'home' | 'services' | 'seo' | 'pricing' | 'portfolio') => void;
  onOpenWizard: (prefilledService?: string) => void;
  onOpenCategoriesModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenWizard,
  onOpenCategoriesModal
}) => {
  const { data, isOwnerMode, setLoginModalOpen, setOwnerDashboardOpen } = useOwner();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (tab: 'home' | 'services' | 'seo' | 'pricing' | 'portfolio') => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const contact = data.contact;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#050505]/85 backdrop-blur-md transition-all">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-2">
        
        {/* Logo & Brand Name */}
        <button 
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 sm:gap-3 group text-left focus:outline-none shrink-0"
        >
          <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-xl overflow-hidden border border-[#00F0FF]/50 p-0.5 bg-black flex items-center justify-center shadow-[0_0_15px_rgba(0,240,255,0.4)] group-hover:scale-105 transition-transform duration-300 shrink-0">
            <img 
              src={data.theme?.logoUrl || LOGO_URL} 
              alt="Rare Code Agency Logo" 
              className="w-full h-full object-contain bg-black rounded-lg"
              loading="eager"
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = LOGO_URL;
              }}
            />
          </div>
          <div>
            <div className="text-base sm:text-xl font-extrabold tracking-tighter text-white uppercase flex items-center gap-1 group-hover:text-[#00F0FF] transition-colors leading-none">
              {contact.companyName || 'RARE CODE'}<span className="text-[#00F0FF]">.</span>
            </div>
            <div className="text-[9px] sm:text-[10px] font-mono tracking-widest text-white/50 uppercase mt-0.5">
              AGENCY • SOFTWARE
            </div>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-xs font-semibold tracking-widest uppercase text-white/60">
          <button
            onClick={() => handleNavClick('home')}
            className={`transition-colors py-1 ${
              activeTab === 'home'
                ? 'text-[#00F0FF] font-bold border-b-2 border-[#00F0FF]'
                : 'hover:text-white'
            }`}
          >
            Home
          </button>

          <button
            onClick={() => handleNavClick('services')}
            className={`transition-colors py-1 flex items-center gap-1.5 ${
              activeTab === 'services'
                ? 'text-[#00F0FF] font-bold border-b-2 border-[#00F0FF]'
                : 'hover:text-white'
            }`}
          >
            Services
            <span className="px-1.5 py-0.5 rounded-full bg-white/10 text-[#00F0FF] text-[9px] font-mono">{data.services.length}+</span>
          </button>

          <button
            onClick={() => handleNavClick('portfolio')}
            className={`transition-colors py-1 ${
              activeTab === 'portfolio'
                ? 'text-[#00F0FF] font-bold border-b-2 border-[#00F0FF]'
                : 'hover:text-white'
            }`}
          >
            Portfolio
          </button>

          <button
            onClick={() => handleNavClick('pricing')}
            className={`transition-colors py-1 ${
              activeTab === 'pricing'
                ? 'text-[#00F0FF] font-bold border-b-2 border-[#00F0FF]'
                : 'hover:text-white'
            }`}
          >
            Pricing Tool
          </button>

          <button
            onClick={() => handleNavClick('seo')}
            className={`transition-colors py-1 ${
              activeTab === 'seo'
                ? 'text-[#00F0FF] font-bold border-b-2 border-[#00F0FF]'
                : 'hover:text-white'
            }`}
          >
            SEO Hub
          </button>
        </nav>

        {/* Desktop Header Action Buttons */}
        <div className="hidden lg:flex items-center gap-2.5 xl:gap-3">
          <button
            onClick={onOpenCategoriesModal}
            className="px-3.5 py-2 bg-white/5 border border-white/20 rounded-full text-xs uppercase tracking-widest font-bold text-white/80 hover:bg-[#00F0FF] hover:text-black hover:border-[#00F0FF] transition-all flex items-center gap-1.5"
          >
            <Layers className="w-3.5 h-3.5" />
            Categories
          </button>

          <button
            onClick={() => onOpenWizard()}
            className="px-5 py-2 bg-[#00F0FF] text-black font-black uppercase tracking-widest text-xs rounded-full shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-black" />
            <span>Launch Project</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>

          {/* Owner Mode Button (Desktop) */}
          {isOwnerMode ? (
            <button
              onClick={() => setOwnerDashboardOpen(true)}
              className="px-3.5 py-2 rounded-full bg-black/80 backdrop-blur-md border border-[#00F0FF] text-[#00F0FF] font-mono text-xs font-bold tracking-wider uppercase flex items-center gap-1.5 hover:bg-[#00F0FF] hover:text-black transition-all shadow-[0_0_15px_rgba(0,240,255,0.4)] hover:shadow-[0_0_25px_rgba(0,240,255,0.7)] hover:scale-105 active:scale-95 shrink-0"
              title="Open Owner Dashboard"
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Owner Dashboard</span>
            </button>
          ) : (
            <button
              onClick={() => setLoginModalOpen(true)}
              className="group relative px-3.5 py-2 rounded-full bg-black/80 backdrop-blur-md border border-[#00F0FF]/60 hover:border-[#00F0FF] text-white/90 hover:text-[#00F0FF] font-mono text-xs font-bold tracking-wider uppercase flex items-center gap-1.5 transition-all shadow-[0_0_12px_rgba(0,240,255,0.25)] hover:shadow-[0_0_22px_rgba(0,240,255,0.6)] hover:scale-105 active:scale-95 overflow-hidden shrink-0"
              title="Access Restricted Owner Portal"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-[#00F0FF]/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              <Lock className="w-3.5 h-3.5 text-[#00F0FF] group-hover:rotate-12 transition-transform" />
              <span>Owner Login</span>
            </button>
          )}
        </div>

        {/* Mobile & Tablet Top Bar Actions */}
        <div className="flex lg:hidden items-center gap-1.5 sm:gap-2">
          {/* Owner Login / Dashboard Button (Mobile) */}
          {isOwnerMode ? (
            <button
              onClick={() => setOwnerDashboardOpen(true)}
              className="px-2.5 sm:px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-[#00F0FF] text-[#00F0FF] font-mono text-[10px] sm:text-xs font-bold flex items-center gap-1 shadow-[0_0_10px_rgba(0,240,255,0.3)] hover:scale-105 active:scale-95 transition-all"
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-[#00F0FF] shrink-0" />
              <span className="hidden xs:inline">Dashboard</span>
            </button>
          ) : (
            <button
              onClick={() => setLoginModalOpen(true)}
              className="px-2.5 sm:px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-[#00F0FF]/60 text-white/90 hover:text-[#00F0FF] font-mono text-[10px] sm:text-xs font-bold flex items-center gap-1 shadow-[0_0_10px_rgba(0,240,255,0.25)] hover:border-[#00F0FF] hover:scale-105 active:scale-95 transition-all"
              title="Owner Login"
            >
              <Lock className="w-3.5 h-3.5 text-[#00F0FF] shrink-0" />
              <span>Owner</span>
            </button>
          )}

          <button
            onClick={() => onOpenWizard()}
            className="px-2.5 sm:px-3.5 py-1.5 rounded-full text-[10px] sm:text-xs font-black uppercase text-black bg-[#00F0FF] shadow-[0_0_12px_rgba(0,240,255,0.4)] hover:scale-105 active:scale-95 transition-all"
          >
            Quote
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 sm:p-2 rounded-lg bg-white/5 border border-white/20 text-white/80 hover:text-white"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-white/10 bg-[#050505]/95 backdrop-blur-2xl px-4 py-6 space-y-4 animate-fadeIn">
          {/* Mobile Drawer Logo Brand Header */}
          <div className="flex items-center gap-3 p-3 bg-black/60 border border-[#00F0FF]/30 rounded-xl mb-2">
            <div className="w-9 h-9 rounded-lg border border-[#00F0FF]/50 p-0.5 bg-black flex items-center justify-center shrink-0">
              <img
                src={data.theme?.logoUrl || LOGO_URL}
                alt="Rare Code Agency Logo"
                className="w-full h-full object-contain bg-black rounded"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = LOGO_URL;
                }}
              />
            </div>
            <div>
              <div className="text-sm font-extrabold text-white tracking-tight uppercase">
                {contact.companyName || 'RARE CODE'}<span className="text-[#00F0FF]">.</span>
              </div>
              <div className="text-[9px] font-mono text-cyan-400 uppercase tracking-wider">
                Software & Web Development
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleNavClick('home')}
              className={`p-3 rounded-xl text-left text-xs font-bold uppercase tracking-wider flex items-center gap-2 ${
                activeTab === 'home'
                  ? 'bg-[#00F0FF]/15 border border-[#00F0FF] text-[#00F0FF]'
                  : 'bg-white/5 border border-white/10 text-white/70'
              }`}
            >
              <Code2 className="w-4 h-4 text-[#00F0FF]" />
              Home
            </button>

            <button
              onClick={() => handleNavClick('services')}
              className={`p-3 rounded-xl text-left text-xs font-bold uppercase tracking-wider flex items-center gap-2 ${
                activeTab === 'services'
                  ? 'bg-[#00F0FF]/15 border border-[#00F0FF] text-[#00F0FF]'
                  : 'bg-white/5 border border-white/10 text-white/70'
              }`}
            >
              <Layers className="w-4 h-4 text-[#00F0FF]" />
              Services ({data.services.length}+)
            </button>

            <button
              onClick={() => handleNavClick('portfolio')}
              className={`p-3 rounded-xl text-left text-xs font-bold uppercase tracking-wider flex items-center gap-2 ${
                activeTab === 'portfolio'
                  ? 'bg-[#00F0FF]/15 border border-[#00F0FF] text-[#00F0FF]'
                  : 'bg-white/5 border border-white/10 text-white/70'
              }`}
            >
              <Sparkles className="w-4 h-4 text-[#00F0FF]" />
              Portfolio
            </button>

            <button
              onClick={() => handleNavClick('pricing')}
              className={`p-3 rounded-xl text-left text-xs font-bold uppercase tracking-wider flex items-center gap-2 ${
                activeTab === 'pricing'
                  ? 'bg-[#00F0FF]/15 border border-[#00F0FF] text-[#00F0FF]'
                  : 'bg-white/5 border border-white/10 text-white/70'
              }`}
            >
              <FileText className="w-4 h-4 text-[#00F0FF]" />
              Pricing Tool
            </button>

            <button
              onClick={() => handleNavClick('seo')}
              className={`p-3 rounded-xl text-left text-xs font-bold uppercase tracking-wider flex items-center gap-2 col-span-2 ${
                activeTab === 'seo'
                  ? 'bg-[#00F0FF]/15 border border-[#00F0FF] text-[#00F0FF]'
                  : 'bg-white/5 border border-white/10 text-white/70'
              }`}
            >
              <HelpCircle className="w-4 h-4 text-[#00F0FF]" />
              SEO & Schema Hub
            </button>
          </div>

          <div className="pt-2 border-t border-white/10 flex flex-col gap-2.5">
            {/* Owner Access inside mobile drawer */}
            {isOwnerMode ? (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setOwnerDashboardOpen(true);
                }}
                className="w-full py-3 rounded-xl text-center font-bold text-xs uppercase tracking-wider text-[#00F0FF] bg-[#00F0FF]/15 border border-[#00F0FF] flex items-center justify-center gap-2"
              >
                <LayoutDashboard className="w-4 h-4" />
                Open Owner Dashboard
              </button>
            ) : (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setLoginModalOpen(true);
                }}
                className="w-full py-3 rounded-xl text-center font-bold text-xs uppercase tracking-wider text-white/90 bg-black/60 border border-[#00F0FF]/60 flex items-center justify-center gap-2 hover:border-[#00F0FF]"
              >
                <Lock className="w-4 h-4 text-[#00F0FF]" />
                Owner Login Portal
              </button>
            )}

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCategoriesModal();
              }}
              className="w-full py-3 rounded-xl text-center font-bold text-xs uppercase tracking-wider text-white bg-white/5 border border-white/20 flex items-center justify-center gap-2 hover:bg-[#00F0FF] hover:text-black transition-all"
            >
              <Layers className="w-4 h-4" />
              Browse Service Categories
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenWizard();
              }}
              className="w-full py-3.5 rounded-xl font-black text-xs uppercase tracking-widest text-black bg-[#00F0FF] shadow-[0_0_20px_rgba(0,240,255,0.4)] flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-black" />
              Launch Project Wizard
            </button>

            <a
              href={`https://wa.me/${contact.whatsappRawNumber}?text=${encodeURIComponent('Hello Rare Code Agency! I would like to inquire about building a custom website/software project.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-xl text-center font-bold text-xs uppercase tracking-wider text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              Direct WhatsApp ({contact.whatsappNumber})
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

