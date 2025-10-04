import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Problem from '@/components/Problem';
import HowItWorks from '@/components/HowItWorks';
import AboutUs from '@/components/AboutUs';
import Packages from '@/components/Packages';
import VendorTrust from '@/components/VendorTrust';
import BookingDemo from '@/components/BookingDemo';
import Marketplace from '@/components/Marketplace';

import Statistics from '@/components/Statistics';
import Pricing from '@/components/Pricing';
import Testimonials from '@/components/Testimonials';

import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';
import ScrollProgress from '@/components/ScrollProgress';
import HorizontalCards from '@/components/HorizontalCards';
import PageTransition from '@/components/PageTransition';
import AdvancedCards from '@/components/AdvancedCards';
import AdvancedShowcase from '@/components/AdvancedShowcase';

import PreloaderAnimation from '@/components/PreloaderAnimation';
import SectionTransition from '@/components/SectionTransition';

const Index = () => {
  const [showPreloader, setShowPreloader] = useState(true);

  const handlePreloaderComplete = () => {
    setShowPreloader(false);
  };

  return (
    <>
      {showPreloader && <PreloaderAnimation onComplete={handlePreloaderComplete} />}
      {!showPreloader && (
        <PageTransition>
          <div className="min-h-screen bg-background relative">
            <CustomCursor />
            <ScrollProgress />
            <Navigation />
            <main>
              <Hero />
              <SectionTransition>
                <Problem />
              </SectionTransition>
              <SectionTransition delay={0.1}>
                <HowItWorks />
              </SectionTransition>
              <SectionTransition delay={0.1}>
                <AdvancedCards />
              </SectionTransition>
            
              <SectionTransition delay={0.1}>
                <HorizontalCards />
              </SectionTransition>
              <SectionTransition delay={0.1}>
                <AdvancedShowcase />
              </SectionTransition>
              <SectionTransition delay={0.1}>
                <AboutUs />
              </SectionTransition>
              <SectionTransition delay={0.1}>
                <Packages />
              </SectionTransition>
              <SectionTransition delay={0.1}>
                <VendorTrust />
              </SectionTransition>
              <SectionTransition delay={0.1}>
                <BookingDemo />
              </SectionTransition>
              <SectionTransition delay={0.1}>
                <Marketplace />
              </SectionTransition>
            
              <SectionTransition delay={0.1}>
                <Statistics />
              </SectionTransition>
              <SectionTransition delay={0.1}>
                <Pricing />
              </SectionTransition>
              <SectionTransition delay={0.1}>
                <Testimonials />
              </SectionTransition>
              
              <SectionTransition delay={0.1}>
                <CTA />
              </SectionTransition>
            </main>
            <Footer />
          </div>
        </PageTransition>
      )}
    </>
  );
};

export default Index;
