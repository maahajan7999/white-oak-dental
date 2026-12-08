import React from 'react';
import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { DENTAL_SERVICES } from '../data/clinicData';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
  showViewAllLink?: boolean;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
  showViewAllLink = false,
}) => {
  return (
    <section
      id="services"
      className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-10 py-14 sm:py-20 border-t border-[rgba(14,15,16,0.11)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10 sm:mb-14">
        <div className="lg:col-span-7">
          <p className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#4D4F4D] mb-4">
            Featured Services
          </p>
          <h2 className="display-section text-[#0E0F10]">
            Six core dental services under one roof.
          </h2>
        </div>

        <div className="lg:col-span-5 flex flex-col items-start gap-3">
          <p className="text-[15px] leading-[1.6] text-[#4D4F4D] max-w-[52ch]">
            Every service starts with a clinical conversation and examination. Treatment suitability
            must be determined by a qualified dentist after assessment.
          </p>
          {showViewAllLink && (
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0E0F10] underline underline-offset-4 decoration-[#A9CDBF] decoration-2 hover:text-[#2D4D41] transition-colors focus-sage rounded"
            >
              <span>View full services overview</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {DENTAL_SERVICES.map((service) => (
          <article
            key={service.id}
            className="group rounded-[28px] bg-[#E3E5E3]/65 hover:bg-[#E3E5E3] border border-[rgba(14,15,16,0.07)] hover:border-[rgba(14,15,16,0.18)] p-7 sm:p-8 flex flex-col justify-between transition-colors duration-200"
          >
            <div>
              <div className="flex items-center justify-between gap-4 text-[12px] text-[#4D4F4D] mb-8">
                <span className="font-mono-label tabular-nums tracking-[0.08em]">
                  {service.index}
                </span>
                <span>{service.category}</span>
              </div>

              <h3 className="text-[22px] sm:text-[24px] font-medium tracking-[-0.025em] leading-[1.15] text-[#0E0F10]">
                {service.title}
              </h3>

              <p className="mt-4 text-[15px] leading-[1.6] text-[#353736]">
                {service.summary}
              </p>

              <p className="mt-3 text-[13px] leading-[1.55] text-[#4D4F4D]">
                {service.detail}
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-[rgba(14,15,16,0.09)] flex items-center justify-between">
              <button
                type="button"
                onClick={() => onSelectService(service.title)}
                className="inline-flex items-center gap-2 text-[13px] font-medium text-[#0E0F10] hover:text-[#2D4D41] transition-colors cursor-pointer focus-sage rounded-full py-1"
              >
                <span>Request appointment for this service</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
