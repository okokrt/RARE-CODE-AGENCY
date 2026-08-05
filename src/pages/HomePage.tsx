import React, { useState } from 'react';
import { TypingEffect } from '../components/TypingEffect';
import { HomePageSearchEngine } from '../components/HomePageSearchEngine';
import { PricingCalculator } from '../components/PricingCalculator';
import { useOwner } from '../context/OwnerContext';
import { ServiceItem, PortfolioItem } from '../types';
import { LOGO_URL } from '../assets/logo';
import { Sparkles, ArrowRight, CheckCircle2, Star, ChevronDown, Layers, ShieldCheck, Zap, Cpu, Code2, Globe, Bot, PhoneCall, MessageSquare, Building2, Utensils, Stethoscope, ShoppingBag, Home, GraduationCap, Briefcase } from 'lucide-react';

interface HomePageProps {
  onOpenWizard: (prefilledService?: string) => void;
  onOpenCategoriesModal: () => void;
  onOpenPortfolioModal: (item: PortfolioItem) => void;
  onOpenCallback: () => void;
  setActiveTab: (tab: 'home' | 'services' | 'seo' | 'pricing' | 'portfolio') => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onOpenWizard,
  onOpenCategoriesModal,
  onOpenPortfolioModal,
  onOpenCallback,
  setActiveTab
}) => {
  const { data } = useOwner();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const heroPhrases = data.hero?.typingPhrases || [
    'Custom Websites & E-Commerce Platforms.',
    'Inventory, POS & Enterprise ERP Software.',
    'Android & iOS Native Mobile Applications.',
    'Gemini AI Solutions & Smart Automation.'
  ];

  const industryIcons = [
    { name: 'Food & Hospitality', icon: Utensils, count: 'Categories', bg: 'from-amber-500/20 to-orange-500/20' },
    { name: 'Medical & Healthcare', icon: Stethoscope, count: 'Categories', bg: 'from-cyan-500/20 to-teal-500/20' },
    { name: 'Retail & E-Commerce', icon: ShoppingBag, count: 'Categories', bg: 'from-blue-500/20 to-indigo-500/20' },
    { name: 'Property & Real Estate', icon: Home, count: 'Categories', bg: 'from-emerald-500/20 to-cyan-500/20' },
    { name: 'Education & Learning', icon: GraduationCap, count: 'Categories', bg: 'from-purple-500/20 to-pink-500/20' },
    { name: 'Corporate & Legal', icon: Briefcase, count: 'Categories', bg: 'from-slate-500/20 to-blue-500/20' }
  ];

  const featuredServices = data.services.slice(0, 6);
  const portfolioItems = data.portfolio || [];
  const testimonials = data.testimonials || [];
  const faqItems = data.faqs || [];
  const techStack = data.techStack || [];

  return (
    <div className="space-y-24 pb-16">
      
      {/* HERO SECTION */}
      <section className="relative pt-12 pb-20 overflow-hidden">
        
        {/* Glow Spheres */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-blue-600/15 rounded-full blur-[90px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
          
          {/* Diamond Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-black/80 border border-[#00F0FF]/40 text-[#00F0FF] text-xs font-mono tracking-widest uppercase shadow-[0_0_20px_rgba(0,240,255,0.25)]">
            <img 
              src={data.theme?.logoUrl || LOGO_URL} 
              alt="Rare Code Agency Logo" 
              className="w-5 h-5 rounded-md object-contain bg-black border border-[#00F0FF]/30"
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = LOGO_URL;
              }}
            />
            <span>{data.contact.companyName.toUpperCase()} • HIGH-PRECISION SOFTWARE ENGINEERING</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tighter leading-[1.05] max-w-5xl mx-auto uppercase">
            {data.hero?.headline ? (
              <span dangerouslySetInnerHTML={{ __html: data.hero.headline }} />
            ) : (
              <>Architecting <span className="text-gradient-cyan">Rare Digital Ecosystems</span> For Enterprises</>
            )}
          </h1>

          {/* Dynamic Typing Subtitle */}
          <div className="text-lg sm:text-2xl font-medium text-gray-300 max-w-3xl mx-auto min-h-[3.5rem] flex items-center justify-center">
            <span className="mr-2 text-gray-400">We Build</span>
            <TypingEffect phrases={heroPhrases} />
          </div>

          <p className="text-sm sm:text-base text-gray-400 max-w-2xl mx-auto leading-relaxed">
            {data.hero?.subheadline || 'From lightning-fast cloud kitchen portals and medical EHRs to custom ERP billing software and Android/iOS apps. Engineered for maximum speed, security, and exponential business scale.'}
          </p>

          {/* HOME PAGE SEARCH ENGINE */}
          <HomePageSearchEngine
            onOpenWizard={onOpenWizard}
            onOpenCategoriesModal={onOpenCategoriesModal}
            onOpenPortfolioModal={onOpenPortfolioModal}
            setActiveTab={setActiveTab}
          />

          {/* Primary CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => onOpenWizard()}
              className="px-8 py-4 rounded-full font-black text-xs uppercase tracking-widest text-black bg-[#00F0FF] hover:scale-105 shadow-[0_0_30px_rgba(0,240,255,0.5)] transition-all flex items-center gap-3"
            >
              <Sparkles className="w-4 h-4 text-black animate-pulse" />
              <span>{data.buttons?.primaryCtaText || 'Launch Project Wizard'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenCategoriesModal}
              className="px-6 py-4 rounded-full font-bold text-xs uppercase tracking-widest text-white/90 bg-white/5 border border-white/20 hover:bg-[#00F0FF] hover:text-black hover:border-[#00F0FF] transition-all flex items-center gap-2"
            >
              <Layers className="w-4 h-4" />
              <span>{data.buttons?.secondaryCtaText || 'Explore Categories'}</span>
            </button>
          </div>

          {/* Trust Highlights Bar */}
          <div className="pt-8 border-t border-cyan-500/15 max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono text-gray-400">
            <div className="flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <span>100% Source Code</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Zap className="w-4 h-4 text-cyan-400" />
              <span>3-5 Day Delivery</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Globe className="w-4 h-4 text-cyan-400" />
              <span>95+ Lighthouse</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              <span>Zero Tech Debt</span>
            </div>
          </div>

        </div>
      </section>

      {/* FEATURED SERVICES PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-mono text-cyan-400 uppercase tracking-widest mb-1">
              ENGINEERED FOR EXCELLENCE
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-white">
              Featured Industry Solutions
            </h2>
          </div>

          <button
            onClick={() => setActiveTab('services')}
            className="px-4 py-2 rounded-xl text-xs font-bold text-cyan-300 bg-cyan-950 border border-cyan-500/40 hover:border-cyan-400 transition-all flex items-center gap-1.5"
          >
            <span>View All Services</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredServices.map((service) => (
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
                  className="px-4 py-2 rounded-xl text-xs font-bold text-black bg-cyan-400 group-hover:bg-cyan-300 shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all flex items-center gap-1"
                >
                  <span>Purchase</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US - CIRCUIT POWERED ENGINE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#08080c] border border-white/10 rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-[0_0_50px_rgba(0,240,255,0.1)]">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#00F0FF]/10 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="max-w-3xl space-y-4 mb-10 relative z-10">
            <div className="text-xs font-mono text-[#00F0FF] uppercase tracking-widest flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-[#00F0FF] animate-pulse" />
              THE RARE CODE ADVANTAGE
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight">
              Why Enterprise Leaders Partner With Us
            </h2>
            <p className="text-sm text-gray-400 leading-relaxed">
              We eliminate slow agency overhead. Our team engineers production-ready web and software applications using modern React, TypeScript, and server-side Gemini AI.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
            {[
              {
                title: 'Instant 95+ Lighthouse Score',
                desc: 'Zero slow page loads. Optimized image assets, server-side rendering, and instant edge CDN distribution guarantee top Google rankings.',
                icon: Zap
              },
              {
                title: 'Gemini AI Core Built-In',
                desc: 'Integrate custom AI chatbots, automated OCR document parsing, and smart customer recommendation engines directly into your software.',
                icon: Bot
              },
              {
                title: 'WhatsApp Direct Deep Linking',
                desc: 'Capture leads instantly on your phone with structured WhatsApp project briefs, orders, and appointment bookings.',
                icon: MessageSquare
              }
            ].map((item, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#00F0FF] transition-all space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#00F0FF]/10 border border-[#00F0FF]/30 flex items-center justify-center text-[#00F0FF]">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white">{item.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* INDUSTRIES WE SERVE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="text-xs font-mono text-cyan-400 uppercase tracking-widest">
            VERSATILE DOMAIN COVERAGE
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            Industries We Revolutionize
          </h2>
          <p className="text-xs text-gray-400">
            From local hospitality & clinics to multi-city real estate portals & enterprise supply chains.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {industryIcons.map((ind, idx) => (
            <div
              key={idx}
              onClick={onOpenCategoriesModal}
              className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-cyan-400 transition-all cursor-pointer text-center space-y-2 group"
            >
              <div className="w-12 h-12 mx-auto rounded-xl bg-cyan-950 border border-cyan-500/30 flex items-center justify-center text-cyan-300 group-hover:scale-110 transition-transform">
                <ind.icon className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">
                {ind.name}
              </div>
              <div className="text-[10px] font-mono text-cyan-400">{data.categories.length} Categories</div>
            </div>
          ))}
        </div>
      </section>

      {/* PORTFOLIO PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-mono text-cyan-400 uppercase tracking-widest mb-1">
              PROVEN RESULTS
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-white">
              Featured Case Studies
            </h2>
          </div>

          <button
            onClick={() => setActiveTab('portfolio')}
            className="px-4 py-2 rounded-xl text-xs font-bold text-cyan-300 bg-cyan-950 border border-cyan-500/40 hover:border-cyan-400 transition-all flex items-center gap-1.5"
          >
            <span>View Full Portfolio</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioItems.slice(0, 3).map((item) => (
            <div
              key={item.id}
              onClick={() => onOpenPortfolioModal(item)}
              className="glass-card rounded-2xl overflow-hidden cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 w-full overflow-hidden">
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

                <div className="p-5 space-y-2">
                  <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-400 line-clamp-2">
                    {item.tagline}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0">
                <div className="p-2.5 rounded-xl bg-cyan-950/40 border border-cyan-500/20 text-[11px] font-mono text-cyan-300 font-bold mb-3">
                  {item.metrics}
                </div>

                <div className="flex items-center justify-between text-xs font-bold text-cyan-400 group-hover:text-cyan-300">
                  <span>View Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TECH STACK MATRIX */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="text-xs font-mono text-cyan-400 uppercase tracking-widest">
            ZERO LEGACY CODE
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            Future-Proof Technology Architecture
          </h2>
          <p className="text-xs text-gray-400">
            We build with high-throughput modern frameworks trusted by top silicon valley technology leaders.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {techStack.map((cat, idx) => (
            <div key={idx} className="glass-card p-6 rounded-2xl space-y-4">
              <h3 className="text-sm font-bold text-cyan-300 border-b border-cyan-500/20 pb-2">
                {cat.category}
              </h3>
              <div className="space-y-3">
                {cat.items.map((tech) => (
                  <div key={tech.name} className="p-3 bg-slate-900/60 rounded-xl border border-slate-800 space-y-1">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-white">{tech.name}</span>
                      <span className="text-[10px] font-mono text-cyan-400 px-1.5 py-0.5 rounded bg-cyan-950">
                        {tech.level}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-400">{tech.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="text-xs font-mono text-cyan-400 uppercase tracking-widest">
            CLIENT VERIFIED REVIEWS
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            What Our Clients Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t) => (
            <div key={t.id} className="glass-card p-6 rounded-2xl space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-gray-200 italic leading-relaxed">
                  "{t.content}"
                </p>
              </div>

              <div className="pt-4 border-t border-cyan-500/15 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img 
                    src={t.avatarUrl} 
                    alt={t.clientName} 
                    className="w-10 h-10 rounded-full object-cover border border-cyan-400"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(t.clientName)}`;
                    }}
                  />
                  <div>
                    <div className="text-xs font-bold text-white">{t.clientName}</div>
                    <div className="text-[10px] text-gray-400">{t.roleAndCompany} ({t.location})</div>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-cyan-400 px-2 py-1 rounded bg-cyan-950">
                  {t.projectDelivered}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING CALCULATOR SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PricingCalculator
          onOpenWizardWithEstimate={(title, budget) => {
            onOpenWizard(title);
          }}
        />
      </section>

      {/* FAQ ACCORDION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <div className="text-xs font-mono text-cyan-400 uppercase tracking-widest">
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            Got Questions? We Have Answers.
          </h2>
        </div>

        <div className="space-y-3">
          {faqItems.map((faq, idx) => (
            <div
              key={idx}
              className="bg-slate-900/80 border border-cyan-500/20 rounded-2xl overflow-hidden transition-all"
            >
              <button
                onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                className="w-full p-5 text-left font-bold text-sm text-white flex items-center justify-between gap-4 hover:text-cyan-300"
              >
                <span>{faq.question}</span>
                <ChevronDown className={`w-4 h-4 text-cyan-400 transition-transform ${openFaqIndex === idx ? 'rotate-180' : ''}`} />
              </button>

              {openFaqIndex === idx && (
                <div className="px-5 pb-5 text-xs text-gray-300 leading-relaxed border-t border-cyan-500/10 pt-3">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

