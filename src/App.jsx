import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ExpertiseSection from './components/ExpertiseSection';
import ServicesSection from './components/ServicesSection';
import ProcessSection from './components/ProcessSection';
import CompletedWorksSection from './components/CompletedWorksSection';
import ClientsSection from './components/ClientsSection';
import ContactFooter from './components/ContactFooter';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#071324] overflow-x-clip">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <AboutSection />
        <ExpertiseSection />
        <ServicesSection />
        <ProcessSection />
        <CompletedWorksSection />
        <ClientsSection />
      </main>
      <ContactFooter />
    </div>
  );
}
