import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import { BookingAndContactSection } from '../components/BookingAndContactSection';
import { PageHead } from '../components/PageHead';
import { CLINIC_DETAILS, DENTAL_SERVICES } from '../data/clinicData';

interface ContactPageProps {
  onWhatsAppClick: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onWhatsAppClick }) => {
  const location = useLocation();
  const state = location.state as { preselectedService?: string } | null;
  const [preselectedService, setPreselectedService] = useState<string>(
    state?.preselectedService || DENTAL_SERVICES[0].title
  );
  const [focusTrigger, setFocusTrigger] = useState<number>(0);

  useEffect(() => {
    if (state?.preselectedService) {
      setPreselectedService(state.preselectedService);
      setFocusTrigger((prev) => prev + 1);
    }
  }, [state?.preselectedService]);

  return (
    <>
      <PageHead routePath="/contact" />

      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-10 pt-10 sm:pt-14 pb-4">
        <p className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#4D4F4D] mb-4">
          Contact &amp; Appointment Request · {CLINIC_DETAILS.demoNotice}
        </p>
        <h1 className="display-hero text-[#0E0F10] max-w-4xl">
          Request an appointment or reach us on WhatsApp.
        </h1>
      </section>

      <BookingAndContactSection
        preselectedService={preselectedService}
        onWhatsAppClick={onWhatsAppClick}
        focusTrigger={focusTrigger}
      />
    </>
  );
};
