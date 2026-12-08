import React, { useState } from 'react';
import { ApproachSection } from '../components/ApproachSection';
import { BookingAndContactSection } from '../components/BookingAndContactSection';
import { FirstVisitAndFaqSection } from '../components/FirstVisitAndFaqSection';
import { HeroSection } from '../components/HeroSection';
import { PageHead } from '../components/PageHead';
import { ServicesSection } from '../components/ServicesSection';
import { DENTAL_SERVICES } from '../data/clinicData';

interface HomePageProps {
  onWhatsAppClick: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onWhatsAppClick }) => {
  const [selectedService, setSelectedService] = useState<string>(DENTAL_SERVICES[0].title);
  const [focusTrigger, setFocusTrigger] = useState<number>(0);

  const scrollToBooking = () => {
    const el = document.getElementById('book-appointment');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setFocusTrigger((prev) => prev + 1);
  };

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    scrollToBooking();
  };

  return (
    <>
      <PageHead routePath="/" />

      <HeroSection onBookClick={scrollToBooking} onWhatsAppClick={onWhatsAppClick} />

      <ServicesSection onSelectService={handleSelectService} showViewAllLink />

      <ApproachSection onBookClick={scrollToBooking} />

      <FirstVisitAndFaqSection />

      <BookingAndContactSection
        preselectedService={selectedService}
        onWhatsAppClick={onWhatsAppClick}
        focusTrigger={focusTrigger}
      />
    </>
  );
};
