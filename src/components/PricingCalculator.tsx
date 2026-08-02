import React, { useState } from 'react';
import { Calculator, Sparkles, Check, ArrowRight, ShieldCheck, Zap, DollarSign } from 'lucide-react';
import { useOwner } from '../context/OwnerContext';

interface PricingCalculatorProps {
  onOpenWizardWithEstimate: (title: string, budget: string) => void;
}

export const PricingCalculator: React.FC<PricingCalculatorProps> = ({
  onOpenWizardWithEstimate
}) => {
  const { data } = useOwner();
  const [projectType, setProjectType] = useState<'Website' | 'Software' | 'App' | 'AI Solution'>('Website');
  const [scale, setScale] = useState<'Starter' | 'Growth' | 'Enterprise'>('Growth');
  const [pagesCount, setPagesCount] = useState(5);
  const [includeAi, setIncludeAi] = useState(true);
  const [includePayment, setIncludePayment] = useState(true);
  const [includeWhatsappOrder, setIncludeWhatsappOrder] = useState(true);
  const [maintenanceMonths, setMaintenanceMonths] = useState(12);

  const contact = data.contact;

  // Calculate price estimate dynamically
  const calculatePrice = () => {
    let base = 14999;
    if (projectType === 'Software') base = 34999;
    if (projectType === 'App') base = 39999;
    if (projectType === 'AI Solution') base = 59999;

    if (scale === 'Growth') base *= 1.4;
    if (scale === 'Enterprise') base *= 2.2;

    base += pagesCount * 1200;
    if (includeAi) base += 12000;
    if (includePayment) base += 3500;
    if (includeWhatsappOrder) base += 2500;

    return Math.round(base);
  };

  const estimatedInr = calculatePrice();
  const estimatedUsd = Math.round(estimatedInr / 85);
  const estimatedDays = Math.max(3, Math.min(20, Math.round(pagesCount * 0.8 + (includeAi ? 4 : 0) + (projectType === 'App' ? 5 : 2))));

  const handleSendEstimateToWhatsapp = () => {
    const summary = `*RARE CODE AGENCY - ESTIMATE CALCULATION*\n\n🎯 *Project Type:* ${projectType}\n📊 *Scale:* ${scale}\n📄 *Pages/Views:* ${pagesCount}\n🤖 *AI Features:* ${includeAi ? 'Yes (Gemini API)' : 'No'}\n💳 *Payment Gateway:* ${includePayment ? 'Yes' : 'No'}\n📲 *WhatsApp Order Sync:* ${includeWhatsappOrder ? 'Yes' : 'No'}\n🛠️ *Maintenance:* ${maintenanceMonths} Months Free\n\n💰 *Estimated Investment:* ₹${estimatedInr.toLocaleString('en-IN')} (~$${estimatedUsd} USD)\n⏱️ *Estimated Delivery:* ${estimatedDays} Business Days\n\n_Generated via Rare Code Pricing Engine_`;
    
    window.open(`https://wa.me/${contact.whatsappRawNumber}?text=${encodeURIComponent(summary)}`, '_blank');
  };

  return (
    <div className="space-y-12">
      {/* Interactive Calculator Box */}
      <div className="w-full bg-[#050b14] border border-cyan-500/30 rounded-3xl p-6 sm:p-10 shadow-[0_0_50px_rgba(0,240,255,0.2)]">
        <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-widest mb-2">
          <Calculator className="w-4 h-4 text-cyan-300 animate-pulse" />
          INTERACTIVE COST ENGINE • TRANSPARENT PRICING
        </div>

        <h2 className="text-2xl sm:text-4xl font-black text-white mb-2">
          Estimate Your Project Investment
        </h2>
        <p className="text-gray-400 text-sm max-w-2xl mb-8">
          No hidden fees, no tech debt. Customize your scope below to see an instant estimated investment and delivery timeline.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Inputs */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Project Type */}
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                1. Select Platform Core
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(['Website', 'Software', 'App', 'AI Solution'] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => setProjectType(type)}
                    className={`p-3 rounded-xl border text-xs font-bold transition-all ${
                      projectType === type
                        ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-[0_0_15px_rgba(0,240,255,0.3)]'
                        : 'bg-slate-900 border-slate-800 text-gray-400 hover:border-slate-700'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Scale Tier */}
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                2. Target Scale & Business Tier
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { name: 'Starter', desc: 'Single outlet / MVP' },
                  { name: 'Growth', desc: 'Scaling business' },
                  { name: 'Enterprise', desc: 'Multi-branch & high volume' }
                ].map((tier) => (
                  <button
                    key={tier.name}
                    onClick={() => setScale(tier.name as any)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      scale === tier.name
                        ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-[0_0_15px_rgba(0,240,255,0.3)]'
                        : 'bg-slate-900 border-slate-800 text-gray-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="text-xs font-bold text-white mb-0.5">{tier.name}</div>
                    <div className="text-[10px] text-gray-400">{tier.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Pages / Modules Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider">
                  3. Estimated Views / Pages / Modules
                </label>
                <span className="text-xs font-mono font-bold text-cyan-400">
                  {pagesCount} {pagesCount === 1 ? 'Page' : 'Pages / Views'}
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={25}
                value={pagesCount}
                onChange={(e) => setPagesCount(Number(e.target.value))}
                className="w-full accent-cyan-400 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-gray-500 mt-1">
                <span>1 Page (Landing)</span>
                <span>10 Pages (Standard)</span>
                <span>25+ Pages (Portal)</span>
              </div>
            </div>

            {/* Feature Addons */}
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                4. Advanced Capabilities
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setIncludeAi(!includeAi)}
                  className={`p-3 rounded-xl border text-xs text-left transition-all flex items-center justify-between ${
                    includeAi
                      ? 'bg-cyan-950/60 border-cyan-400 text-cyan-300'
                      : 'bg-slate-900 border-slate-800 text-gray-400'
                  }`}
                >
                  <div>
                    <div className="font-bold text-white flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                      Gemini AI Integration
                    </div>
                    <div className="text-[10px] text-gray-400">Smart chat, auto OCR & summaries</div>
                  </div>
                  {includeAi ? <Check className="w-4 h-4 text-cyan-400 shrink-0" /> : <span className="w-4 h-4 rounded-full border border-slate-700" />}
                </button>

                <button
                  type="button"
                  onClick={() => setIncludePayment(!includePayment)}
                  className={`p-3 rounded-xl border text-xs text-left transition-all flex items-center justify-between ${
                    includePayment
                      ? 'bg-cyan-950/60 border-cyan-400 text-cyan-300'
                      : 'bg-slate-900 border-slate-800 text-gray-400'
                  }`}
                >
                  <div>
                    <div className="font-bold text-white">Payment Gateway</div>
                    <div className="text-[10px] text-gray-400">Razorpay, UPI, Credit Cards, Stripe</div>
                  </div>
                  {includePayment ? <Check className="w-4 h-4 text-cyan-400 shrink-0" /> : <span className="w-4 h-4 rounded-full border border-slate-700" />}
                </button>

                <button
                  type="button"
                  onClick={() => setIncludeWhatsappOrder(!includeWhatsappOrder)}
                  className={`p-3 rounded-xl border text-xs text-left transition-all flex items-center justify-between col-span-1 sm:col-span-2 ${
                    includeWhatsappOrder
                      ? 'bg-cyan-950/60 border-cyan-400 text-cyan-300'
                      : 'bg-slate-900 border-slate-800 text-gray-400'
                  }`}
                >
                  <div>
                    <div className="font-bold text-white">Automated WhatsApp Lead & Order Direct Sync</div>
                    <div className="text-[10px] text-gray-400">Instant client notification to {contact.whatsappNumber}</div>
                  </div>
                  {includeWhatsappOrder ? <Check className="w-4 h-4 text-cyan-400 shrink-0" /> : <span className="w-4 h-4 rounded-full border border-slate-700" />}
                </button>
              </div>
            </div>

          </div>

          {/* Right Dynamic Estimate Box */}
          <div className="lg:col-span-5 bg-gradient-to-b from-slate-900 via-cyan-950/40 to-slate-950 border border-cyan-500/40 rounded-2xl p-6 shadow-[0_0_30px_rgba(0,240,255,0.25)] space-y-6">
            <div className="border-b border-cyan-500/20 pb-4">
              <div className="text-[10px] font-mono text-cyan-400 tracking-widest uppercase mb-1">
                ESTIMATED INVESTMENT
              </div>
              <div className="text-3xl sm:text-5xl font-black text-white flex items-baseline gap-2">
                ₹{estimatedInr.toLocaleString('en-IN')}
                <span className="text-sm font-semibold text-cyan-400">
                  (~${estimatedUsd} USD)
                </span>
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Includes 12 Months Free SSL, Cloud Hosting Setup & Full Source Code Ownership
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between p-2.5 rounded-lg bg-black/50 border border-slate-800">
                <span className="text-gray-400">Estimated Delivery Time:</span>
                <span className="font-bold text-cyan-300">{estimatedDays} Business Days</span>
              </div>

              <div className="flex justify-between p-2.5 rounded-lg bg-black/50 border border-slate-800">
                <span className="text-gray-400">Source Code Rights:</span>
                <span className="font-bold text-emerald-400">100% Client Ownership</span>
              </div>

              <div className="flex justify-between p-2.5 rounded-lg bg-black/50 border border-slate-800">
                <span className="text-gray-400">Target Google Score:</span>
                <span className="font-bold text-cyan-300">95+ Lighthouse Performance</span>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <button
                onClick={handleSendEstimateToWhatsapp}
                className="w-full py-3.5 rounded-xl font-black text-xs text-black bg-gradient-to-r from-emerald-400 to-teal-300 hover:opacity-95 shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-all flex items-center justify-center gap-2"
              >
                <Zap className="w-4 h-4 fill-black" />
                Send Estimate to WhatsApp ({contact.whatsappNumber})
              </button>

              <button
                onClick={() => onOpenWizardWithEstimate(`${projectType} - ${scale} Tier`, `₹${estimatedInr.toLocaleString('en-IN')}`)}
                className="w-full py-3 rounded-xl font-extrabold text-xs text-cyan-300 bg-cyan-950 border border-cyan-500/40 hover:border-cyan-400 transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-cyan-400" />
                Lock in Estimate with AI Project Wizard
              </button>
            </div>

            <div className="flex items-center justify-center gap-1.5 text-[10px] text-gray-400 font-mono">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              No deposit required until design blueprint approval.
            </div>
          </div>

        </div>
      </div>

      {/* Official Packages Grid */}
      <div className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
            <DollarSign className="w-3.5 h-3.5 text-cyan-400" />
            STANDARD AGENCY PLANS
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
            Curated Pricing Packages
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.packages.map((pkg) => (
            <div
              key={pkg.id}
              className="glass-card p-6 rounded-2xl border border-cyan-500/30 flex flex-col justify-between hover:border-cyan-400 transition-all space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold uppercase text-cyan-400 bg-cyan-950 px-2.5 py-1 rounded border border-cyan-500/30">
                    {pkg.badge}
                  </span>
                  <span className="text-xs text-gray-400 font-mono">{pkg.delivery}</span>
                </div>

                <div>
                  <h4 className="text-xl font-extrabold text-white">{pkg.name}</h4>
                  <div className="text-2xl font-black text-cyan-300 mt-1">{pkg.price}</div>
                </div>

                <p className="text-xs text-gray-400 leading-relaxed">{pkg.description}</p>

                <div className="space-y-2 pt-2 border-t border-cyan-500/15">
                  {pkg.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-gray-300">
                      <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => onOpenWizardWithEstimate(pkg.name, pkg.price)}
                className="w-full py-3 rounded-xl font-bold text-xs text-black bg-cyan-400 hover:bg-cyan-300 transition-all flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(0,240,255,0.3)]"
              >
                <span>Select {pkg.name}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

