import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CircuitBackground } from './components/CircuitBackground';
import { LoadingScreen } from './components/LoadingScreen';
import { CategoryModal } from './components/CategoryModal';
import { ProjectWizardModal } from './components/ProjectWizardModal';
import { CallbackModal } from './components/CallbackModal';
import { PortfolioModal } from './components/PortfolioModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { BackToTop } from './components/BackToTop';
import { OwnerLoginModal } from './components/OwnerLoginModal';
import { OwnerDashboard } from './components/OwnerDashboard';

import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { SeoHub } from './components/SeoHub';
import { PricingCalculator } from './components/PricingCalculator';

import { ServiceItem, PortfolioItem } from './types';
import { useOwner } from './context/OwnerContext';

export default function App() {
  const { data } = useOwner();
  const services = data.services || [];
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'home' | 'services' | 'seo' | 'pricing' | 'portfolio'>('home');

  // Modal States
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [prefilledService, setPrefilledService] = useState<ServiceItem | null>(null);
  
  const [isCategoriesModalOpen, setIsCategoriesModalOpen] = useState(false);
  const [isCallbackModalOpen, setIsCallbackModalOpen] = useState(false);
  const [selectedPortfolioItem, setSelectedPortfolioItem] = useState<PortfolioItem | null>(null);

  const handleOpenWizard = (serviceTitle?: string) => {
    if (serviceTitle) {
      const found = services.find((s) => s.title.toLowerCase() === serviceTitle.toLowerCase());
      if (found) {
        setPrefilledService(found);
      } else {
        setPrefilledService({
          id: 'custom',
          title: serviceTitle,
          categoryGroup: 'AI & Custom',
          type: 'Website',
          description: 'Custom selected service requested.',
          popularFeatures: ['Custom Design Blueprint', 'SEO 100 Score Target'],
          startingPrice: 'Custom Estimate',
          estimatedDelivery: '3-7 Days',
          iconName: 'Sparkles'
        });
      }
    } else {
      setPrefilledService(null);
    }
    setIsWizardOpen(true);
  };

  const handleSelectServiceFromCategory = (service: ServiceItem) => {
    setPrefilledService(service);
    setIsWizardOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col relative selection:bg-[#00F0FF] selection:text-black font-sans">
      
      {/* Intro Loading Animation */}
      {isLoading ? (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      ) : (
        <>
          {/* Animated Canvas Background */}
          <CircuitBackground />

          {/* Sticky Header */}
          <Navbar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            onOpenWizard={handleOpenWizard}
            onOpenCategoriesModal={() => setIsCategoriesModalOpen(true)}
          />

          {/* Main Content Router */}
          <main className="flex-1 relative z-10">
            {activeTab === 'home' && (
              <HomePage
                onOpenWizard={handleOpenWizard}
                onOpenCategoriesModal={() => setIsCategoriesModalOpen(true)}
                onOpenPortfolioModal={(item) => setSelectedPortfolioItem(item)}
                onOpenCallback={() => setIsCallbackModalOpen(true)}
                setActiveTab={setActiveTab}
              />
            )}

            {activeTab === 'services' && (
              <ServicesPage
                onOpenWizard={handleOpenWizard}
                onOpenCategoriesModal={() => setIsCategoriesModalOpen(true)}
              />
            )}

            {activeTab === 'portfolio' && (
              <PortfolioPage
                onOpenPortfolioModal={(item) => setSelectedPortfolioItem(item)}
                onOpenWizard={handleOpenWizard}
              />
            )}

            {activeTab === 'pricing' && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <PricingCalculator
                  onOpenWizardWithEstimate={(title) => handleOpenWizard(title)}
                />
              </div>
            )}

            {activeTab === 'seo' && <SeoHub />}
          </main>

          {/* Footer */}
          <Footer
            setActiveTab={setActiveTab}
            onOpenWizard={() => handleOpenWizard()}
            onOpenCategoriesModal={() => setIsCategoriesModalOpen(true)}
            onOpenCallback={() => setIsCallbackModalOpen(true)}
          />

          {/* Floating UI Elements */}
          <FloatingWhatsApp onOpenWizard={() => handleOpenWizard()} />
          <BackToTop />

          {/* Modals */}
          <CategoryModal
            isOpen={isCategoriesModalOpen}
            onClose={() => setIsCategoriesModalOpen(false)}
            onSelectService={handleSelectServiceFromCategory}
          />

          <ProjectWizardModal
            isOpen={isWizardOpen}
            onClose={() => setIsWizardOpen(false)}
            prefilledService={prefilledService}
          />

          <CallbackModal
            isOpen={isCallbackModalOpen}
            onClose={() => setIsCallbackModalOpen(false)}
          />

          <PortfolioModal
            item={selectedPortfolioItem}
            onClose={() => setSelectedPortfolioItem(null)}
            onOpenWizard={(title) => handleOpenWizard(title)}
          />

          {/* Owner Modals */}
          <OwnerLoginModal />
          <OwnerDashboard />
        </>
      )}

    </div>
  );
}
