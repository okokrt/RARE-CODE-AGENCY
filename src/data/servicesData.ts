import { ServiceItem } from '../types';

export const ALL_SERVICES: ServiceItem[] = [
  // --- FOOD & HOSPITALITY ---
  {
    id: 'food-biz',
    title: 'Food Business Website',
    categoryGroup: 'Food & Hospitality',
    type: 'Website',
    description: 'Interactive digital storefront with live digital menu, order inquiry, customer reviews, and location maps.',
    popularFeatures: ['Digital Menu', 'WhatsApp Ordering', 'Table Reservation', 'Location Map', 'Google Review Integration'],
    startingPrice: '₹14,999 / $199',
    estimatedDelivery: '3-5 Days',
    badge: 'Popular',
    iconName: 'Utensils'
  },
  {
    id: 'restaurant',
    title: 'Restaurant Website',
    categoryGroup: 'Food & Hospitality',
    type: 'Website',
    description: 'High-converting restaurant website featuring table booking system, visual menu showcase, and online food ordering.',
    popularFeatures: ['Online Table Booking', 'Interactive Menu', 'WhatsApp Checkout', 'Customer Loyalty', 'SEO Optimized'],
    startingPrice: '₹19,999 / $249',
    estimatedDelivery: '4-6 Days',
    iconName: 'UtensilsCrossed'
  },
  {
    id: 'cloud-kitchen',
    title: 'Cloud Kitchen Website',
    categoryGroup: 'Food & Hospitality',
    type: 'Website',
    description: 'Direct-to-consumer delivery web platform for cloud kitchens to eliminate 30% aggregator commissions.',
    popularFeatures: ['Instant Delivery Calculator', 'Payment Gateway', 'Live Kitchen Tracker', 'Automated Receipts'],
    startingPrice: '₹24,999 / $299',
    estimatedDelivery: '5-7 Days',
    badge: 'High ROI',
    iconName: 'Flame'
  },
  {
    id: 'cafe',
    title: 'Cafe Website',
    categoryGroup: 'Food & Hospitality',
    type: 'Website',
    description: 'Aesthetic, fast-loading cafe portal showcasing coffee menus, ambience gallery, events, and takeaway orders.',
    popularFeatures: ['QR Menu Sync', 'Instagram Feed Sync', 'Event Calendar', 'Takeaway Pre-order'],
    startingPrice: '₹14,999 / $199',
    estimatedDelivery: '3-5 Days',
    iconName: 'Coffee'
  },
  {
    id: 'hotel',
    title: 'Hotel Website',
    categoryGroup: 'Food & Hospitality',
    type: 'Website',
    description: 'Luxury hotel booking portal with room availability calendar, virtual 360 tour, multi-currency booking engine.',
    popularFeatures: ['Direct Booking Engine', 'Room Availability Matrix', 'Payment Gateway Integration', 'Multi-Language Support'],
    startingPrice: '₹39,999 / $499',
    estimatedDelivery: '7-10 Days',
    badge: 'Enterprise',
    iconName: 'Hotel'
  },

  // --- TRAVEL & LEISURE ---
  {
    id: 'travel-agency',
    title: 'Travel Agency Website',
    categoryGroup: 'Travel & Leisure',
    type: 'Website',
    description: 'Dynamic tour package catalog with filterable itineraries, booking form, enquiry lead capture, and payment options.',
    popularFeatures: ['Custom Itinerary Generator', 'Lead Capture Form', 'WhatsApp Quick Enquiry', 'Currency Switcher'],
    startingPrice: '₹24,999 / $299',
    estimatedDelivery: '5-7 Days',
    iconName: 'Globe'
  },
  {
    id: 'tour-booking',
    title: 'Tour Booking Website',
    categoryGroup: 'Travel & Leisure',
    type: 'Website',
    description: 'Real-time tour ticket booking platform with date-slot availability, automated PDF tickets, and customer dashboard.',
    popularFeatures: ['Slot Availability Engine', 'Automated PDF Ticket Email', 'Razorpay/Stripe Gateways', 'Admin Dashboard'],
    startingPrice: '₹29,999 / $399',
    estimatedDelivery: '6-8 Days',
    iconName: 'Compass'
  },
  {
    id: 'gaming-parlour',
    title: 'Gaming Parlour Website',
    categoryGroup: 'Travel & Leisure',
    type: 'Website',
    description: 'Cyberpunk futuristic portal for VR & gaming parlours with console slot booking, membership plans, and leaderboards.',
    popularFeatures: ['Console Slot Reservations', 'Leaderboard Integration', 'Tournament Signup', 'Glow Cyber Theme'],
    startingPrice: '₹18,999 / $229',
    estimatedDelivery: '4-5 Days',
    badge: 'Futuristic',
    iconName: 'Gamepad2'
  },
  {
    id: 'gaming-cafe',
    title: 'Gaming Cafe Website',
    categoryGroup: 'Travel & Leisure',
    type: 'Website',
    description: 'Interactive portal for PC cafes showcasing specs, hourly rates, food ordering while playing, and tournament passes.',
    popularFeatures: ['Seat Allocation Map', 'Food & Drink In-Seat Order', 'VIP Membership Portal', 'Discord Sync'],
    startingPrice: '₹19,999 / $249',
    estimatedDelivery: '4-6 Days',
    iconName: 'MonitorPlay'
  },

  // --- MEDICAL & HEALTHCARE ---
  {
    id: 'clinic',
    title: 'Clinic Website',
    categoryGroup: 'Medical & Healthcare',
    type: 'Website',
    description: 'HIPAA-conscious healthcare clinic portal with doctor schedules, online appointment booking, and patient reviews.',
    popularFeatures: ['Appointment Scheduler', 'Doctor Profiles', 'Services Catalog', 'Google Maps Location'],
    startingPrice: '₹19,999 / $249',
    estimatedDelivery: '4-6 Days',
    badge: 'Essential',
    iconName: 'Stethoscope'
  },
  {
    id: 'doctor',
    title: 'Doctor Website',
    categoryGroup: 'Medical & Healthcare',
    type: 'Website',
    description: 'Personal branding website for specialist doctors featuring consultation booking, bio, publications, and patient FAQs.',
    popularFeatures: ['Tele-consultation Link', 'Direct Slot Booking', 'Patient Feedback System', 'Treatment Info Hub'],
    startingPrice: '₹14,999 / $199',
    estimatedDelivery: '3-4 Days',
    iconName: 'UserCheck'
  },
  {
    id: 'dental-clinic',
    title: 'Dental Clinic Website',
    categoryGroup: 'Medical & Healthcare',
    type: 'Website',
    description: 'Modern dental practice website with before-after smile galleries, treatment costs, and online slot bookings.',
    popularFeatures: ['Smile Makeover Gallery', 'Procedure Cost Estimator', 'Appointment Confirmation SMS', 'Reviews Widget'],
    startingPrice: '₹18,999 / $229',
    estimatedDelivery: '4-5 Days',
    iconName: 'Activity'
  },
  {
    id: 'hospital',
    title: 'Hospital Website',
    categoryGroup: 'Medical & Healthcare',
    type: 'Website',
    description: 'Comprehensive hospital portal with multi-department doctor search, emergency contacts, bed inquiry, and patient portal.',
    popularFeatures: ['Multi-Doctor Scheduler', 'Department Directory', 'Lab Report Portal', 'Emergency Hotline Call CTA'],
    startingPrice: '₹44,999 / $599',
    estimatedDelivery: '8-12 Days',
    badge: 'Enterprise',
    iconName: 'Building2'
  },
  {
    id: 'gym',
    title: 'Gym Website',
    categoryGroup: 'Medical & Healthcare',
    type: 'Website',
    description: 'High-energy fitness gym portal with trainer profiles, workout schedule, membership plans, and free trial signup.',
    popularFeatures: ['Membership Pricing Calculator', 'Trainer Showcase', 'Class Timetable Grid', 'Free Day Pass Form'],
    startingPrice: '₹16,999 / $219',
    estimatedDelivery: '3-5 Days',
    iconName: 'Dumbbell'
  },
  {
    id: 'fitness-membership',
    title: 'Fitness Membership Website',
    categoryGroup: 'Medical & Healthcare',
    type: 'Website',
    description: 'Recurring subscription platform for fitness studios, personal trainers, and virtual fitness classes.',
    popularFeatures: ['Recurring Billing', 'Member Portal', 'On-Demand Video Hub', 'Attendance Tracker'],
    startingPrice: '₹29,999 / $399',
    estimatedDelivery: '6-8 Days',
    iconName: 'HeartPulse'
  },
  {
    id: 'salon',
    title: 'Salon Website',
    categoryGroup: 'Medical & Healthcare',
    type: 'Website',
    description: 'Elegant salon booking portal with service menu, hair & beauty price list, stylist selector, and appointment slots.',
    popularFeatures: ['Stylist Selection Engine', 'Service Package Builder', 'Instant WhatsApp Reminder', 'Instagram Lookbook'],
    startingPrice: '₹16,999 / $219',
    estimatedDelivery: '4-5 Days',
    iconName: 'Scissors'
  },
  {
    id: 'spa',
    title: 'Spa Website',
    categoryGroup: 'Medical & Healthcare',
    type: 'Website',
    description: 'Tranquil luxury spa portal with wellness package bookings, gift vouchers, ambience video, and online enquiry.',
    popularFeatures: ['Wellness Package Booking', 'Digital Gift Vouchers', 'Relaxation Ambient Mode', 'Direct WhatsApp Slot'],
    startingPrice: '₹18,999 / $239',
    estimatedDelivery: '4-5 Days',
    iconName: 'Sparkles'
  },
  {
    id: 'beauty-parlour',
    title: 'Beauty Parlour Website',
    categoryGroup: 'Medical & Healthcare',
    type: 'Website',
    description: 'Chic beauty parlour website with bridal makeup packages, service rate cards, and online slot reservations.',
    popularFeatures: ['Bridal Package Showcase', 'Rate Card PDF Download', 'Slot Confirmation', 'Customer Testimonials'],
    startingPrice: '₹14,999 / $199',
    estimatedDelivery: '3-4 Days',
    iconName: 'Smile'
  },
  {
    id: 'medical-store',
    title: 'Medical Store Website',
    categoryGroup: 'Medical & Healthcare',
    type: 'Website',
    description: 'Digital pharmacy portal allowing local customers to upload prescriptions, order medicines, and request home delivery.',
    popularFeatures: ['Prescription Upload Tool', 'Medicine Search Bar', 'WhatsApp Order Flow', 'Local Delivery Radius Check'],
    startingPrice: '₹19,999 / $249',
    estimatedDelivery: '4-6 Days',
    iconName: 'Pill'
  },

  // --- RETAIL & E-COMMERCE ---
  {
    id: 'clothing-store',
    title: 'Clothing Store Website',
    categoryGroup: 'Retail & E-Commerce',
    type: 'Website',
    description: 'High-fashion apparel web store with size charts, collection filters, wishlist, and fast checkout integration.',
    popularFeatures: ['Dynamic Product Filters', 'Interactive Size Guide', 'Razorpay/Stripe Checkout', 'Order Tracking'],
    startingPrice: '₹24,999 / $299',
    estimatedDelivery: '5-7 Days',
    badge: 'Popular',
    iconName: 'ShoppingBag'
  },
  {
    id: 'fashion',
    title: 'Fashion Website',
    categoryGroup: 'Retail & E-Commerce',
    type: 'Website',
    description: 'Editorial luxury fashion website with lookbooks, designer collections, high-res galleries, and global currency.',
    popularFeatures: ['Lookbook Shopping', 'High-Speed Image Loading', 'Instagram Feed Sync', 'Multi-Currency'],
    startingPrice: '₹29,999 / $399',
    estimatedDelivery: '6-8 Days',
    iconName: 'Shirt'
  },
  {
    id: 'ecommerce',
    title: 'Ecommerce Website',
    categoryGroup: 'Retail & E-Commerce',
    type: 'Website',
    description: 'Full-featured custom e-commerce portal with cart, checkout, payment gateway, coupon codes, and inventory admin.',
    popularFeatures: ['Product Inventory Admin', 'Coupon Engine', 'Automated Email Invoices', 'Analytics Dashboard'],
    startingPrice: '₹34,999 / $449',
    estimatedDelivery: '7-10 Days',
    badge: 'High Conversion',
    iconName: 'ShoppingCart'
  },
  {
    id: 'jewellery',
    title: 'Jewellery Website',
    categoryGroup: 'Retail & E-Commerce',
    type: 'Website',
    description: 'Premium luxury jewellery store with high-magnification zoom, live gold rate integration, and custom gift boxes.',
    popularFeatures: ['Live Metal Rate Display', 'HD Zoom Gallery', 'Custom Engraving Notes', 'Insured Delivery Notes'],
    startingPrice: '₹34,999 / $449',
    estimatedDelivery: '7-9 Days',
    iconName: 'Gem'
  },
  {
    id: 'pet-shop',
    title: 'Pet Shop Website',
    categoryGroup: 'Retail & E-Commerce',
    type: 'Website',
    description: 'Friendly pet supplies & grooming portal with product sales, grooming appointment booking, and pet care blogs.',
    popularFeatures: ['Grooming Slot Booking', 'Pet Food Subscription', 'Pet Age Calculator', 'Fast Local Delivery'],
    startingPrice: '₹18,999 / $229',
    estimatedDelivery: '4-5 Days',
    iconName: 'Dog'
  },
  {
    id: 'electronic-shop',
    title: 'Electronic Shop Website',
    categoryGroup: 'Retail & E-Commerce',
    type: 'Website',
    description: 'Gadget & electronics e-store with specification comparison, EMI calculator, and warranty card registration.',
    popularFeatures: ['Spec Comparison Matrix', 'EMI Calculator Widget', 'Brand Filters', 'Stock Availability Indicator'],
    startingPrice: '₹24,999 / $299',
    estimatedDelivery: '5-7 Days',
    iconName: 'Smartphone'
  },
  {
    id: 'furniture-shop',
    title: 'Furniture Shop Website',
    categoryGroup: 'Retail & E-Commerce',
    type: 'Website',
    description: 'Showcase interior furniture catalog with room dimension filters, custom wood finishes, and delivery scheduler.',
    popularFeatures: ['3D Room Visualizer', 'Custom Wood Selector', 'Freight Shipping Estimator', 'Showroom Visit Booking'],
    startingPrice: '₹29,999 / $399',
    estimatedDelivery: '6-8 Days',
    iconName: 'Armchair'
  },
  {
    id: 'supermarket',
    title: 'Supermarket Website',
    categoryGroup: 'Retail & E-Commerce',
    type: 'Website',
    description: 'Local grocery & supermarket website with quick category catalog, scheduled delivery slots, and re-order lists.',
    popularFeatures: ['Quick Search Auto-suggest', 'Express 2-Hour Slot Selector', 'Minimum Order Threshold', 'WhatsApp Order Confirmation'],
    startingPrice: '₹29,999 / $399',
    estimatedDelivery: '6-8 Days',
    iconName: 'Store'
  },

  // --- PROPERTY & ARCHITECTURE ---
  {
    id: 'real-estate',
    title: 'Real Estate Website',
    categoryGroup: 'Property & Architecture',
    type: 'Website',
    description: 'High-ticket property portal with MLS/property search, price filters, virtual tours, and agent inquiry forms.',
    popularFeatures: ['Property Filter Engine', 'Floor Plan PDF Download', 'WhatsApp Agent Chat', 'Mortgage EMI Calculator'],
    startingPrice: '₹34,999 / $449',
    estimatedDelivery: '7-10 Days',
    badge: 'High Ticket',
    iconName: 'Home'
  },
  {
    id: 'construction',
    title: 'Construction Company Website',
    categoryGroup: 'Property & Architecture',
    type: 'Website',
    description: 'Robust civil & commercial construction corporate portal with project portfolio, equipment list, and tender inquiries.',
    popularFeatures: ['Completed Project Gallery', 'Ongoing Site Updates', 'Tender Inquiry Form', 'Safety Certifications'],
    startingPrice: '₹24,999 / $299',
    estimatedDelivery: '5-7 Days',
    iconName: 'HardHat'
  },
  {
    id: 'interior-designer',
    title: 'Interior Designer Website',
    categoryGroup: 'Property & Architecture',
    type: 'Website',
    description: 'Visually stunning portfolio for interior designers featuring mood boards, project transformations, and consultation booking.',
    popularFeatures: ['Before-After Slider', 'Design Style Quiz', 'Budget Estimator Tool', 'HD Portfolio Showcase'],
    startingPrice: '₹22,999 / $279',
    estimatedDelivery: '5-6 Days',
    iconName: 'Palette'
  },
  {
    id: 'architecture',
    title: 'Architecture Website',
    categoryGroup: 'Property & Architecture',
    type: 'Website',
    description: 'Minimalist luxury architectural studio website highlighting structural blueprints, awards, and project consultations.',
    popularFeatures: ['Blueprint High-Res Viewer', 'Award Timeline', 'Client Case Studies', 'RFP Submission Form'],
    startingPrice: '₹24,999 / $299',
    estimatedDelivery: '5-7 Days',
    iconName: 'Compass'
  },

  // --- CORPORATE & PROFESSIONAL ---
  {
    id: 'lawyer',
    title: 'Lawyer Website',
    categoryGroup: 'Corporate & Professional',
    type: 'Website',
    description: 'Authoritative law firm portal with practice areas, case results, attorney profiles, and confidential consultation booking.',
    popularFeatures: ['Practice Area Breakdown', 'Confidential Inquiry Form', 'Client Case Victory Highlights', 'SEO Local Map'],
    startingPrice: '₹22,999 / $279',
    estimatedDelivery: '5-6 Days',
    iconName: 'Scale'
  },
  {
    id: 'chartered-accountant',
    title: 'Chartered Accountant Website',
    categoryGroup: 'Corporate & Professional',
    type: 'Website',
    description: 'Finance & CA firm portal with tax deadline calendars, GST calculator, service packages, and secure client document upload.',
    popularFeatures: ['Tax Due Date Alert Bar', 'GST/Income Tax Calculator', 'Document Upload Portal', 'Consultation Scheduler'],
    startingPrice: '₹19,999 / $249',
    estimatedDelivery: '4-6 Days',
    iconName: 'Calculator'
  },
  {
    id: 'finance',
    title: 'Finance Website',
    categoryGroup: 'Corporate & Professional',
    type: 'Website',
    description: 'Investment advisory & wealth management portal with financial planning tools, advisory packages, and lead generation.',
    popularFeatures: ['SIP/Investment Calculator', 'Financial Goal Tracker', 'Lead Capture Funnel', 'Regulatory Compliance Bar'],
    startingPrice: '₹24,999 / $299',
    estimatedDelivery: '5-7 Days',
    iconName: 'TrendingUp'
  },
  {
    id: 'event-management',
    title: 'Event Management Website',
    categoryGroup: 'Corporate & Professional',
    type: 'Website',
    description: 'Vibrant wedding & corporate event agency website showcasing theme decor, vendor partners, and quote request wizard.',
    popularFeatures: ['Event Cost Calculator', 'Theme Showcase Gallery', 'Client Video Reviews', 'Quote Request Wizard'],
    startingPrice: '₹22,999 / $279',
    estimatedDelivery: '5-6 Days',
    iconName: 'Calendar'
  },
  {
    id: 'photography',
    title: 'Photography Website',
    categoryGroup: 'Corporate & Professional',
    type: 'Website',
    description: 'Ultra-fast portfolio for wedding, commercial, or portrait photographers with full-screen galleries and date booking.',
    popularFeatures: ['Full-Screen Lightbox Gallery', 'Client Private Gallery Access', 'Package Rate Card', 'Date Booking Inquiry'],
    startingPrice: '₹16,999 / $219',
    estimatedDelivery: '4-5 Days',
    iconName: 'Camera'
  },
  {
    id: 'business',
    title: 'Business Website',
    categoryGroup: 'Corporate & Professional',
    type: 'Website',
    description: 'Modern corporate website for small to mid-sized businesses looking to establish a dominant online presence.',
    popularFeatures: ['Lead Contact Form', 'Service Cards', 'Google Maps Sync', 'Fast Mobile Speed'],
    startingPrice: '₹14,999 / $199',
    estimatedDelivery: '3-5 Days',
    badge: 'Best Seller',
    iconName: 'Briefcase'
  },
  {
    id: 'corporate',
    title: 'Corporate Website',
    categoryGroup: 'Corporate & Professional',
    type: 'Website',
    description: 'Multi-subsidiary enterprise portal with investor relations, career portal, corporate newsroom, and executive profiles.',
    popularFeatures: ['Multi-Branch Location Finder', 'Careers & Job Board', 'PDF Annual Report Download', 'Enterprise Security'],
    startingPrice: '₹39,999 / $499',
    estimatedDelivery: '7-10 Days',
    iconName: 'Building'
  },
  {
    id: 'ngo',
    title: 'NGO Website',
    categoryGroup: 'Corporate & Professional',
    type: 'Website',
    description: 'Impactful non-profit organization portal with cause campaigns, online donation gateway (80G tax receipt ready), and volunteer signups.',
    popularFeatures: ['Online Donation Gateway', '80G Tax Receipt Email', 'Volunteer Signup Form', 'Impact Story Gallery'],
    startingPrice: '₹14,999 / $199',
    estimatedDelivery: '3-5 Days',
    iconName: 'Heart'
  },
  {
    id: 'car-dealer',
    title: 'Car Dealer Website',
    categoryGroup: 'Corporate & Professional',
    type: 'Website',
    description: 'Auto dealership showroom portal with inventory vehicle filter, test drive booking, trade-in valuation form, and finance calculator.',
    popularFeatures: ['Vehicle Inventory Search', 'Test Drive Booking', 'Trade-In Valuation Form', 'EMI Loan Calculator'],
    startingPrice: '₹29,999 / $399',
    estimatedDelivery: '6-8 Days',
    iconName: 'Car'
  },
  {
    id: 'bike-dealer',
    title: 'Bike Dealer Website',
    categoryGroup: 'Corporate & Professional',
    type: 'Website',
    description: 'Two-wheeler dealership website featuring bike models, specifications, colors, test ride scheduling, and accessory shop.',
    popularFeatures: ['360 Bike Color Visualizer', 'Test Ride Scheduler', 'Accessory Store', 'On-Road Price Estimator'],
    startingPrice: '₹22,999 / $279',
    estimatedDelivery: '5-6 Days',
    iconName: 'Bike'
  },
  {
    id: 'auto-workshop',
    title: 'Auto Workshop Website',
    categoryGroup: 'Corporate & Professional',
    type: 'Website',
    description: 'Car & bike repair garage portal with transparent service package pricing, online booking, and pickup-drop request.',
    popularFeatures: ['Service Package Estimator', 'Doorstep Pickup Form', 'Status Tracker', 'Customer Review Feed'],
    startingPrice: '₹16,999 / $219',
    estimatedDelivery: '4-5 Days',
    iconName: 'Wrench'
  },

  // --- EDUCATION ---
  {
    id: 'school',
    title: 'School Website',
    categoryGroup: 'Education & Learning',
    type: 'Website',
    description: 'CBSE/ICSE compliant school website with online admissions form, notice board, fee structure, and event gallery.',
    popularFeatures: ['Online Admission Form', 'Dynamic Notice Board', 'Fee Structure Matrix', 'Principal Message & Faculty Directory'],
    startingPrice: '₹24,999 / $299',
    estimatedDelivery: '5-7 Days',
    badge: 'CBSE Ready',
    iconName: 'GraduationCap'
  },
  {
    id: 'college',
    title: 'College Website',
    categoryGroup: 'Education & Learning',
    type: 'Website',
    description: 'Higher education institutional portal featuring department courses, entrance exam syllabus, placement records, and campus tour.',
    popularFeatures: ['Course Catalog & Syllabus', 'Placement Statistics Graph', 'E-Prospectus PDF Download', 'Alumni Network Link'],
    startingPrice: '₹34,999 / $449',
    estimatedDelivery: '7-9 Days',
    iconName: 'School'
  },
  {
    id: 'coaching',
    title: 'Coaching Website',
    categoryGroup: 'Education & Learning',
    type: 'Website',
    description: 'Entrance exam coaching institute portal with topper results, batch timings, demo class registration, and online test series link.',
    popularFeatures: ['Topper Hall of Fame', 'Batch Schedule Table', 'Free Demo Registration', 'Online Fee Payment'],
    startingPrice: '₹19,999 / $249',
    estimatedDelivery: '4-6 Days',
    iconName: 'BookOpen'
  },

  // --- PERSONAL / CREATIVE ---
  {
    id: 'portfolio',
    title: 'Portfolio Website',
    categoryGroup: 'AI & Custom',
    type: 'Website',
    description: 'High-impact personal portfolio for developers, designers, executives, and creators looking to win high-ticket clients.',
    popularFeatures: ['3D Interactive Showcase', 'Resume Download', 'Direct Calendar Link', 'Futuristic Dark Aesthetic'],
    startingPrice: '₹11,999 / $149',
    estimatedDelivery: '2-4 Days',
    badge: 'Popular',
    iconName: 'User'
  },

  // --- SOFTWARE DEVELOPMENT ---
  {
    id: 'custom-software',
    title: 'Custom Software',
    categoryGroup: 'Software & ERP',
    type: 'Software',
    description: 'Tailor-made cloud or desktop software engineered precisely around your proprietary business workflows.',
    popularFeatures: ['Role-Based Access', 'Automated Reports', 'API Integration', 'Cloud Database Sync'],
    startingPrice: '₹49,999 / $699',
    estimatedDelivery: '10-15 Days',
    badge: 'Tailored',
    iconName: 'Code2'
  },
  {
    id: 'inventory-software',
    title: 'Inventory Software',
    categoryGroup: 'Software & ERP',
    type: 'Software',
    description: 'Real-time stock management system with barcode scanner integration, low-stock notifications, and vendor purchase orders.',
    popularFeatures: ['Barcode/QR Scanner Support', 'Low Stock Alert System', 'Purchase Order Generator', 'Multi-Warehouse Sync'],
    startingPrice: '₹34,999 / $449',
    estimatedDelivery: '7-10 Days',
    iconName: 'Boxes'
  },
  {
    id: 'restaurant-software',
    title: 'Restaurant Management Software',
    categoryGroup: 'Software & ERP',
    type: 'Software',
    description: 'Complete billing, KOT (Kitchen Order Ticket), table management, and inventory system for restaurants.',
    popularFeatures: ['KOT Thermal Printing', 'Table Layout Manager', 'Ingredient Inventory Deduction', 'Daily Sales Report PDF'],
    startingPrice: '₹39,999 / $499',
    estimatedDelivery: '8-12 Days',
    iconName: 'CookingPot'
  },
  {
    id: 'school-software',
    title: 'School Management Software',
    categoryGroup: 'Software & ERP',
    type: 'Software',
    description: 'All-in-one ERP for schools covering fee collection, attendance, report cards, exam timetable, and SMS/WhatsApp notifications.',
    popularFeatures: ['Fee Receipt Printing', 'Biometric Attendance Integration', 'Report Card Generator', 'Parent WhatsApp Gateway'],
    startingPrice: '₹49,999 / $699',
    estimatedDelivery: '10-14 Days',
    badge: 'Full ERP',
    iconName: 'BookCheck'
  },
  {
    id: 'hospital-software',
    title: 'Hospital Management Software',
    categoryGroup: 'Software & ERP',
    type: 'Software',
    description: 'Electronic Health Record (EHR) & hospital operations system managing IPD/OPD billing, lab reports, and bed allocation.',
    popularFeatures: ['IPD/OPD Billing Engine', 'Lab Prescription Portal', 'Pharmacy Stock Sync', 'Doctor Commission Tracker'],
    startingPrice: '₹69,999 / $899',
    estimatedDelivery: '14-20 Days',
    iconName: 'Building2'
  },
  {
    id: 'billing-software',
    title: 'Billing Software',
    categoryGroup: 'Software & ERP',
    type: 'Software',
    description: 'Superfast GST billing & invoice generation software for retail shops, wholesalers, and service providers.',
    popularFeatures: ['1-Click GST Invoice', 'Thermal & A4 Print Support', 'Customer Ledger', 'WhatsApp Invoice Share'],
    startingPrice: '₹19,999 / $249',
    estimatedDelivery: '4-6 Days',
    badge: 'Fast Billing',
    iconName: 'Receipt'
  },
  {
    id: 'pos-software',
    title: 'POS Software (Point of Sale)',
    categoryGroup: 'Software & ERP',
    type: 'Software',
    description: 'Cloud and offline-capable Point of Sale terminal software with touch interface, barcode support, and cash drawer sync.',
    popularFeatures: ['Touchscreen Friendly UI', 'Barcode Cashier Mode', 'Multiple Payment Methods', 'E-way Bill Generator'],
    startingPrice: '₹29,999 / $399',
    estimatedDelivery: '6-8 Days',
    iconName: 'CreditCard'
  },
  {
    id: 'crm-software',
    title: 'CRM Software',
    categoryGroup: 'Software & ERP',
    type: 'Software',
    description: 'Custom Customer Relationship Management platform to track leads, automate follow-ups, and measure sales team targets.',
    popularFeatures: ['Visual Sales Pipeline', 'Automated Lead Assignment', 'Call & Email Logging', 'WhatsApp Campaign Engine'],
    startingPrice: '₹39,999 / $499',
    estimatedDelivery: '8-12 Days',
    iconName: 'Users'
  },
  {
    id: 'erp-software',
    title: 'ERP Software',
    categoryGroup: 'Software & ERP',
    type: 'Software',
    description: 'Enterprise Resource Planning software integrating finance, HR/payroll, supply chain, procurement, and operations.',
    popularFeatures: ['Modular Architecture', 'Custom Executive Dashboard', 'Audit Log Trail', 'Enterprise API Access'],
    startingPrice: '₹89,999 / $1199',
    estimatedDelivery: '15-25 Days',
    badge: 'Enterprise',
    iconName: 'Layers'
  },

  // --- MOBILE APPS ---
  {
    id: 'android-app',
    title: 'Android App',
    categoryGroup: 'Mobile Apps',
    type: 'App',
    description: 'Native Kotlin/Flutter Android mobile application with Play Store deployment support and push notifications.',
    popularFeatures: ['Google Play Store Submission', 'Firebase Push Alerts', 'Offline Storage', 'Clean Modern Material UI'],
    startingPrice: '₹39,999 / $499',
    estimatedDelivery: '8-12 Days',
    iconName: 'Smartphone'
  },
  {
    id: 'ios-app',
    title: 'iOS App',
    categoryGroup: 'Mobile Apps',
    type: 'App',
    description: 'Native Swift/Flutter iOS app built for iPhone & iPad with Apple App Store submission and FaceID security.',
    popularFeatures: ['App Store Submission', 'Apple Pay Integration', 'Dark Mode Support', 'Smooth 120Hz Animations'],
    startingPrice: '₹49,999 / $649',
    estimatedDelivery: '10-14 Days',
    iconName: 'Apple'
  },
  {
    id: 'cross-platform-app',
    title: 'Cross Platform App',
    categoryGroup: 'Mobile Apps',
    type: 'App',
    description: 'Single codebase React Native or Flutter mobile application delivering identical top performance on both Android and iOS.',
    popularFeatures: ['1 Codebase for iOS & Android', 'Cost Effective Development', 'Shared Backend State', 'Biometric Auth'],
    startingPrice: '₹59,999 / $799',
    estimatedDelivery: '12-16 Days',
    badge: 'Best Value',
    iconName: 'Layers'
  },
  {
    id: 'ai-powered-app',
    title: 'AI Powered App',
    categoryGroup: 'Mobile Apps',
    type: 'App',
    description: 'Next-gen mobile app integrated with Gemini AI / LLMs for intelligent smart recommendations, automated OCR, or voice AI.',
    popularFeatures: ['Gemini 2.5 API Integration', 'Smart AI Chat / Agent', 'Image Recognition OCR', 'Voice Assistant Integration'],
    startingPrice: '₹69,999 / $899',
    estimatedDelivery: '12-18 Days',
    badge: 'Cutting Edge',
    iconName: 'Cpu'
  },
  {
    id: 'custom-ai-software',
    title: 'Custom AI Software',
    categoryGroup: 'AI & Custom',
    type: 'Custom',
    description: 'Proprietary AI software agent solution trained on your enterprise documents, automated customer support, or data processing.',
    popularFeatures: ['Custom RAG Knowledge Base', 'Gemini AI Pipeline', 'Automated Workflow Triggers', 'Zero Data Leak Guarantee'],
    startingPrice: '₹79,999 / $999',
    estimatedDelivery: '14-20 Days',
    badge: 'Enterprise AI',
    iconName: 'Bot'
  },

  // --- GENERIC CUSTOM ---
  {
    id: 'custom-website-any',
    title: 'Any Custom Website',
    categoryGroup: 'AI & Custom',
    type: 'Website',
    description: 'Have a unique vision? We build any fully custom, pixel-perfect, ultra-fast website engineered from scratch.',
    popularFeatures: ['Custom Design Blueprint', 'SEO 100 Score Target', 'Vercel/Cloudflare Deployment', 'Full Source Code Rights'],
    startingPrice: '₹19,999 / $249',
    estimatedDelivery: '5-7 Days',
    iconName: 'Wand2'
  },
  {
    id: 'custom-software-any',
    title: 'Any Custom Software',
    categoryGroup: 'AI & Custom',
    type: 'Software',
    description: 'Complex SaaS product, custom internal tool, or web system designed specifically for your unique industry logic.',
    popularFeatures: ['High-Scalability Architecture', 'Database Optimization', 'Real-Time WebSockets', 'Automated Backups'],
    startingPrice: '₹59,999 / $799',
    estimatedDelivery: '10-20 Days',
    iconName: 'Terminal'
  },
  {
    id: 'custom-app-any',
    title: 'Any Custom App',
    categoryGroup: 'AI & Custom',
    type: 'App',
    description: 'Bespoke mobile app with custom sensors, bluetooth integration, location tracking, or real-time multiplayer features.',
    popularFeatures: ['GPS & Map Tracking', 'Bluetooth / Hardware Sync', 'Real-time Push Engine', 'App Store Deployment'],
    startingPrice: '₹69,999 / $899',
    estimatedDelivery: '12-20 Days',
    iconName: 'Sparkles'
  }
];
