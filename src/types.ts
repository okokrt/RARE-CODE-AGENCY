export type ServiceCategoryGroup = 
  | 'All'
  | 'Food & Hospitality'
  | 'Medical & Healthcare'
  | 'Retail & E-Commerce'
  | 'Property & Architecture'
  | 'Travel & Leisure'
  | 'Education & Learning'
  | 'Corporate & Professional'
  | 'Software & ERP'
  | 'Mobile Apps'
  | 'AI & Custom';

export interface ServiceItem {
  id: string;
  title: string;
  categoryGroup: ServiceCategoryGroup;
  type: 'Website' | 'Software' | 'App' | 'Custom';
  description: string;
  popularFeatures: string[];
  startingPrice: string;
  estimatedDelivery: string;
  badge?: string;
  iconName: string;
}

export interface ProjectFormData {
  customerName: string;
  businessName: string;
  phoneNumber: string;
  email?: string;
  city: string;
  state: string;
  country: string;
  businessType: string;
  projectType: 'Website' | 'App' | 'Software' | 'AI Solution' | 'Custom';
  selectedCategory: string;
  selectedServiceTitle?: string;
  budgetRange: string;
  completionTime: string;
  businessDescription: string;
  requiredFeatures: string[];
  preferredDesignStyle: 'Modern' | 'Luxury' | 'Minimal' | 'Futuristic' | 'Custom';
  existingWebsite?: string;
  preferredContactMethod: 'WhatsApp' | 'Phone Call' | 'Email';
  // Backward compatibility fields
  fullName?: string;
  cityLocation?: string;
  businessCategory?: string;
  budget?: string;
  timeline?: string;
  additionalNotes?: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  clientCategory: string;
  tagline: string;
  metrics: string;
  techStack: string[];
  image: string;
  description: string;
  liveDemoUrl?: string;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  roleAndCompany: string;
  location: string;
  avatarUrl: string;
  rating: number;
  content: string;
  projectDelivered: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: 'General' | 'Process' | 'Pricing' | 'Support' | 'Technical';
}

export interface TechStackCategory {
  category: string;
  items: {
    name: string;
    icon: string;
    level: string;
    description: string;
  }[];
}
