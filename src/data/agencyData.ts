import { PortfolioItem, TestimonialItem, FaqItem, TechStackCategory } from '../types';

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'cloud-kitchen-pos',
    title: 'CyberKitchen Cloud Engine',
    clientCategory: 'Cloud Kitchen & Hospitality',
    tagline: 'Multi-brand cloud kitchen direct ordering platform with zero commission.',
    metrics: '+310% Direct Orders | ₹4.2M Monthly GMV',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Razorpay API', 'WhatsApp Webhook'],
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80',
    description: 'Engineered for a high-volume cloud kitchen network in Delhi NCR. Built live order tracking, automated receipt generation, and instant kitchen printer integration.'
  },
  {
    id: 'ai-health-ehr',
    title: 'AuraHealth EHR & Doctor Portal',
    clientCategory: 'Hospital & Healthcare',
    tagline: 'AI-assisted electronic health records & patient consultation suite.',
    metrics: '45,000+ Consultations | 99.9% Uptime',
    techStack: ['React', 'TypeScript', 'Express', 'Gemini AI', 'PostgreSQL'],
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=80',
    description: 'A futuristic medical management portal for multi-specialty clinics featuring prescription voice OCR, automated WhatsApp appointment reminders, and lab report sync.'
  },
  {
    id: 'luxury-real-estate',
    title: 'Vanguard Luxury Estates',
    clientCategory: 'Real Estate & Construction',
    tagline: 'Ultra-luxurious property catalog with interactive 3D floorplan visualizer.',
    metrics: '₹120M Property Inquiries Captured',
    techStack: ['Next.js', 'Framer Motion', 'Tailwind v4', 'Mapbox API'],
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
    description: 'High-converting real estate portal for luxury villas in Goa & Gurgaon with virtual tours, instant agent call triggers, and custom mortgage EMI calculators.'
  },
  {
    id: 'smart-inventory-erp',
    title: 'OmniStock Enterprise ERP',
    clientCategory: 'Software & Supply Chain',
    tagline: 'Real-time multi-warehouse inventory & automated GST invoice generator.',
    metrics: '99.4% Stock Accuracy | 120,000 Invoices/Mo',
    techStack: ['TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind', 'Docker'],
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
    description: 'Custom inventory software for a major electronics distributor in Aligarh & Delhi featuring barcode scanning, low stock alerts, and automated purchase orders.'
  },
  {
    id: 'ai-fitness-app',
    title: 'HyperFit AI Fitness Companion',
    clientCategory: 'Mobile App Development',
    tagline: 'Cross-platform Android & iOS app with pose estimation AI workout tracking.',
    metrics: '85,000+ App Downloads | 4.8★ Play Store',
    techStack: ['Flutter', 'React Native', 'Gemini AI', 'Firebase', 'Stripe'],
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80',
    description: 'High-performance mobile application featuring real-time AI calorie estimation, customized workout plans, and social leaderboards.'
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: '1',
    clientName: 'Dr. Sameer Khan',
    roleAndCompany: 'Chief Director, CareMax Clinics',
    location: 'Aligarh, UP',
    avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    content: 'Rare Code Agency delivered our clinic website and patient appointment portal in just 5 days! Their team is exceptionally sharp. Patient bookings jumped by 240% in our first month.',
    projectDelivered: 'Clinic Portal & Doctor Scheduling System'
  },
  {
    id: '2',
    clientName: 'Ananya Sharma',
    roleAndCompany: 'Founder, UrbanBites Cloud Kitchen',
    location: 'New Delhi, India',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    content: 'The direct ordering website Rare Code Agency built for us eliminated huge Zomato/Swiggy commissions. The automated WhatsApp ordering system works like magic.',
    projectDelivered: 'Cloud Kitchen D2C Web App & WhatsApp Order Sync'
  },
  {
    id: '3',
    clientName: 'Rajesh Agarwal',
    roleAndCompany: 'Managing Director, Agarwal Builders',
    location: 'Noida / Gurgaon',
    avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    content: 'If you want a futuristic, ultra-fast website that makes your company look like a billion dollars, hire Rare Code Agency. The dark theme and glowing animations impressed all our luxury clients.',
    projectDelivered: 'Real Estate Portal & 3D Floorplan Viewer'
  },
  {
    id: '4',
    clientName: 'Vikramaditya Roy',
    roleAndCompany: 'CEO, Apex Logistics & Tech',
    location: 'Bangalore, India',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    content: 'We commissioned custom inventory & billing software from Rare Code Agency. Their code quality is pristine, documentation is thorough, and deployment was flawless.',
    projectDelivered: 'Custom ERP & Inventory Management Software'
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How fast can Rare Code Agency build my website or software?',
    answer: 'Standard business websites take 3-5 days. E-commerce & custom web applications take 5-9 days. Full-scale custom software and cross-platform mobile apps take 10-18 days. We work with intense speed without compromising pixel perfection.',
    category: 'Process'
  },
  {
    question: 'How does the WhatsApp Project Summary & Inquiry work?',
    answer: 'When you complete our 3-step project wizard, our system automatically formats a clean, professional AI project brief with your requirements, budget, timeline, and features. Clicking "Send to WhatsApp" launches a direct link to our primary team (+91 8979143560) for instant consultation.',
    category: 'General'
  },
  {
    question: 'Do you provide maintenance, hosting & source code ownership?',
    answer: 'Yes! 100% full source code ownership is transferred to you upon completion. We deploy your app on fast global CDNs (Vercel, AWS, Cloudflare) with automated SSL and offer 12 months of free maintenance support.',
    category: 'Support'
  },
  {
    question: 'Are your websites mobile-responsive and SEO-optimized?',
    answer: 'Every website engineered by Rare Code Agency achieves 95+ scores on Google Lighthouse. We build with mobile-first responsiveness (tested on iPhone, Android, iPad, Mac, Windows) and inject full Schema.org structured data, meta descriptions, and sitemaps.',
    category: 'Technical'
  },
  {
    question: 'What is your payment structure for custom software projects?',
    answer: 'We follow a milestone-based structure: 30% initial deposit to begin design & architecture, 40% upon staging build preview, and the remaining 30% after final sign-off, testing, and deployment.',
    category: 'Pricing'
  },
  {
    question: 'Can you build custom AI-powered features for my business?',
    answer: 'Absolutely. We specialize in integrating Gemini AI models, custom document RAG, AI chatbots, automated document generation, image recognition, and predictive analytics tailored to your industry.',
    category: 'Technical'
  }
];

export const TECH_STACK: TechStackCategory[] = [
  {
    category: 'Frontend & UI Frameworks',
    items: [
      { name: 'Next.js 15', icon: 'Globe', level: 'Expert', description: 'Server-side rendering, App Router, ultra-fast TTFB.' },
      { name: 'React 19', icon: 'Code', level: 'Expert', description: 'Concurrent mode, hooks architecture, modular UI.' },
      { name: 'TypeScript', icon: 'FileCode', level: 'Expert', description: '100% strict type safety, zero runtime errors.' },
      { name: 'Tailwind CSS v4', icon: 'Palette', level: 'Expert', description: 'Futuristic responsive utilities, zero bloat.' },
      { name: 'Motion / Framer', icon: 'Sparkles', level: 'Expert', description: 'Smooth 60FPS fluid UI transitions.' }
    ]
  },
  {
    category: 'Backend & Cloud Infrastructure',
    items: [
      { name: 'Node.js & Express', icon: 'Server', level: 'Expert', description: 'High-throughput RESTful & GraphQL APIs.' },
      { name: 'Python & FastAPI', icon: 'Terminal', level: 'Expert', description: 'AI pipelines, background worker processing.' },
      { name: 'PostgreSQL & Drizzle', icon: 'Database', level: 'Expert', description: 'ACID compliant relational data architecture.' },
      { name: 'Vercel & Cloud Run', icon: 'Cloud', level: 'Expert', description: 'Edge CDN distribution with 99.99% availability.' }
    ]
  },
  {
    category: 'AI & Intelligence Stack',
    items: [
      { name: 'Gemini 2.5 API', icon: 'Bot', level: 'Advanced', description: 'Multimodal AI processing, vision, and deep research.' },
      { name: 'RAG & Vector DBs', icon: 'Cpu', level: 'Advanced', description: 'Enterprise document search & semantic query engines.' },
      { name: 'Automated Workflows', icon: 'Zap', level: 'Expert', description: 'WhatsApp webhooks, email automation, CRM triggers.' }
    ]
  }
];
