import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { CLINIC_DETAILS } from '../data/clinicData';

interface HeroSectionProps {
  onBookClick: () => void;
  onWhatsAppClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onBookClick,
  onWhatsAppClick,
}) => {
  return (
    <section
      id="top"
      className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-10 pt-10 sm:pt-14 lg:pt-18 pb-12 sm:pb-16"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between py-2">
          <div>
            <p className="text-[13px] font-normal text-[#4D4F4D] tracking-[0.01em] mb-6">
              Vijay Nagar, Pune · General &amp; Specialist Dental Care · {CLINIC_DETAILS.demoNotice}
            </p>

            <h1 className="display-hero text-[#0E0F10] max-w-4xl">
              Clinical dental care for every stage of life.
            </h1>

            <p className="mt-7 text-[16px] sm:text-[18px] leading-[1.6] text-[#353736] max-w-[60ch]">
              White Oak Dental provides preventive check-ups, hygiene scaling, restorative dentistry,
              orthodontics, and pediatric care in Vijay Nagar, Pune—guided by clear assessment and
              unhurried clinical communication.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-[#A9CDBF] text-[#0E0F10] text-[14px] font-medium whitespace-nowrap shrink-0 hover:bg-[#96BFAF] transition-colors duration-150 cursor-pointer focus-sage"
            >
              <span>Book an Appointment</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onWhatsAppClick}
              className="inline-flex items-center justify-center gap-2.5 h-12 px-6 rounded-full border border-[rgba(14,15,16,0.2)] bg-white/60 text-[#0E0F10] text-[14px] font-normal whitespace-nowrap shrink-0 shadow-outline-btn hover:border-[#0E0F10] hover:bg-white transition-colors duration-150 cursor-pointer focus-sage"
            >
              <MessageCircle className="w-4 h-4 text-[#0E0F10]" aria-hidden="true" />
              <span>WhatsApp Us</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 flex">
          <div className="w-full min-h-[320px] lg:min-h-full overflow-hidden rounded-[28px] border border-[rgba(14,15,16,0.08)] bg-[#E3E5E3]">
            <picture className="block w-full h-full">
              <source srcSet="/assets/aistudio/hero_5ca58a3f.webp" type="image/webp" />
              <img
                src="/assets/aistudio/hero_5ca58a3f.jpg"
                alt="Dentist and patient reviewing dental scan images at a workstation beside a modern dental treatment chair"
                width={1600}
                height={1068}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="w-full h-full object-cover"
              />
            </picture>
          </div>
        </div>
      </div>

      <div className="mt-12 sm:mt-16 pt-8 border-t border-[rgba(14,15,16,0.11)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        <div>
          <p className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#4D4F4D]">
            Location
          </p>
          <p className="mt-2 text-[15px] font-medium text-[#0E0F10]">
            Vijay Nagar, Pune
          </p>
          <p className="mt-1 text-[13px] text-[#4D4F4D]">
            {CLINIC_DETAILS.address}
          </p>
        </div>

        <div>
          <p className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#4D4F4D]">
            Patients Served
          </p>
          <p className="mt-2 text-[15px] font-medium text-[#0E0F10]">
            All Age Groups
          </p>
          <p className="mt-1 text-[13px] text-[#4D4F4D]">
            Children, teens, adults &amp; older adults
          </p>
        </div>

        <div>
          <p className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#4D4F4D]">
            Booking Flow
          </p>
          <p className="mt-2 text-[15px] font-medium text-[#0E0F10]">
            Request &amp; Confirmation
          </p>
          <p className="mt-1 text-[13px] text-[#4D4F4D]">
            Requests are reviewed before confirming slots
          </p>
        </div>

        <div>
          <p className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#4D4F4D]">
            Hours
          </p>
          <p className="mt-2 text-[15px] font-medium text-[#0E0F10]">
            {CLINIC_DETAILS.hours}
          </p>
          <p className="mt-1 text-[13px] text-[#4D4F4D]">
            {CLINIC_DETAILS.phone}
          </p>
        </div>
      </div>
    </section>
  );
};
