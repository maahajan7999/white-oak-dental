import React from 'react';
import { CARE_PROCESS_STEPS, CLINIC_DETAILS } from '../data/clinicData';
import { SimpleLineIllustration } from './SimpleLineIllustration';

interface ApproachSectionProps {
  onBookClick: () => void;
}

export const ApproachSection: React.FC<ApproachSectionProps> = ({ onBookClick }) => {
  return (
    <section
      id="approach"
      className="w-full bg-[#0E0F10] text-[#F6F6F3] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-[rgba(246,246,243,0.14)]">
          <div className="lg:col-span-7">
            <p className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#A9CDBF] mb-4">
              Clinic Approach &amp; Care Process
            </p>
            <h2 className="display-section text-[#F6F6F3]">
              Clear diagnosis first. Measured treatment second.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.65] tracking-[0.005em] text-[#C5C8C6] max-w-[52ch]">
              White Oak Dental is structured around transparent explanations, age-appropriate pacing,
              and realistic appointment coordination—without exaggerated claims or rushed consultations.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {CARE_PROCESS_STEPS.map((step) => (
              <div
                key={step.index}
                className="rounded-[24px] border border-[rgba(246,246,243,0.12)] bg-[#151718] p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono-label text-[11px] tabular-nums tracking-[0.12em] text-[#A9CDBF]">
                    Step {step.index}
                  </span>
                  <h3 className="mt-4 text-[20px] font-medium tracking-[-0.02em] text-[#F6F6F3]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.65] tracking-[0.005em] text-[#C5C8C6]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 rounded-[28px] border border-[rgba(246,246,243,0.14)] bg-[#151718] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <SimpleLineIllustration
              variant="doctor"
              darkSurface
              className="min-h-[220px]"
            />

            <div>
              <p className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#A9CDBF]">
                Clinician Profile
              </p>
              <h3 className="mt-2 text-[20px] font-medium tracking-[-0.02em] text-[#F6F6F3]">
                {CLINIC_DETAILS.doctorProfile}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#C5C8C6]">
                This fictional sample profile is included for demonstration only. No degrees,
                clinical experience, or registration numbers are claimed here.
              </p>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex items-center justify-center h-10 px-5 rounded-full bg-[#A9CDBF] text-[#0E0F10] text-[13px] font-medium whitespace-nowrap hover:bg-[#96BFAF] transition-colors cursor-pointer focus-sage"
                >
                  Request an Assessment
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
