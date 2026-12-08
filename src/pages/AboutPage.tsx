import React from 'react';
import { useNavigate } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { ApproachSection } from '../components/ApproachSection';
import { FirstVisitAndFaqSection } from '../components/FirstVisitAndFaqSection';
import { PageHead } from '../components/PageHead';
import { CLINIC_DETAILS } from '../data/clinicData';

export const AboutPage: React.FC = () => {
  const navigate = useNavigate();

  const handleBookClick = () => {
    navigate('/contact#book-appointment');
    setTimeout(() => {
      const el = document.getElementById('book-appointment');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 40);
  };

  return (
    <>
      <PageHead routePath="/about" />

      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-10 pt-10 sm:pt-14 pb-12 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#4D4F4D] mb-4">
              About the Clinic · {CLINIC_DETAILS.demoNotice}
            </p>
            <h1 className="display-hero text-[#0E0F10]">
              Calm, clinical dentistry built around clear communication.
            </h1>
            <p className="mt-6 text-[16px] sm:text-[18px] leading-[1.6] text-[#353736] max-w-[60ch]">
              White Oak Dental is a fictional dental clinic concept located in Vijay Nagar, Pune.
              The practice is designed to welcome patients of all age groups with unhurried
              examinations and plain-language care planning.
            </p>
          </div>

          <div className="lg:col-span-4 rounded-[24px] bg-[#E3E5E3]/70 border border-[rgba(14,15,16,0.08)] p-6">
            <p className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#4D4F4D] mb-3">
              Demo Clinic Information
            </p>
            <dl className="space-y-3 text-[14px]">
              <div>
                <dt className="text-[#4D4F4D]">Address</dt>
                <dd className="font-medium text-[#0E0F10]">{CLINIC_DETAILS.address}</dd>
              </div>
              <div>
                <dt className="text-[#4D4F4D]">Hours</dt>
                <dd className="font-medium text-[#0E0F10]">{CLINIC_DETAILS.hours}</dd>
              </div>
              <div>
                <dt className="text-[#4D4F4D]">Phone</dt>
                <dd className="font-medium text-[#0E0F10] tabular-nums">{CLINIC_DETAILS.phone}</dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={handleBookClick}
              className="mt-6 inline-flex items-center justify-center gap-2 h-10 px-5 rounded-full bg-[#A9CDBF] text-[#0E0F10] text-[13px] font-medium hover:bg-[#96BFAF] transition-colors cursor-pointer focus-sage"
            >
              <span>Book an Appointment</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <ApproachSection onBookClick={handleBookClick} />

      <FirstVisitAndFaqSection showFaq={false} />
    </>
  );
};
