import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { ALL_SERVICES } from '../data/servicesData';
import { PORTFOLIO_ITEMS, TESTIMONIALS, FAQ_ITEMS } from '../data/agencyData';
import { ServiceItem, PortfolioItem, TestimonialItem, FaqItem } from '../types';
import { LOGO_URL } from '../assets/logo';
import { db, auth } from '../lib/firebase';
import { doc, setDoc, onSnapshot, collection, addDoc, query, orderBy, getDoc } from 'firebase/firestore';
import { signInAnonymously } from 'firebase/auth';

export interface CategoryItem {
  id: string;
  name: string;
  isHidden: boolean;
  order: number;
}

export interface PricingPlanItem {
  id: string;
  name: string;
  price: string;
  delivery: string;
  badge: string;
  description: string;
  features: string[];
  isCustom?: boolean;
}

export interface HeroConfig {
  badgeText: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix: string;
  subtitles: string[];
  primaryCtaText: string;
  secondaryCtaText: string;
  headline?: string;
  subheadline?: string;
  typingPhrases?: string[];
}

export interface ContactConfig {
  whatsappNumber: string;
  whatsappRawNumber: string;
  email: string;
  address: string;
  companyName: string;
}

export interface SeoConfig {
  title: string;
  metaDescription: string;
  keywords: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  schemaMarkup: string;
  sitemapContent: string;
}

export interface FormConfig {
  budgetRanges: string[];
  projectCategories: string[];
  timelines: string[];
  projectTypes: string[];
  customFields: { id: string; label: string; type: string; options?: string[] }[];
}

export interface ThemeConfig {
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  cardBackground: string;
  glowColor: string;
  fontFamily: string;
  gradientFrom: string;
  gradientTo: string;
  logoUrl: string;
  backgroundStyle: string;
}

export interface CustomButton {
  id: string;
  name: string;
  label: string;
  color: string;
  textColor: string;
  link: string;
}

export interface EnquiryItem {
  id?: string;
  name: string;
  phone: string;
  email?: string;
  category?: string;
  budget?: string;
  timeline?: string;
  notes?: string;
  source?: string;
  status?: string;
  createdAt: string;
  // Detailed Project Enquiry Fields
  customerName?: string;
  businessName?: string;
  businessType?: string;
  city?: string;
  state?: string;
  country?: string;
  location?: string;
  projectType?: string;
  selectedCategory?: string;
  budgetRange?: string;
  completionTime?: string;
  businessDescription?: string;
  requiredFeatures?: string[];
  preferredDesignStyle?: string;
  existingWebsite?: string;
  preferredContactMethod?: string;
  summary?: string;
}

export interface WebsiteData {
  hero: HeroConfig;
  services: ServiceItem[];
  categories: CategoryItem[];
  packages: PricingPlanItem[];
  testimonials: TestimonialItem[];
  faqs: FaqItem[];
  portfolio: PortfolioItem[];
  contact: ContactConfig;
  seo: SeoConfig;
  formConfig: FormConfig;
  theme: ThemeConfig;
  buttons: CustomButton[];
}

const DEFAULT_CATEGORIES: CategoryItem[] = [
  { id: '1', name: 'Food & Hospitality', isHidden: false, order: 1 },
  { id: '2', name: 'Medical & Healthcare', isHidden: false, order: 2 },
  { id: '3', name: 'Retail & E-Commerce', isHidden: false, order: 3 },
  { id: '4', name: 'Property & Architecture', isHidden: false, order: 4 },
  { id: '5', name: 'Travel & Leisure', isHidden: false, order: 5 },
  { id: '6', name: 'Education & Learning', isHidden: false, order: 6 },
  { id: '7', name: 'Corporate & Professional', isHidden: false, order: 7 },
  { id: '8', name: 'Software & ERP', isHidden: false, order: 8 },
  { id: '9', name: 'Mobile Apps', isHidden: false, order: 9 },
  { id: '10', name: 'AI & Custom', isHidden: false, order: 10 }
];

const DEFAULT_PACKAGES: PricingPlanItem[] = [
  {
    id: 'basic',
    name: 'Basic Business Website',
    price: '₹14,999 / $199',
    delivery: '3-5 Days',
    badge: 'Starter',
    description: 'Ideal for small local businesses, food joints, clinics & personal brands needing a fast digital storefront.',
    features: [
      'Responsive Cyberpunk Light/Dark UI',
      '3-5 Pages (Home, Services, Contact)',
      'Direct WhatsApp Inquiry Integration',
      'Google Maps & Review Sync',
      'Basic SEO & Meta Tag Injection'
    ]
  },
  {
    id: 'standard',
    name: 'Standard Custom Application',
    price: '₹29,999 / $399',
    delivery: '5-7 Days',
    badge: 'Most Popular',
    description: 'For growing enterprises requiring e-commerce, custom booking systems, database CRM, or custom inventory management.',
    features: [
      'Full E-Commerce / Booking Engine',
      'Payment Gateway (Razorpay/Stripe)',
      'Admin Dashboard & Order Management',
      'Automated WhatsApp/Email Invoices',
      '100/100 Lighthouse Performance Goal'
    ]
  },
  {
    id: 'premium',
    name: 'Enterprise AI & Custom Suite',
    price: '₹69,999 / $899',
    delivery: '10-15 Days',
    badge: 'Enterprise AI',
    description: 'Bespoke AI-powered mobile app, multi-warehouse ERP, or complex custom SaaS with Gemini 2.5 AI integration.',
    features: [
      'Server-Side Gemini AI & Custom RAG',
      'Cross-Platform iOS & Android App',
      'High-Scalability Cloud Infrastructure',
      'Role-Based Admin Access & Analytics',
      '12 Months Free Technical Support'
    ]
  }
];

const DEFAULT_WEBSITE_DATA: WebsiteData = {
  hero: {
    badgeText: 'ZACKROX • HIGH-PRECISION SOFTWARE ENGINEERING',
    titlePrefix: 'Architecting',
    titleHighlight: 'Zackrox Digital Ecosystems',
    titleSuffix: 'For Enterprises',
    subtitles: [
      'Engineered in 3-5 Days with Next.js & Server-Side Gemini AI',
      'Eliminate High Commissions with Direct Web Ecosystems',
      'Built for Scale, 95+ Lighthouse Speed & Maximum Lead Conversion'
    ],
    primaryCtaText: 'Launch Project Wizard',
    secondaryCtaText: 'Explore 50+ Categories',
    typingPhrases: [
      'Custom Websites & E-Commerce Platforms.',
      'Inventory, POS & Enterprise ERP Software.',
      'Android & iOS Native Mobile Applications.',
      'Gemini AI Automation & Custom Chatbots.'
    ]
  },
  services: ALL_SERVICES,
  categories: DEFAULT_CATEGORIES,
  packages: DEFAULT_PACKAGES,
  testimonials: TESTIMONIALS,
  faqs: FAQ_ITEMS,
  portfolio: PORTFOLIO_ITEMS,
  contact: {
    whatsappNumber: '+91 8979143560',
    whatsappRawNumber: '918979143560',
    email: 'contact@zackrox.com',
    address: 'Cyber Tech Tower, Sector 62, Noida / Gurgaon, India',
    companyName: 'Zackrox'
  },
  seo: {
    title: 'Zackrox — High-Precision Software & Cybernetic Web Development',
    metaDescription: 'Architecting high-converting websites, custom ERP software, mobile apps, and Gemini AI solutions. Delivered in 3-15 days with 95+ Lighthouse speed.',
    keywords: 'website development agency, custom software, ERP development, Gemini AI integration, mobile app development, Zackrox',
    ogTitle: 'Zackrox — Architecting Digital Ecosystems',
    ogDescription: 'Premier software development agency specializing in ultra-fast web apps, custom ERP, and enterprise AI.',
    ogImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
    schemaMarkup: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "Zackrox",
      "operatingSystem": "Web",
      "applicationCategory": "BusinessApplication"
    }, null, 2),
    sitemapContent: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>https://zackrox.com/</loc><priority>1.0</priority></url>\n</urlset>`
  },
  formConfig: {
    budgetRanges: [
      '₹10,000 - ₹25,000 ($130 - $300)',
      '₹25,000 - ₹50,000 ($300 - $650)',
      '₹50,000 - ₹1,000,000 ($650 - $12,000)',
      '₹1,000,000+ ($12,000+)'
    ],
    projectCategories: [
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
    ],
    timelines: ['Urgent (2-4 Days)', 'Standard (5-7 Days)', 'Extended (10-15 Days)'],
    projectTypes: ['Website', 'Software', 'App', 'AI Solution', 'Custom Full-Stack'],
    customFields: [
      { id: '1', label: 'Preferred Contact Method', type: 'select', options: ['WhatsApp', 'Phone Call', 'Email'] },
      { id: '2', label: 'Existing Website URL (Optional)', type: 'text' }
    ]
  },
  theme: {
    primaryColor: '#00F0FF',
    secondaryColor: '#0066FF',
    backgroundColor: '#050505',
    cardBackground: 'rgba(10, 10, 14, 0.85)',
    glowColor: 'rgba(0, 240, 255, 0.4)',
    fontFamily: 'system-ui, sans-serif',
    gradientFrom: '#00F0FF',
    gradientTo: '#0066FF',
    logoUrl: LOGO_URL,
    backgroundStyle: 'circuit'
  },
  buttons: [
    { id: 'hero-wizard', name: 'Hero Primary CTA', label: 'Launch Project Wizard', color: '#00F0FF', textColor: '#000000', link: '#wizard' },
    { id: 'hero-categories', name: 'Hero Secondary CTA', label: 'Explore 50+ Categories', color: 'rgba(255,255,255,0.05)', textColor: '#ffffff', link: '#categories' },
    { id: 'footer-whatsapp', name: 'WhatsApp Direct CTA', label: 'WhatsApp (+91 8979143560)', color: '#10B981', textColor: '#ffffff', link: 'https://wa.me/918979143560' }
  ]
};

const OWNER_PASSWORD_SECRET = 'Rare Code optimizer 2011';
const INACTIVITY_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes

const sanitizeWebsiteData = (data: WebsiteData): WebsiteData => {
  if (!data) return DEFAULT_WEBSITE_DATA;

  // Clean legacy brand string occurrences if any exist in stored data
  try {
    let rawJson = JSON.stringify(data);
    if (rawJson.includes('Rare Code') || rawJson.includes('rarecode') || rawJson.includes('RARE CODE')) {
      rawJson = rawJson
        .replace(/Rare Code Agency/g, 'Zackrox')
        .replace(/RARE CODE AGENCY/g, 'ZACKROX')
        .replace(/Rare Code/g, 'Zackrox')
        .replace(/RARE CODE/g, 'ZACKROX')
        .replace(/rarecodeagency@gmail\.com/g, 'contact@zackrox.com')
        .replace(/rarecodeagency\.com/g, 'zackrox.com');
      data = JSON.parse(rawJson);
    }
  } catch (e) {
    console.error('Error replacing legacy brand string in sanitizeWebsiteData', e);
  }

  return {
    ...DEFAULT_WEBSITE_DATA,
    ...data,
    hero: { ...DEFAULT_WEBSITE_DATA.hero, ...(data.hero || {}) },
    contact: { ...DEFAULT_WEBSITE_DATA.contact, ...(data.contact || {}) },
    services: Array.isArray(data.services) && data.services.length > 0 ? data.services : DEFAULT_WEBSITE_DATA.services,
    packages: Array.isArray(data.packages) && data.packages.length > 0 ? data.packages : DEFAULT_WEBSITE_DATA.packages,
    portfolio: Array.isArray(data.portfolio) ? data.portfolio : DEFAULT_WEBSITE_DATA.portfolio,
    testimonials: Array.isArray(data.testimonials) ? data.testimonials : DEFAULT_WEBSITE_DATA.testimonials,
    faqs: Array.isArray(data.faqs) ? data.faqs : DEFAULT_WEBSITE_DATA.faqs,
    categories: Array.isArray(data.categories) && data.categories.length > 0 ? data.categories : DEFAULT_WEBSITE_DATA.categories,
    buttons: Array.isArray(data.buttons) ? data.buttons : DEFAULT_WEBSITE_DATA.buttons,
    formConfig: { ...DEFAULT_WEBSITE_DATA.formConfig, ...(data.formConfig || {}) },
    seo: { ...DEFAULT_WEBSITE_DATA.seo, ...(data.seo || {}) },
    theme: {
      ...DEFAULT_WEBSITE_DATA.theme,
      ...(data.theme || {}),
      logoUrl: (!data.theme?.logoUrl || data.theme.logoUrl.includes('unsplash.com')) ? LOGO_URL : data.theme.logoUrl
    }
  };
};

interface OwnerContextType {
  // Auth state
  isOwnerMode: boolean;
  loginError: string | null;
  loginModalOpen: boolean;
  ownerDashboardOpen: boolean;
  isPreviewingDraft: boolean;
  setLoginModalOpen: (open: boolean) => void;
  setOwnerDashboardOpen: (open: boolean) => void;
  setIsPreviewingDraft: (preview: boolean) => void;
  login: (password: string) => Promise<boolean>;
  logout: () => void;

  // Active website data (Draft if previewing or in owner mode, Published otherwise)
  data: WebsiteData;
  draftData: WebsiteData;
  publishedData: WebsiteData;
  enquiries: EnquiryItem[];

  // Working draft updates
  updateDraft: (updater: (prev: WebsiteData) => WebsiteData) => void;
  
  // Publish bar actions
  saveDraft: () => Promise<void>;
  discardDraft: () => Promise<void>;
  publishChanges: () => Promise<void>;
  submitEnquiry: (enquiry: Omit<EnquiryItem, 'id' | 'createdAt'>) => Promise<void>;
  
  // Quick helper updaters
  updateServicePrice: (serviceId: string, newPrice: string) => void;
  addService: (service: ServiceItem) => void;
  removeService: (serviceId: string) => void;
  updateService: (service: ServiceItem) => void;

  addCategory: (categoryName: string) => void;
  removeCategory: (categoryId: string) => void;
  toggleHideCategory: (categoryId: string) => void;
  reorderCategories: (newCategories: CategoryItem[]) => void;
}

const OwnerContext = createContext<OwnerContextType | undefined>(undefined);

export const OwnerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Published data state
  const [publishedData, setPublishedData] = useState<WebsiteData>(() => {
    try {
      const saved = localStorage.getItem('RARE_CODE_PUBLISHED_DATA');
      if (saved) return sanitizeWebsiteData(JSON.parse(saved));
    } catch (e) {
      console.error('Failed to parse published data from localStorage', e);
    }
    return DEFAULT_WEBSITE_DATA;
  });

  // Draft data state
  const [draftData, setDraftData] = useState<WebsiteData>(() => {
    try {
      const saved = localStorage.getItem('RARE_CODE_DRAFT_DATA');
      if (saved) return sanitizeWebsiteData(JSON.parse(saved));
    } catch (e) {
      console.error('Failed to parse draft data from localStorage', e);
    }
    return publishedData;
  });

  // Enquiries list state
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>([]);

  // Owner Auth state
  const [isOwnerMode, setIsOwnerMode] = useState<boolean>(() => {
    return sessionStorage.getItem('RARE_CODE_OWNER_SESSION') === 'active';
  });

  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginModalOpen, setLoginModalOpen] = useState<boolean>(false);
  const [ownerDashboardOpen, setOwnerDashboardOpen] = useState<boolean>(false);
  const [isPreviewingDraft, setIsPreviewingDraft] = useState<boolean>(false);
  const [lastActiveTime, setLastActiveTime] = useState<number>(Date.now());

  // Ensure Firebase Auth session exists
  useEffect(() => {
    signInAnonymously(auth).catch((err) => {
      console.warn('Firebase anonymous auth warning:', err.message);
    });
  }, []);

  // Realtime Firestore Sync for Published & Draft Configs
  useEffect(() => {
    // Listener for Published Config
    const pubRef = doc(db, 'configs', 'published');
    const unsubPublished = onSnapshot(pubRef, (snap) => {
      if (snap.exists()) {
        const val = sanitizeWebsiteData(snap.data() as WebsiteData);
        setPublishedData(val);
        localStorage.setItem('RARE_CODE_PUBLISHED_DATA', JSON.stringify(val));
      } else {
        // Seed initial default published config to Firestore
        setDoc(pubRef, DEFAULT_WEBSITE_DATA).catch(console.error);
      }
    }, (err) => {
      console.warn('Firestore published listener warning:', err.message);
    });

    // Listener for Draft Config
    const draftRef = doc(db, 'configs', 'draft');
    const unsubDraft = onSnapshot(draftRef, (snap) => {
      if (snap.exists()) {
        const val = sanitizeWebsiteData(snap.data() as WebsiteData);
        setDraftData(val);
        localStorage.setItem('RARE_CODE_DRAFT_DATA', JSON.stringify(val));
      } else {
        // Seed initial default draft config to Firestore
        setDoc(draftRef, DEFAULT_WEBSITE_DATA).catch(console.error);
      }
    }, (err) => {
      console.warn('Firestore draft listener warning:', err.message);
    });

    // Listener for Enquiries
    const enquiriesRef = collection(db, 'enquiries');
    const q = query(enquiriesRef, orderBy('createdAt', 'desc'));
    const unsubEnquiries = onSnapshot(q, (snap) => {
      const items: EnquiryItem[] = [];
      snap.forEach((docSnap) => {
        items.push({ id: docSnap.id, ...docSnap.data() } as EnquiryItem);
      });
      setEnquiries(items);
    }, (err) => {
      console.warn('Firestore enquiries listener warning:', err.message);
    });

    return () => {
      unsubPublished();
      unsubDraft();
      unsubEnquiries();
    };
  }, []);

  // Active data viewed on the site
  const activeData = isPreviewingDraft || isOwnerMode ? draftData : publishedData;

  // Activity listeners for 30 minute auto-logout
  const resetInactivityTimer = useCallback(() => {
    setLastActiveTime(Date.now());
  }, []);

  useEffect(() => {
    if (!isOwnerMode) return;

    const events = ['mousemove', 'keydown', 'scroll', 'click', 'touchstart'];
    events.forEach(evt => window.addEventListener(evt, resetInactivityTimer));

    const checkInterval = setInterval(() => {
      if (Date.now() - lastActiveTime > INACTIVITY_TIMEOUT_MS) {
        logout();
      }
    }, 10000);

    return () => {
      events.forEach(evt => window.removeEventListener(evt, resetInactivityTimer));
      clearInterval(checkInterval);
    };
  }, [isOwnerMode, lastActiveTime, resetInactivityTimer]);

  // Login handler
  const login = async (password: string): Promise<boolean> => {
    if (password === OWNER_PASSWORD_SECRET) {
      try {
        await signInAnonymously(auth);
      } catch (e) {
        console.warn('Auth sign-in fallback', e);
      }
      setIsOwnerMode(true);
      setLoginError(null);
      setLoginModalOpen(false);
      setOwnerDashboardOpen(true);
      sessionStorage.setItem('RARE_CODE_OWNER_SESSION', 'active');
      setLastActiveTime(Date.now());
      return true;
    } else {
      setLoginError('Access Denied: Invalid Owner Security Key');
      return false;
    }
  };

  // Logout handler
  const logout = () => {
    setIsOwnerMode(false);
    setOwnerDashboardOpen(false);
    setIsPreviewingDraft(false);
    sessionStorage.removeItem('RARE_CODE_OWNER_SESSION');
  };

  // Draft updates - saves instantly to draft state, localStorage, and Firestore draft document
  const updateDraft = (updater: (prev: WebsiteData) => WebsiteData) => {
    setDraftData(prev => {
      const updated = updater(prev);
      localStorage.setItem('RARE_CODE_DRAFT_DATA', JSON.stringify(updated));
      // Sync immediately to Firestore draft doc so working edits persist across sessions
      setDoc(doc(db, 'configs', 'draft'), updated).catch((err) => console.error('Firestore draft sync error:', err));
      return updated;
    });
  };

  const saveDraft = async (): Promise<void> => {
    try {
      const sanitized = sanitizeWebsiteData(draftData);
      localStorage.setItem('RARE_CODE_DRAFT_DATA', JSON.stringify(sanitized));
      await setDoc(doc(db, 'configs', 'draft'), sanitized);
    } catch (e: any) {
      console.error('Failed to save to Firestore', e);
      throw new Error(e?.message || 'Database connection error during save.');
    }
  };

  const discardDraft = async (): Promise<void> => {
    try {
      const snap = await getDoc(doc(db, 'configs', 'published'));
      let val: WebsiteData;
      if (snap.exists()) {
        val = sanitizeWebsiteData(snap.data() as WebsiteData);
      } else {
        val = publishedData;
      }
      setDraftData(val);
      localStorage.setItem('RARE_CODE_DRAFT_DATA', JSON.stringify(val));
      await setDoc(doc(db, 'configs', 'draft'), val);
    } catch (e: any) {
      console.error('Failed to discard draft in Firestore', e);
      throw new Error(e?.message || 'Failed to restore published version.');
    }
  };

  const publishChanges = async (): Promise<void> => {
    try {
      const dataToPublish = sanitizeWebsiteData(draftData);
      setPublishedData(dataToPublish);
      localStorage.setItem('RARE_CODE_PUBLISHED_DATA', JSON.stringify(dataToPublish));
      localStorage.setItem('RARE_CODE_DRAFT_DATA', JSON.stringify(dataToPublish));
      
      // Save to both published and draft in Firestore atomically
      await Promise.all([
        setDoc(doc(db, 'configs', 'published'), dataToPublish),
        setDoc(doc(db, 'configs', 'draft'), dataToPublish)
      ]);
    } catch (e: any) {
      console.error('Failed to publish changes to Firestore', e);
      throw new Error(e?.message || 'Database connection error during publish.');
    }
  };

  const submitEnquiry = async (enquiryData: Omit<EnquiryItem, 'id' | 'createdAt'>) => {
    const payload: EnquiryItem = {
      ...enquiryData,
      createdAt: new Date().toISOString(),
      status: 'new'
    };
    try {
      await addDoc(collection(db, 'enquiries'), payload);
    } catch (e) {
      console.error('Failed to submit enquiry to Firestore', e);
    }
  };

  // Helper updaters
  const updateServicePrice = (serviceId: string, newPrice: string) => {
    updateDraft(prev => ({
      ...prev,
      services: prev.services.map(s => s.id === serviceId ? { ...s, startingPrice: newPrice } : s)
    }));
  };

  const addService = (service: ServiceItem) => {
    updateDraft(prev => ({
      ...prev,
      services: [service, ...prev.services]
    }));
  };

  const removeService = (serviceId: string) => {
    updateDraft(prev => ({
      ...prev,
      services: prev.services.filter(s => s.id !== serviceId)
    }));
  };

  const updateService = (updatedService: ServiceItem) => {
    updateDraft(prev => ({
      ...prev,
      services: prev.services.map(s => s.id === updatedService.id ? updatedService : s)
    }));
  };

  const addCategory = (categoryName: string) => {
    updateDraft(prev => {
      const newCat: CategoryItem = {
        id: `cat-${Date.now()}`,
        name: categoryName,
        isHidden: false,
        order: prev.categories.length + 1
      };
      return {
        ...prev,
        categories: [...prev.categories, newCat]
      };
    });
  };

  const removeCategory = (categoryId: string) => {
    updateDraft(prev => ({
      ...prev,
      categories: prev.categories.filter(c => c.id !== categoryId)
    }));
  };

  const toggleHideCategory = (categoryId: string) => {
    updateDraft(prev => ({
      ...prev,
      categories: prev.categories.map(c => c.id === categoryId ? { ...c, isHidden: !c.isHidden } : c)
    }));
  };

  const reorderCategories = (newCategories: CategoryItem[]) => {
    updateDraft(prev => ({
      ...prev,
      categories: newCategories
    }));
  };

  return (
    <OwnerContext.Provider
      value={{
        isOwnerMode,
        loginError,
        loginModalOpen,
        ownerDashboardOpen,
        isPreviewingDraft,
        setLoginModalOpen,
        setOwnerDashboardOpen,
        setIsPreviewingDraft,
        login,
        logout,
        data: activeData,
        draftData,
        publishedData,
        enquiries,
        updateDraft,
        saveDraft,
        discardDraft,
        publishChanges,
        submitEnquiry,
        updateServicePrice,
        addService,
        removeService,
        updateService,
        addCategory,
        removeCategory,
        toggleHideCategory,
        reorderCategories
      }}
    >
      {children}
    </OwnerContext.Provider>
  );
};

export const useOwner = () => {
  const context = useContext(OwnerContext);
  if (!context) {
    throw new Error('useOwner must be used within an OwnerProvider');
  }
  return context;
};
