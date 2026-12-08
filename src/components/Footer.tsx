import React from 'react';
import { Link, useNavigate } from 'react-router';
import { CLINIC_DETAILS } from '../data/clinicData';

export const Footer: React.FC = () => {
  const navigate = useNavigate();

  const handleBookClick = () => {
    navigate('/contact#book-appointment');
    setTimeout(() => {
      const formEl = document.getElementById('book-appointment');
      if (formEl) {
        formEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 40);
  };

  return (
    <footer className="w-full bg-[#F6F6F3] text-[#0E0F10] border-t border-[rgba(14,15,16,0.11)]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-10 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[rgba(14,15,16,0.1)]">
          <div className="md:col-span-5">
            <p className="text-[20px] font-medium tracking-[-0.025em] text-[#0E0F10]">
              {CLINIC_DETAILS.clinicName}
            </p>
            <p className="mt-3 text-[14px] leading-[1.6] text-[#4D4F4D] max-w-[44ch]">
              {CLINIC_DETAILS.demoNotice}. A fictional general and specialist dental clinic
              concept for {CLINIC_DETAILS.locality}.
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={handleBookClick}
                className="inline-flex items-center justify-center h-10 px-5 rounded-full bg-[#A9CDBF] text-[#0E0F10] text-[13px] font-medium hover:bg-[#96BFAF] transition-colors cursor-pointer focus-sage"
              >
                Book an Appointment
              </button>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#4D4F4D] mb-4">
              Pages
            </p>
            <ul className="space-y-2.5 text-[14px] text-[#0E0F10]">
              <li>
                <Link to="/" className="hover:text-[#4D4F4D] transition-colors focus-sage rounded">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="hover:text-[#4D4F4D] transition-colors focus-sage rounded"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-[#4D4F4D] transition-colors focus-sage rounded"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-[#4D4F4D] transition-colors focus-sage rounded"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy"
                  className="hover:text-[#4D4F4D] transition-colors focus-sage rounded"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#4D4F4D] mb-4">
              Demo Clinic Details
            </p>
            <ul className="space-y-2.5 text-[14px] text-[#4D4F4D]">
              <li className="tabular-nums">Phone: {CLINIC_DETAILS.phone}</li>
              <li className="tabular-nums">WhatsApp: {CLINIC_DETAILS.whatsapp}</li>
              <li>Address: {CLINIC_DETAILS.address}</li>
              <li>Hours: {CLINIC_DETAILS.hours}</li>
              <li>{CLINIC_DETAILS.doctorProfile}</li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[#4D4F4D]">
          <p>
            {CLINIC_DETAILS.clinicName} · {CLINIC_DETAILS.demoNotice} · Not an operating dental
            clinic.
          </p>
          <Link
            to="/privacy"
            className="text-[#0E0F10] underline underline-offset-4 decoration-[#A9CDBF] decoration-2 hover:text-[#4D4F4D] focus-sage rounded"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
};
