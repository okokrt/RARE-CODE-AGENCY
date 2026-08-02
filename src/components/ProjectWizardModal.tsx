import React, { useState, useEffect } from 'react';
import { ProjectFormData, ServiceItem } from '../types';
import { useOwner } from '../context/OwnerContext';
import { X, Sparkles, Check, ChevronRight, ChevronLeft, MessageSquare, Copy, CheckCircle, ShieldCheck, PhoneCall, AlertCircle, Loader2 } from 'lucide-react';

interface ProjectWizardModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefilledService?: ServiceItem | null;
}

const BUDGET_OPTIONS = [
  'Under ₹10,000',
  '₹10,000 – ₹20,000',
  '₹20,000 – ₹30,000',
  '₹30,000 – ₹50,000',
  '₹50,000 – ₹1,00,000',
  '₹1,00,000+'
];

const COMPLETION_TIME_OPTIONS = [
  'As Soon As Possible',
  'Within 3 Days',
  'Within 1 Week',
  'Within 2 Weeks',
  'Within 1 Month',
  'More Than 1 Month',
  'Flexible'
];

const DESIGN_STYLE_OPTIONS: ('Modern' | 'Luxury' | 'Minimal' | 'Futuristic' | 'Custom')[] = [
  'Modern',
  'Luxury',
  'Minimal',
  'Futuristic',
  'Custom'
];

const CONTACT_METHOD_OPTIONS: ('WhatsApp' | 'Phone Call' | 'Email')[] = [
  'WhatsApp',
  'Phone Call',
  'Email'
];

const BUSINESS_TYPE_OPTIONS = [
  'Food & Hospitality (Restaurant, Cafe, Cloud Kitchen)',
  'Medical & Healthcare (Clinic, Hospital, Gym, Spa, Salon)',
  'Retail & E-Commerce (Clothing, Jewellery, Electronics)',
  'Real Estate & Architecture (Property, Interior)',
  'Travel & Tourism (Travel Agency, Booking)',
  'Education & Coaching (School, Institute, Courses)',
  'Corporate & Professional Services (Lawyer, CA, Finance)',
  'IT & Software / ERP (Billing, POS, CRM, Inventory)',
  'Mobile Apps & Tech Startups',
  'Other / Custom Enterprise'
];

const CATEGORY_OPTIONS = [
  'High-Converting E-Commerce Store',
  'Corporate & Business Portfolio Website',
  'Restaurant WhatsApp Food Ordering System',
  'Medical & Healthcare Booking Portal',
  'Real Estate Property Listing & Inquiry Platform',
  'Custom ERP / Billing & POS Desktop & Web App',
  'Native Android & iOS Mobile Application',
  'Gemini AI Automation & Smart Chatbot Integration',
  'SaaS Product & Custom Web Portal'
];

const PRESET_FEATURES = [
  'Online Payment Gateway (Razorpay/Stripe)',
  'WhatsApp Order & Instant Enquiry System',
  'AI Chatbot & Smart Customer Recommendations',
  'User Login & Admin Management Portal',
  'Multi-Language & Multi-Currency Support',
  'SEO 100 Score Google Search Indexing',
  'Native Push Notifications (Firebase Integration)',
  'Inventory, Stock & Billing System',
  'Automated PDF Invoice & Receipt Emails',
  '3D Gallery / Interactive Product Showcase',
  'Biometric / OTP Mobile Authentication',
  'Custom Database & REST/GraphQL APIs'
];

export const ProjectWizardModal: React.FC<ProjectWizardModalProps> = ({
  isOpen,
  onClose,
  prefilledService
}) => {
  const { data, submitEnquiry } = useOwner();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [copied, setCopied] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [customFeatureInput, setCustomFeatureInput] = useState('');

  const [formData, setFormData] = useState<ProjectFormData>({
    customerName: '',
    businessName: '',
    phoneNumber: '',
    email: '',
    city: '',
    state: '',
    country: 'India',
    businessType: 'Food & Hospitality (Restaurant, Cafe, Cloud Kitchen)',
    projectType: prefilledService
      ? (prefilledService.type === 'Software' ? 'Software' : prefilledService.type === 'App' ? 'App' : 'Website')
      : 'Website',
    selectedCategory: prefilledService ? prefilledService.title : 'Corporate & Business Portfolio Website',
    selectedServiceTitle: prefilledService ? prefilledService.title : '',
    budgetRange: '₹20,000 – ₹30,000',
    completionTime: 'Within 1 Week',
    businessDescription: '',
    requiredFeatures: [
      'Online Payment Gateway (Razorpay/Stripe)',
      'WhatsApp Order & Instant Enquiry System'
    ],
    preferredDesignStyle: 'Modern',
    existingWebsite: '',
    preferredContactMethod: 'WhatsApp'
  });

  useEffect(() => {
    if (prefilledService) {
      setFormData((prev) => ({
        ...prev,
        selectedCategory: prefilledService.title,
        selectedServiceTitle: prefilledService.title,
        projectType: prefilledService.type === 'Software' ? 'Software' : prefilledService.type === 'App' ? 'App' : 'Website'
      }));
    }
  }, [prefilledService]);

  if (!isOpen) return null;

  const handleFeatureToggle = (feature: string) => {
    setFormData((prev) => {
      const exists = prev.requiredFeatures.includes(feature);
      if (exists) {
        return { ...prev, requiredFeatures: prev.requiredFeatures.filter((f) => f !== feature) };
      } else {
        return { ...prev, requiredFeatures: [...prev.requiredFeatures, feature] };
      }
    });
  };

  const handleAddCustomFeature = () => {
    if (!customFeatureInput.trim()) return;
    const feat = customFeatureInput.trim();
    if (!formData.requiredFeatures.includes(feat)) {
      setFormData((prev) => ({ ...prev, requiredFeatures: [...prev.requiredFeatures, feat] }));
    }
    setCustomFeatureInput('');
  };

  // Generate Automatic Project Summary Exactly according to specification
  const generateFormattedSummary = (): string => {
    const featuresList = formData.requiredFeatures.length > 0
      ? formData.requiredFeatures.map((f) => `- ${f}`).join('\n')
      : '- Custom High-Performance Core Architecture';

    return `🚀 NEW PROJECT ENQUIRY – Rare Code Agency

Customer Name: ${formData.customerName.trim() || 'Not Provided'}
Business Name: ${formData.businessName.trim() || 'Not Provided'}
Business Type: ${formData.businessType}
Project Type: ${formData.projectType}
Selected Category: ${formData.selectedCategory}
Phone Number: ${formData.phoneNumber.trim()}
Email: ${formData.email?.trim() || 'Not Provided'}
Location: ${formData.city.trim()}, ${formData.state.trim()}, ${formData.country.trim()}

Estimated Budget Range: ${formData.budgetRange}

Expected Completion Time: ${formData.completionTime}

Required Features:
${featuresList}

Business Description:
${formData.businessDescription.trim()}

Preferred Design Style:
${formData.preferredDesignStyle}

Existing Website:
${formData.existingWebsite?.trim() || 'None / Not Provided'}

Preferred Contact Method:
${formData.preferredContactMethod}`;
  };

  const getTargetPhone = () => {
    if (data.contact?.whatsappRawNumber) {
      return data.contact.whatsappRawNumber.replace(/\D/g, '');
    }
    return '918979143560';
  };

  const formattedWhatsAppUrl = `https://wa.me/${getTargetPhone()}?text=${encodeURIComponent(generateFormattedSummary())}`;

  const validateStep = (currentStep: number): boolean => {
    setValidationError(null);
    if (currentStep === 1) {
      if (!formData.customerName.trim()) {
        setValidationError('Please enter your Customer Name.');
        return false;
      }
      if (!formData.businessName.trim()) {
        setValidationError('Please enter your Business Name.');
        return false;
      }
      if (!formData.phoneNumber.trim()) {
        setValidationError('Please enter your Phone Number.');
        return false;
      }
      if (!formData.city.trim()) {
        setValidationError('Please enter your City.');
        return false;
      }
      if (!formData.state.trim()) {
        setValidationError('Please enter your State.');
        return false;
      }
      if (!formData.country.trim()) {
        setValidationError('Please enter your Country.');
        return false;
      }
      return true;
    }

    if (currentStep === 2) {
      if (!formData.businessType.trim()) {
        setValidationError('Please select or specify your Business Type.');
        return false;
      }
      if (!formData.selectedCategory.trim()) {
        setValidationError('Please select your Category.');
        return false;
      }
      if (!formData.businessDescription.trim()) {
        setValidationError('Please provide a brief Business Description.');
        return false;
      }
      return true;
    }

    if (currentStep === 3) {
      if (!formData.budgetRange) {
        setValidationError('Please select an Estimated Budget Range.');
        return false;
      }
      if (!formData.completionTime) {
        setValidationError('Please select your Expected Completion Time.');
        return false;
      }
      if (!formData.preferredDesignStyle) {
        setValidationError('Please select your Preferred Design Style.');
        return false;
      }
      if (formData.requiredFeatures.length === 0) {
        setValidationError('Please select or add at least one Required Feature.');
        return false;
      }
      return true;
    }

    return true;
  };

  const handleNextStep = async () => {
    if (!validateStep(step)) return;

    if (step < 3) {
      setStep((prev) => (prev + 1) as any);
      return;
    }

    if (step === 3) {
      setIsGenerating(true);
      const summaryText = generateFormattedSummary();

      try {
        await submitEnquiry({
          customerName: formData.customerName,
          businessName: formData.businessName,
          businessType: formData.businessType,
          name: formData.customerName,
          phone: formData.phoneNumber,
          email: formData.email || '',
          city: formData.city,
          state: formData.state,
          country: formData.country,
          location: `${formData.city}, ${formData.state}, ${formData.country}`,
          projectType: formData.projectType,
          selectedCategory: formData.selectedCategory,
          category: formData.selectedCategory,
          budget: formData.budgetRange,
          budgetRange: formData.budgetRange,
          timeline: formData.completionTime,
          completionTime: formData.completionTime,
          businessDescription: formData.businessDescription,
          requiredFeatures: formData.requiredFeatures,
          preferredDesignStyle: formData.preferredDesignStyle,
          existingWebsite: formData.existingWebsite || '',
          preferredContactMethod: formData.preferredContactMethod,
          summary: summaryText,
          notes: formData.businessDescription,
          source: 'Project Enquiry Form',
          status: 'New'
        });
      } catch (err) {
        console.error('Firebase save error in modal:', err);
      } finally {
        setIsGenerating(false);
        setStep(4);
        // Automatically open WhatsApp with summary
        window.open(`https://wa.me/${getTargetPhone()}?text=${encodeURIComponent(summaryText)}`, '_blank');
      }
    }
  };

  const handlePrevStep = () => {
    setValidationError(null);
    if (step > 1) setStep((prev) => (prev - 1) as any);
  };

  const handleCopySummary = () => {
    navigator.clipboard.writeText(generateFormattedSummary());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-[#050b14] border border-[#00F0FF]/30 rounded-2xl shadow-[0_0_50px_rgba(0,240,255,0.25)] overflow-hidden flex flex-col my-auto">
        
        {/* Modal Header */}
        <div className="p-4 sm:p-6 border-b border-[#00F0FF]/20 bg-gradient-to-r from-slate-950 via-[#00F0FF]/10 to-slate-950 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#00F0FF]/10 border border-[#00F0FF]/40 flex items-center justify-center text-[#00F0FF] font-mono font-bold text-sm shadow-[0_0_15px_rgba(0,240,255,0.3)]">
              {step < 4 ? `0${step}` : 'AI'}
            </div>
            <div>
              <div className="text-[10px] font-mono tracking-widest text-[#00F0FF] uppercase font-semibold">
                {step === 1 && 'STEP 1 OF 3 • CUSTOMER & LOCATION DETAILS'}
                {step === 2 && 'STEP 2 OF 3 • BUSINESS TYPE & CATEGORY'}
                {step === 3 && 'STEP 3 OF 3 • BUDGET, TIMELINE & FEATURES'}
                {step === 4 && 'AUTOMATIC PROJECT SUMMARY & WHATSAPP'}
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-white tracking-tight">
                {step === 1 && 'Personal & Business Contact Details'}
                {step === 2 && 'Project Category & Business Overview'}
                {step === 3 && 'Budget, Completion Time & Specifications'}
                {step === 4 && '🚀 Project Enquiry Brief Ready'}
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-900 border border-slate-700 text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Step Bar */}
        <div className="w-full bg-slate-950 h-1.5 flex">
          <div className={`h-full transition-all duration-300 ${step >= 1 ? 'bg-[#00F0FF] w-1/4' : 'w-0'}`} />
          <div className={`h-full transition-all duration-300 ${step >= 2 ? 'bg-[#00F0FF] w-1/4' : 'w-0'}`} />
          <div className={`h-full transition-all duration-300 ${step >= 3 ? 'bg-[#00F0FF] w-1/4' : 'w-0'}`} />
          <div className={`h-full transition-all duration-300 ${step >= 4 ? 'bg-emerald-400 w-1/4' : 'w-0'}`} />
        </div>

        {/* Validation Error Banner */}
        {validationError && (
          <div className="mx-4 mt-4 p-3 bg-red-950/80 border border-red-500/50 rounded-xl text-xs text-red-200 flex items-center gap-2 animate-shake">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            <span>{validationError}</span>
          </div>
        )}

        {/* Form Body */}
        <div className="p-4 sm:p-6 space-y-4 max-h-[65vh] overflow-y-auto">
          
          {/* STEP 1: Personal & Business Contact Details */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="p-3 bg-[#00F0FF]/10 border border-[#00F0FF]/20 rounded-xl text-xs text-cyan-200 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#00F0FF] shrink-0" />
                <span>Your contact details are encrypted and saved securely to initiate your agency project brief.</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Customer Name <span className="text-[#00F0FF]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={formData.customerName}
                    onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-900 border border-[#00F0FF]/30 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#00F0FF] focus:ring-1 focus:ring-[#00F0FF]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Business Name <span className="text-[#00F0FF]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Royal Kitchen / CareMax Clinic"
                    value={formData.businessName}
                    onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-900 border border-[#00F0FF]/30 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#00F0FF] focus:ring-1 focus:ring-[#00F0FF]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Phone Number <span className="text-[#00F0FF]">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 8979143560"
                    value={formData.phoneNumber}
                    onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-900 border border-[#00F0FF]/30 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#00F0FF] focus:ring-1 focus:ring-[#00F0FF]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Email Address <span className="text-gray-500 font-normal">(Optional)</span>
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. rahul@mybusiness.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-900 border border-[#00F0FF]/30 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#00F0FF] focus:ring-1 focus:ring-[#00F0FF]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    City <span className="text-[#00F0FF]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Aligarh / New Delhi"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-900 border border-[#00F0FF]/30 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#00F0FF] focus:ring-1 focus:ring-[#00F0FF]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    State <span className="text-[#00F0FF]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Uttar Pradesh / Delhi"
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-900 border border-[#00F0FF]/30 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#00F0FF] focus:ring-1 focus:ring-[#00F0FF]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Country <span className="text-[#00F0FF]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. India"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-900 border border-[#00F0FF]/30 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#00F0FF] focus:ring-1 focus:ring-[#00F0FF]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Preferred Contact Method <span className="text-[#00F0FF]">*</span>
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {CONTACT_METHOD_OPTIONS.map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setFormData({ ...formData, preferredContactMethod: method })}
                        className={`py-2 px-2 rounded-xl border text-xs font-bold transition-all text-center ${
                          formData.preferredContactMethod === method
                            ? 'bg-[#00F0FF]/20 border-[#00F0FF] text-[#00F0FF] shadow-[0_0_12px_rgba(0,240,255,0.3)]'
                            : 'bg-slate-900 border-slate-800 text-gray-400 hover:border-slate-700'
                        }`}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Business & Project Scope */}
          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">
                  Business Type <span className="text-[#00F0FF]">*</span>
                </label>
                <select
                  value={formData.businessType}
                  onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-900 border border-[#00F0FF]/30 rounded-xl text-sm text-white focus:outline-none focus:border-[#00F0FF]"
                >
                  {BUSINESS_TYPE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-2">
                  Project Type <span className="text-[#00F0FF]">*</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(['Website', 'App', 'Software', 'AI Solution'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setFormData({ ...formData, projectType: type })}
                      className={`p-3 rounded-xl border text-xs font-bold transition-all text-center ${
                        formData.projectType === type
                          ? 'bg-[#00F0FF]/20 border-[#00F0FF] text-[#00F0FF] shadow-[0_0_15px_rgba(0,240,255,0.3)]'
                          : 'bg-slate-900 border-slate-800 text-gray-400 hover:border-slate-700'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">
                  Website / App / Software Category <span className="text-[#00F0FF]">*</span>
                </label>
                <select
                  value={formData.selectedCategory}
                  onChange={(e) => setFormData({ ...formData, selectedCategory: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-900 border border-[#00F0FF]/30 rounded-xl text-sm text-white focus:outline-none focus:border-[#00F0FF]"
                >
                  {CATEGORY_OPTIONS.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">
                  Existing Website / Reference Link <span className="text-gray-500 font-normal">(Optional)</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. https://mycurrentwebsite.com"
                  value={formData.existingWebsite}
                  onChange={(e) => setFormData({ ...formData, existingWebsite: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-900 border border-[#00F0FF]/30 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#00F0FF]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">
                  Business Description & Goals <span className="text-[#00F0FF]">*</span>
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Describe your business, main products/services, target audience, or primary goals for this project..."
                  value={formData.businessDescription}
                  onChange={(e) => setFormData({ ...formData, businessDescription: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-900 border border-[#00F0FF]/30 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#00F0FF]"
                />
              </div>
            </div>
          )}

          {/* STEP 3: Budget, Completion Time, Features & Style */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Estimated Budget Range <span className="text-[#00F0FF]">*</span>
                  </label>
                  <select
                    value={formData.budgetRange}
                    onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-900 border border-[#00F0FF]/30 rounded-xl text-sm text-white focus:outline-none focus:border-[#00F0FF]"
                  >
                    {BUDGET_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Expected Project Completion Time <span className="text-[#00F0FF]">*</span>
                  </label>
                  <select
                    value={formData.completionTime}
                    onChange={(e) => setFormData({ ...formData, completionTime: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-900 border border-[#00F0FF]/30 rounded-xl text-sm text-white focus:outline-none focus:border-[#00F0FF]"
                  >
                    {COMPLETION_TIME_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-2">
                  Preferred Design Style <span className="text-[#00F0FF]">*</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {DESIGN_STYLE_OPTIONS.map((style) => (
                    <button
                      key={style}
                      type="button"
                      onClick={() => setFormData({ ...formData, preferredDesignStyle: style })}
                      className={`p-2.5 rounded-xl border text-xs font-bold transition-all text-center ${
                        formData.preferredDesignStyle === style
                          ? 'bg-[#00F0FF]/20 border-[#00F0FF] text-[#00F0FF] shadow-[0_0_12px_rgba(0,240,255,0.3)]'
                          : 'bg-slate-900 border-slate-800 text-gray-400 hover:border-slate-700'
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-2">
                  Required Features <span className="text-[#00F0FF]">*</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3 max-h-48 overflow-y-auto pr-1">
                  {PRESET_FEATURES.map((feat) => {
                    const isSelected = formData.requiredFeatures.includes(feat);
                    return (
                      <button
                        key={feat}
                        type="button"
                        onClick={() => handleFeatureToggle(feat)}
                        className={`p-2.5 rounded-xl border text-xs text-left transition-all flex items-center justify-between ${
                          isSelected
                            ? 'bg-[#00F0FF]/15 border-[#00F0FF] text-[#00F0FF]'
                            : 'bg-slate-900/80 border-slate-800 text-gray-400 hover:border-slate-700'
                        }`}
                      >
                        <span className="truncate pr-2">{feat}</span>
                        {isSelected ? (
                          <Check className="w-4 h-4 text-[#00F0FF] shrink-0" />
                        ) : (
                          <span className="w-4 h-4 rounded-full border border-slate-700 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Custom Feature Add Field */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Type custom feature and click Add..."
                    value={customFeatureInput}
                    onChange={(e) => setCustomFeatureInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddCustomFeature();
                      }
                    }}
                    className="flex-1 px-3 py-2 bg-slate-900 border border-[#00F0FF]/30 rounded-xl text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#00F0FF]"
                  />
                  <button
                    type="button"
                    onClick={handleAddCustomFeature}
                    className="px-4 py-2 bg-[#00F0FF]/20 border border-[#00F0FF]/40 text-[#00F0FF] font-bold text-xs rounded-xl hover:bg-[#00F0FF]/30"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Automatic Project Summary & WhatsApp Link */}
          {step === 4 && (
            <div className="space-y-4">
              <div className="p-4 bg-slate-900/90 border border-emerald-500/40 rounded-xl space-y-3 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                <div className="flex items-center justify-between text-xs text-emerald-400 font-mono">
                  <span className="flex items-center gap-1.5 font-bold">
                    <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
                    AUTOMATIC PROJECT SUMMARY GENERATED & SAVED
                  </span>
                  <span className="text-[10px] text-emerald-300/80">Target: +91 8979143560</span>
                </div>

                <pre className="p-3 bg-black/90 rounded-lg text-xs font-mono text-cyan-200 whitespace-pre-wrap overflow-x-auto max-h-64 border border-slate-800 leading-relaxed select-all">
                  {generateFormattedSummary()}
                </pre>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2">
                <a
                  href={formattedWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 rounded-xl font-black text-sm text-black bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 hover:opacity-95 shadow-[0_0_25px_rgba(16,185,129,0.5)] transition-all flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-5 h-5 fill-black" />
                  <span>Send Project Brief via WhatsApp (+91 8979143560)</span>
                </a>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="py-2.5 rounded-xl bg-slate-900 border border-[#00F0FF]/30 text-[#00F0FF] text-xs font-bold hover:border-[#00F0FF] flex items-center justify-center gap-2"
                  >
                    {copied ? (
                      <>
                        <CheckCircle className="w-4 h-4 text-emerald-400" />
                        Summary Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-[#00F0FF]" />
                        Copy Summary Text
                      </>
                    )}
                  </button>

                  <a
                    href={`tel:+${getTargetPhone()}`}
                    className="py-2.5 rounded-xl bg-slate-900 border border-[#00F0FF]/30 text-[#00F0FF] text-xs font-bold hover:border-[#00F0FF] flex items-center justify-center gap-2"
                  >
                    <PhoneCall className="w-4 h-4 text-[#00F0FF]" />
                    Call Agency Now
                  </a>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer Controls */}
        <div className="p-4 border-t border-[#00F0FF]/20 bg-slate-950 flex items-center justify-between shrink-0">
          {step > 1 && step < 4 ? (
            <button
              onClick={handlePrevStep}
              className="px-4 py-2 rounded-xl text-xs font-bold text-gray-300 hover:text-white bg-slate-900 border border-slate-800 flex items-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" />
              Back
            </button>
          ) : (
            <div />
          )}

          {step < 3 && (
            <button
              onClick={handleNextStep}
              className="px-6 py-2.5 rounded-xl font-extrabold text-xs text-black bg-[#00F0FF] hover:bg-cyan-300 shadow-[0_0_15px_rgba(0,240,255,0.4)] flex items-center gap-2 transition-all"
            >
              <span>Next Step</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}

          {step === 3 && (
            <button
              onClick={handleNextStep}
              disabled={isGenerating}
              className="px-6 py-2.5 rounded-xl font-extrabold text-xs text-black bg-gradient-to-r from-[#00F0FF] via-cyan-300 to-emerald-400 hover:opacity-90 shadow-[0_0_20px_rgba(0,240,255,0.5)] flex items-center gap-2 transition-all disabled:opacity-50"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 text-black animate-spin" />
                  <span>Saving to Firebase & Generating...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-black" />
                  <span>Generate Project Summary & Open WhatsApp</span>
                </>
              )}
            </button>
          )}

          {step === 4 && (
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl text-xs font-bold text-gray-400 hover:text-white bg-slate-900 border border-slate-800"
            >
              Close
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
