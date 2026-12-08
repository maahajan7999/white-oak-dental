import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, FIRST_VISIT_ITEMS } from '../data/clinicData';

interface FirstVisitAndFaqSectionProps {
  showFaq?: boolean;
}

export const FirstVisitAndFaqSection: React.FC<FirstVisitAndFaqSectionProps> = ({
  showFaq = true,
}) => {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? '' : id));
  };

  return (
    <>
      <section
        id="first-visit"
        className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-10 py-16 sm:py-22"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex">
            <div className="w-full min-h-[300px] lg:min-h-full overflow-hidden rounded-[28px] border border-[rgba(14,15,16,0.08)] bg-[#E3E5E3]">
              <picture className="block w-full h-full">
                <source srcSet="/assets/aistudio/room_64e994ac.webp" type="image/webp" />
                <img
                  src="/assets/aistudio/room_64e994ac.jpg"
                  alt="Dentist demonstrating brushing technique with an electric toothbrush to a patient seated in a sunlit dental consultation room"
                  width={1400}
                  height={934}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </picture>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#4D4F4D] mb-4">
                First-Visit Information
              </p>
              <h2 className="display-section text-[#0E0F10]">
                What to expect before and during your first visit.
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8 pt-8 border-t border-[rgba(14,15,16,0.11)]">
              {FIRST_VISIT_ITEMS.map((item) => (
                <div key={item.index}>
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono-label text-[11px] tabular-nums text-[#4D4F4D]">
                      {item.index}.
                    </span>
                    <h3 className="text-[17px] font-medium tracking-[-0.015em] text-[#0E0F10]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[#4D4F4D]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {showFaq && (
        <section
          id="faq"
          className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-10 py-14 sm:py-20 border-t border-[rgba(14,15,16,0.11)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#4D4F4D] mb-4">
                Frequently Asked Questions
              </p>
              <h2 className="display-subheading text-[#0E0F10]">
                Practical answers about booking and clinic care.
              </h2>
              <p className="mt-4 text-[14px] leading-[1.6] text-[#4D4F4D] max-w-[40ch]">
                Still have a question before submitting a request? Reach out directly via the
                WhatsApp enquiry button below.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[rgba(14,15,16,0.11)] border-y border-[rgba(14,15,16,0.11)]">
              {FAQ_ITEMS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${faq.id}-panel`}
                      onClick={() => toggleFaq(faq.id)}
                      className="w-full py-5 sm:py-6 flex items-center justify-between gap-6 text-left cursor-pointer focus-sage rounded"
                    >
                      <span className="text-[16px] sm:text-[18px] font-medium tracking-[-0.015em] text-[#0E0F10]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 text-[#4D4F4D] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#0E0F10]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={`${faq.id}-panel`}
                        className="pb-6 pr-8 text-[15px] leading-[1.65] text-[#4D4F4D] max-w-[68ch]"
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </>
  );
};
