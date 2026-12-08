import React from 'react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { CLINIC_DETAILS } from '../data/clinicData';

export const NotFoundPage: React.FC = () => {
  return (
    <>
      <PageHead routePath="/404" />

      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-10 py-16 sm:py-24">
        <div className="max-w-2xl">
          <p className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#4D4F4D] mb-4">
            404 · Page Not Found · {CLINIC_DETAILS.demoNotice}
          </p>
          <h1 className="display-hero text-[#0E0F10]">
            This page could not be found.
          </h1>
          <p className="mt-6 text-[16px] leading-[1.6] text-[#4D4F4D] max-w-[50ch]">
            The address you visited does not exist on the White Oak Dental demo website. Use one
            of the links below to continue.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <Link
              to="/"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#A9CDBF] text-[#0E0F10] text-[13px] font-medium hover:bg-[#96BFAF] transition-colors focus-sage"
            >
              <span>Home</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <Link
              to="/services"
              className="inline-flex items-center h-11 px-5 rounded-full border border-[rgba(14,15,16,0.2)] bg-white/60 text-[#0E0F10] text-[13px] hover:border-[#0E0F10] transition-colors focus-sage"
            >
              Services
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center h-11 px-5 rounded-full border border-[rgba(14,15,16,0.2)] bg-white/60 text-[#0E0F10] text-[13px] hover:border-[#0E0F10] transition-colors focus-sage"
            >
              Contact
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
