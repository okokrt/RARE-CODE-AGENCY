import React, { useState } from 'react';
import { Search, Globe, Code2, Copy, CheckCircle2, Download, FileCode, Check } from 'lucide-react';
import { useOwner } from '../context/OwnerContext';

export const SeoHub: React.FC = () => {
  const { data } = useOwner();
  const faqs = data.faqs || [];
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(key);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Rare Code Agency",
    "operatingSystem": "All",
    "applicationCategory": "DeveloperApplication",
    "url": "https://rarecode.agency",
    "logo": "https://rarecode.agency/logo.png",
    "description": "Rare Code Agency is a premier software development agency specializing in custom websites, web applications, mobile apps, and enterprise AI software.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Aligarh",
      "addressRegion": "Uttar Pradesh",
      "addressCountry": "IN"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+918979143560",
      "contactType": "customer service",
      "availableLanguage": ["English", "Hindi"]
    }
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Rare Code Agency - Website & Software Company Aligarh",
    "image": "https://rarecode.agency/logo.png",
    "telephone": "+918979143560",
    "email": "contact@rarecode.agency",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Grand Trunk Road",
      "addressLocality": "Aligarh",
      "addressRegion": "UP",
      "postalCode": "202001",
      "addressCountry": "IN"
    },
    "priceRange": "₹11,999 - ₹1,00,000+",
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      "opens": "09:00",
      "closes": "21:00"
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://rarecode.agency/</loc>
    <lastmod>2026-08-02</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://rarecode.agency/services</loc>
    <lastmod>2026-08-02</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://rarecode.agency/pricing</loc>
    <lastmod>2026-08-02</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>`;

  const robotsTxt = `User-agent: *
Allow: /
Sitemap: https://rarecode.agency/sitemap.xml`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
          <Globe className="w-3.5 h-3.5 text-cyan-400" />
          SEO ARCHITECTURE & STRUCTURED SCHEMAS
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white">
          Complete SEO & Schema.org Engine
        </h1>

        <p className="text-gray-400 text-sm leading-relaxed">
          Rare Code Agency websites come pre-packaged with 100/100 Lighthouse SEO architecture, structured JSON-LD schemas, Twitter card previews, and sitemap generation.
        </p>
      </div>

      {/* Meta Tags Preview Box */}
      <div className="bg-[#050b14] border border-cyan-500/30 rounded-2xl p-6 shadow-[0_0_30px_rgba(0,240,255,0.15)] space-y-4">
        <div className="flex items-center justify-between border-b border-cyan-500/20 pb-3">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Search className="w-5 h-5 text-cyan-400" />
            Google Search Results Snippet Preview
          </h2>
          <span className="text-xs font-mono text-cyan-400">SERP Target Score: 100/100</span>
        </div>

        <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-1">
          <div className="text-xs font-mono text-cyan-400">https://rarecode.agency</div>
          <div className="text-lg font-bold text-cyan-300 hover:underline cursor-pointer">
            Rare Code Agency | Website Development & Software Company Aligarh & India
          </div>
          <div className="text-xs text-gray-400 leading-relaxed">
            Premier software development agency in Aligarh & Delhi NCR. Specializing in custom websites, cloud kitchen POS, doctor clinic portals, ERP software, and mobile apps. Get an instant quote.
          </div>
        </div>
      </div>

      {/* Structured JSON-LD Schemas Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Organization Schema */}
        <div className="bg-[#050b14] border border-cyan-500/30 rounded-2xl p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <FileCode className="w-4 h-4 text-cyan-400" />
              Organization & Software JSON-LD Schema
            </h3>
            <button
              onClick={() => handleCopy('org', JSON.stringify(organizationSchema, null, 2))}
              className="text-xs font-mono text-cyan-300 hover:text-white flex items-center gap-1"
            >
              {copiedIndex === 'org' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedIndex === 'org' ? 'Copied' : 'Copy'}
            </button>
          </div>
          <pre className="p-3 bg-black/90 rounded-xl text-[11px] font-mono text-cyan-200 overflow-x-auto max-h-48 border border-slate-800">
            {JSON.stringify(organizationSchema, null, 2)}
          </pre>
        </div>

        {/* Local Business Schema */}
        <div className="bg-[#050b14] border border-cyan-500/30 rounded-2xl p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <FileCode className="w-4 h-4 text-cyan-400" />
              Local Business Schema (Aligarh, UP)
            </h3>
            <button
              onClick={() => handleCopy('local', JSON.stringify(localBusinessSchema, null, 2))}
              className="text-xs font-mono text-cyan-300 hover:text-white flex items-center gap-1"
            >
              {copiedIndex === 'local' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedIndex === 'local' ? 'Copied' : 'Copy'}
            </button>
          </div>
          <pre className="p-3 bg-black/90 rounded-xl text-[11px] font-mono text-cyan-200 overflow-x-auto max-h-48 border border-slate-800">
            {JSON.stringify(localBusinessSchema, null, 2)}
          </pre>
        </div>

        {/* Sitemap.xml */}
        <div className="bg-[#050b14] border border-cyan-500/30 rounded-2xl p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <FileCode className="w-4 h-4 text-cyan-400" />
              Dynamic Sitemap.xml
            </h3>
            <button
              onClick={() => handleCopy('sitemap', sitemapXml)}
              className="text-xs font-mono text-cyan-300 hover:text-white flex items-center gap-1"
            >
              {copiedIndex === 'sitemap' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedIndex === 'sitemap' ? 'Copied' : 'Copy'}
            </button>
          </div>
          <pre className="p-3 bg-black/90 rounded-xl text-[11px] font-mono text-cyan-200 overflow-x-auto max-h-48 border border-slate-800">
            {sitemapXml}
          </pre>
        </div>

        {/* Robots.txt */}
        <div className="bg-[#050b14] border border-cyan-500/30 rounded-2xl p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <FileCode className="w-4 h-4 text-cyan-400" />
              Robots.txt Directive
            </h3>
            <button
              onClick={() => handleCopy('robots', robotsTxt)}
              className="text-xs font-mono text-cyan-300 hover:text-white flex items-center gap-1"
            >
              {copiedIndex === 'robots' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedIndex === 'robots' ? 'Copied' : 'Copy'}
            </button>
          </div>
          <pre className="p-3 bg-black/90 rounded-xl text-[11px] font-mono text-cyan-200 overflow-x-auto max-h-48 border border-slate-800">
            {robotsTxt}
          </pre>
        </div>

      </div>

      {/* SEO Natural Content Section for Search Engines */}
      <div className="p-8 bg-[#050b14] border border-cyan-500/20 rounded-2xl space-y-6 text-gray-300 text-sm leading-relaxed">
        <h2 className="text-2xl font-black text-white">
          Why Rare Code Agency is the Top Website Development & Software Company in Aligarh and India
        </h2>

        <p>
          In today’s hyper-competitive digital economy, standard template websites no longer suffice. <strong className="text-cyan-300">Rare Code Agency</strong> provides bespoke custom website development, enterprise software, and mobile application engineering engineered from the ground up to drive high conversion rates and exponential return on investment.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl">
            <h3 className="font-bold text-white mb-1">Website Developer Aligarh</h3>
            <p className="text-xs text-gray-400">
              Serving local businesses in Aligarh, UP with direct WhatsApp integration, fast loading speeds, and high Google ranking.
            </p>
          </div>

          <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl">
            <h3 className="font-bold text-white mb-1">Custom Software & ERP</h3>
            <p className="text-xs text-gray-400">
              Billing software, POS systems, inventory management, and school/hospital software tailored to your workflows.
            </p>
          </div>

          <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl">
            <h3 className="font-bold text-white mb-1">Mobile App Development</h3>
            <p className="text-xs text-gray-400">
              Native Android (Kotlin) and iOS (Swift/Flutter) mobile apps integrated with Gemini AI models and real-time push notifications.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
