import React from 'react';
import { Link, useLocation } from 'react-router';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { CLINIC_DETAILS } from '../data/clinicData';

interface SubmittedSummary {
  name: string;
  phone: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
}

export const ThankYouPage: React.FC = () => {
  const location = useLocation();
  const state = location.state as { summary?: SubmittedSummary } | null;
  const summary = state?.summary;

  return (
    <>
      <PageHead routePath="/thank-you" />

      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-10 py-14 sm:py-22">
        <div className="max-w-2xl rounded-[28px] bg-[#E3E5E3]/70 border border-[rgba(14,15,16,0.08)] p-8 sm:p-12">
          <div className="inline-flex items-center gap-2 text-[#1D4A3A] mb-5">
            <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
            <span className="font-mono-label text-[11px] uppercase tracking-[0.12em] font-medium">
              Request Received · {CLINIC_DETAILS.demoNotice}
            </span>
          </div>

          <h1 className="display-section text-[#0E0F10]">
            Appointment request received.
          </h1>

          <p className="mt-5 text-[15px] leading-[1.65] text-[#353736]">
            Thank you for submitting an appointment request. Please note that{' '}
            <strong className="font-medium text-[#0E0F10]">
              your request is not yet a confirmed appointment
            </strong>
            .
          </p>

          <p className="mt-3 text-[15px] leading-[1.65] text-[#4D4F4D]">
            In an operating clinic setup, White Oak Dental staff review the preferred date and time
            and contact you on the phone number you entered to confirm availability.
          </p>

          {summary && (
            <dl className="mt-8 rounded-2xl bg-[#F6F6F3] border border-[rgba(14,15,16,0.08)] p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-[14px]">
              <div>
                <dt className="font-mono-label text-[11px] uppercase tracking-[0.1em] text-[#4D4F4D]">
                  Name
                </dt>
                <dd className="mt-1 font-medium text-[#0E0F10]">{summary.name}</dd>
              </div>
              <div>
                <dt className="font-mono-label text-[11px] uppercase tracking-[0.1em] text-[#4D4F4D]">
                  Phone
                </dt>
                <dd className="mt-1 font-medium text-[#0E0F10] tabular-nums">{summary.phone}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-mono-label text-[11px] uppercase tracking-[0.1em] text-[#4D4F4D]">
                  Service
                </dt>
                <dd className="mt-1 font-medium text-[#0E0F10]">{summary.service}</dd>
              </div>
              <div>
                <dt className="font-mono-label text-[11px] uppercase tracking-[0.1em] text-[#4D4F4D]">
                  Preferred Date
                </dt>
                <dd className="mt-1 font-medium text-[#0E0F10] tabular-nums">
                  {summary.preferredDate}
                </dd>
              </div>
              <div>
                <dt className="font-mono-label text-[11px] uppercase tracking-[0.1em] text-[#4D4F4D]">
                  Preferred Time
                </dt>
                <dd className="mt-1 font-medium text-[#0E0F10] tabular-nums">
                  {summary.preferredTime}
                </dd>
              </div>
            </dl>
          )}

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <Link
              to="/"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#A9CDBF] text-[#0E0F10] text-[13px] font-medium hover:bg-[#96BFAF] transition-colors focus-sage"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>

            <Link
              to="/services"
              className="inline-flex items-center h-11 px-5 rounded-full border border-[rgba(14,15,16,0.2)] bg-white/60 text-[#0E0F10] text-[13px] hover:border-[#0E0F10] transition-colors focus-sage"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
