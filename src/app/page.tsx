'use client';

import { useState } from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import SocialLinks from '../components/SocialLinks';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import WhyChooseUsSection from '../components/WhyChooseUsSection';
import WorkingProcessSection from '../components/WorkingProcessSection';
import Footer from '../components/Footer';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <main className="min-h-screen">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      <HeroSection />
      <SocialLinks />
      <AboutSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <WorkingProcessSection />
      <Footer />
    </main>
  );
}
