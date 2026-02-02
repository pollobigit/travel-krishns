import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import AccessibleTravelSection from '../components/AccessibleTravelSection';
import SocialMissionSection from '../components/SocialMissionSection';
import BeliefSection from '../components/BeliefSection';
import SupportSection from '../components/SupportSection';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <AccessibleTravelSection />
        <SocialMissionSection />
        <BeliefSection />
        <SupportSection />
      </main>
      <Footer />
    </div>
  );
}