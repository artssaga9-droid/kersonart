/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { DEFAULT_SERVICES, ServiceOffering } from './data/workshopData';

const STORAGE_KEY = 'kerson_art_offerings_v1';

function loadInitialServices(): ServiceOffering[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SERVICES;
    const parsed = JSON.parse(raw) as ServiceOffering[];
    if (!Array.isArray(parsed) || parsed.length !== DEFAULT_SERVICES.length) {
      return DEFAULT_SERVICES;
    }
    return parsed;
  } catch {
    return DEFAULT_SERVICES;
  }
}

export default function App() {
  const [services, setServices] = useState<ServiceOffering[]>(loadInitialServices);
  const [selectedService, setSelectedService] = useState<string>(DEFAULT_SERVICES[0].name);
  const [preselectedNote, setPreselectedNote] = useState<string>('');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(services));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [services]);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectServiceForQuote = (serviceName: string) => {
    setSelectedService(serviceName);
    setPreselectedNote('');
    scrollToContact();
  };

  const handleRequestSimilar = (serviceName: string, projectTitle: string) => {
    setSelectedService(serviceName);
    setPreselectedNote(`Interested in a project similar to: ${projectTitle}`);
    scrollToContact();
  };

  const handleUpdateService = (id: string, patch: Partial<ServiceOffering>) => {
    setServices((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  const handleResetServices = () => {
    setServices(DEFAULT_SERVICES);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="min-h-screen bg-white text-neutral-950">
      <Navbar onRequestQuote={scrollToContact} />
      <main>
        <Hero onRequestQuote={scrollToContact} />
        <ServicesSection
          services={services}
          selectedServiceName={selectedService}
          onSelectServiceForQuote={handleSelectServiceForQuote}
          onUpdateService={handleUpdateService}
          onResetServices={handleResetServices}
        />
        <GallerySection onRequestSimilar={handleRequestSimilar} />
        <AboutSection />
        <ContactSection
          services={services}
          preselectedService={selectedService}
          preselectedNote={preselectedNote}
        />
      </main>
      <Footer />
    </div>
  );
}
