import React, { useState } from 'react';
import { LOGO_URL } from '../assets/logo';
import { useOwner } from '../context/OwnerContext';
import { MessageSquare, Phone, Mail, MapPin, Sparkles, Send, ShieldCheck, ArrowUpRight, Lock, LayoutDashboard } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: 'home' | 'services' | 'seo' | 'pricing' | 'portfolio') => void;
  onOpenWizard: () => void;
  onOpenCategoriesModal: () => void;
  onOpenCallback: () => void;
}

const SEO_TARGET_KEYWORDS = [
  'Website Development Company India',
  'Website Developer Aligarh',
  'Software Company Aligarh',
  'Software Development Company',
  'Mobile App Development',
  'Android App Development',
  'iOS App Development',
  'AI Software Development',
  'Restaurant Website Development',
  'Food Ordering Website',
  'Travel Agency Website',
  'Clinic Website',
  'Gym Website',
  'Salon Website',
  'Ecommerce Website',
  'Business Website Development',
  'Responsive Website Design',
  'Custom Software Development',
  'Inventory Software',
  'CRM Software',
  'ERP Development',
  'Cloud Kitchen Website',
  'Digital Agency India',
  'Web Design Company'
];

export const Footer: React.FC<FooterProps> = ({
  setActiveTab,
  onOpenWizard,
  onOpenCategoriesModal,
  onOpenCallback
}) => {
  const { data, isOwnerMode, setLoginModalOpen, setOwnerDashboardOpen } = useOwner();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 3000);
      setNewsletterEmail('');
    }
  };

  const contact = data.contact;

  return (
    <footer className="relative z-10 bg-[#050505] border-t border-white/10 pt-16 pb-12 overflow-hidden">
      
      {/* Background Circuit Overlay */}
      <div className="absolute inset-0 circuit-pattern opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Top CTA Banner */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#0a0a0e] border border-white/10 shadow-[0_0_40px_rgba(0,240,255,0.15)] flex flex-col lg:flex-row items-center justify-between gap-6">
          <div>
            <div className="text-xs font-mono text-[#00F0FF] uppercase tracking-widest mb-1 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#00F0FF] animate-pulse" />
              READY TO SCALE YOUR DIGITAL PRESENCE?
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
              Transform Your Business With Rare Code
            </h3>
            <p className="text-xs text-gray-400 mt-1 max-w-xl">
              Get an instant AI project estimate, direct WhatsApp consultation, and pixel-perfect engineering.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            <button
              onClick={onOpenWizard}
              className="px-6 py-3.5 rounded-full font-black text-xs uppercase tracking-widest text-black bg-[#00F0FF] shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:scale-105 transition-all flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-black" />
              <span>Get AI Project Brief</span>
            </button>

            <a
              href={`https://wa.me/${contact.whatsappRawNumber}?text=${encodeURIComponent('Hello Rare Code Agency! I would like to discuss my project requirements.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 rounded-full font-bold text-xs uppercase tracking-wider text-emerald-300 bg-emerald-950/60 border border-emerald-500/40 hover:border-emerald-400 flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4 text-emerald-400" />
              WhatsApp ({contact.whatsappNumber})
            </a>
          </div>
        </div>

        {/* 4 Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pt-6">
          
          {/* Col 1 & 2: Agency Identity */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl overflow-hidden border border-cyan-400/50 p-0.5 bg-black flex items-center justify-center shadow-[0_0_15px_rgba(0,240,255,0.3)] shrink-0">
                <img 
                  src={data.theme?.logoUrl || LOGO_URL} 
                  alt="Rare Code Agency Logo" 
                  className="w-full h-full object-contain bg-black rounded-lg"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = LOGO_URL;
                  }}
                />
              </div>
              <div>
                <div className="text-lg font-black tracking-wider text-white">{contact.companyName.toUpperCase()}</div>
                <div className="text-[10px] font-mono text-cyan-400">NEXT-GEN SOFTWARE & AI</div>
              </div>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              Rare Code Agency engineers premium, high-converting websites, custom ERP/POS software, and native mobile apps designed for rapid market dominance.
            </p>

            <div className="space-y-2 text-xs text-gray-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>{contact.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>{contact.email}</span>
              </div>
            </div>

            {/* Newsletter */}
            <div className="pt-2">
              <span className="text-[11px] font-bold text-gray-300 block mb-1">Stay Updated With Tech Insights</span>
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Enter business email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="px-3 py-2 bg-slate-900 border border-cyan-500/30 rounded-lg text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 flex-1"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-cyan-500 text-black font-bold text-xs rounded-lg hover:bg-cyan-400"
                >
                  {subscribed ? 'Joined!' : 'Join'}
                </button>
              </form>
            </div>
          </div>

          {/* Col 3: Quick Navigation */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-gray-300">
              <li>
                <button onClick={() => setActiveTab('home')} className="hover:text-cyan-300 transition-colors">
                  Home Portal
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('services')} className="hover:text-cyan-300 transition-colors">
                  All Services
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('portfolio')} className="hover:text-cyan-300 transition-colors">
                  Case Studies & Work
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('pricing')} className="hover:text-cyan-300 transition-colors">
                  Pricing Calculator
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('seo')} className="hover:text-cyan-300 transition-colors">
                  SEO & Schema Inspector
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Top Categories */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
              Popular Categories
            </h4>
            <ul className="space-y-2 text-xs text-gray-300">
              {data.categories.filter(c => !c.isHidden).slice(0, 5).map((cat) => (
                <li key={cat.id}>
                  <button onClick={onOpenCategoriesModal} className="hover:text-cyan-300 transition-colors text-left">
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Contact Options */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
              Direct Contact
            </h4>
            <div className="space-y-2">
              <a
                href={`https://wa.me/${contact.whatsappRawNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center justify-between hover:border-emerald-400"
              >
                <span className="flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                  WhatsApp
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" />
              </a>

              <a
                href={`tel:${contact.whatsappNumber}`}
                className="w-full p-2.5 rounded-xl bg-slate-900 border border-cyan-500/30 text-cyan-300 text-xs font-bold flex items-center justify-between hover:border-cyan-400"
              >
                <span className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-cyan-400" />
                  Call Now
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400" />
              </a>

              <button
                onClick={onOpenCallback}
                className="w-full p-2.5 rounded-xl bg-slate-900 border border-cyan-500/30 text-cyan-300 text-xs font-bold flex items-center justify-between hover:border-cyan-400"
              >
                <span>Request Callback</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400" />
              </button>
            </div>
          </div>

        </div>

        {/* SEO Target Keywords Tag Cloud */}
        <div className="pt-8 border-t border-cyan-500/15">
          <div className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest mb-3">
            OPTIMIZED SEARCH INDEX & DIGITAL CAPABILITIES
          </div>
          <div className="flex flex-wrap gap-1.5">
            {SEO_TARGET_KEYWORDS.map((kw) => (
              <span
                key={kw}
                className="px-2.5 py-1 rounded-md text-[10px] font-mono bg-slate-900/60 border border-slate-800 text-gray-400 hover:text-cyan-300 hover:border-cyan-500/30 transition-colors"
              >
                {kw}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Copyright & OWNER LOGIN BUTTON */}
        <div className="pt-8 border-t border-cyan-500/15 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-500 gap-4">
          <div>
            © {new Date().getFullYear()} {contact.companyName}. All Rights Reserved. Engineered with Next.js & React.
          </div>

          <div className="flex items-center gap-4 flex-wrap">
            <button onClick={() => setActiveTab('seo')} className="hover:text-cyan-400">
              Sitemap.xml
            </button>
            <button onClick={() => setActiveTab('seo')} className="hover:text-cyan-400">
              Robots.txt
            </button>
            <button onClick={() => setActiveTab('seo')} className="hover:text-cyan-400">
              Schema.org JSON-LD
            </button>

            {/* Owner Mode Trigger Button */}
            {isOwnerMode ? (
              <button
                onClick={() => setOwnerDashboardOpen(true)}
                className="px-3 py-1.5 rounded-lg bg-[#00F0FF]/20 border border-[#00F0FF] text-[#00F0FF] font-bold text-xs flex items-center gap-1.5 hover:bg-[#00F0FF] hover:text-black transition-all shadow-[0_0_12px_rgba(0,240,255,0.4)]"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>Owner Dashboard</span>
              </button>
            ) : (
              <button
                onClick={() => setLoginModalOpen(true)}
                className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-white/50 hover:text-[#00F0FF] hover:border-[#00F0FF]/40 text-xs font-mono transition-all flex items-center gap-1.5"
                title="Access Restricted Owner Mode"
              >
                <Lock className="w-3 h-3 text-[#00F0FF]" />
                <span>Owner Login</span>
              </button>
            )}
          </div>
        </div>

      </div>
    </footer>
  );
};

