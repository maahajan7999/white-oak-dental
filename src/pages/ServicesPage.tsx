import React from 'react';
import { useNavigate } from 'react-router';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { FirstVisitAndFaqSection } from '../components/FirstVisitAndFaqSection';
import { PageHead } from '../components/PageHead';
import { ServicesSection } from '../components/ServicesSection';
import { CLINIC_DETAILS } from '../data/clinicData';

interface ServicesPageProps {
  onWhatsAppClick: () => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onWhatsAppClick }) => {
  const navigate = useNavigate();

  const handleSelectService = (serviceTitle: string) => {
    navigate('/contact#book-appointment', { state: { preselectedService: serviceTitle } });
    setTimeout(() => {
      const el = document.getElementById('book-appointment');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 40);
  };

  return (
    <>
      <PageHead routePath="/services" />

      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-10 pt-10 sm:pt-14 pb-10">
        <p className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#4D4F4D] mb-4">
          Services · {CLINIC_DETAILS.demoNotice}
        </p>
        <h1 className="display-hero text-[#0E0F10] max-w-4xl">
          Preventive, restorative, and specialist dental services.
        </h1>
        <p className="mt-6 text-[16px] sm:text-[18px] leading-[1.6] text-[#353736] max-w-[62ch]">
          White Oak Dental serves children, adults, and older adults in Vijay Nagar, Pune. Treatment
          suitability must be determined by a qualified dentist after assessment.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <button
            type="button"
            onClick={() => handleSelectService('General Dentistry & Check-ups')}
            className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-[#A9CDBF] text-[#0E0F10] text-[14px] font-medium hover:bg-[#96BFAF] transition-colors cursor-pointer focus-sage"
          >
            <span>Book an Appointment</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onWhatsAppClick}
            className="inline-flex items-center justify-center gap-2.5 h-12 px-6 rounded-full border border-[rgba(14,15,16,0.2)] bg-white/60 text-[#0E0F10] text-[14px] font-normal shadow-outline-btn hover:border-[#0E0F10] hover:bg-white transition-colors cursor-pointer focus-sage"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>WhatsApp Us</span>
          </button>
        </div>
      </section>

      <ServicesSection onSelectService={handleSelectService} />

      <FirstVisitAndFaqSection />
    </>
  );
};
