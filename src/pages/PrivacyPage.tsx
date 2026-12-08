import React from 'react';
import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { CLINIC_DETAILS } from '../data/clinicData';

export const PrivacyPage: React.FC = () => {
  return (
    <>
      <PageHead routePath="/privacy" />

      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-10 py-12 sm:py-18">
        <div className="max-w-3xl">
          <p className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#4D4F4D] mb-4">
            Privacy Policy · {CLINIC_DETAILS.demoNotice}
          </p>
          <h1 className="display-section text-[#0E0F10]">
            Privacy Policy &amp; Appointment Data Handling
          </h1>
          <p className="mt-5 text-[15px] leading-[1.65] text-[#353736]">
            {CLINIC_DETAILS.demoNotice}. This policy explains how appointment request information is
            handled on the White Oak Dental demo website and must be reviewed and updated with legal
            and clinic-specific details before any real public launch.
          </p>

          <div className="mt-10 space-y-8 border-t border-[rgba(14,15,16,0.11)] pt-8 text-[15px] leading-[1.65] text-[#353736]">
            <div>
              <h2 className="text-[20px] font-medium tracking-[-0.02em] text-[#0E0F10]">
                1. What Information Is Collected
              </h2>
              <p className="mt-2.5">
                When you submit the appointment request form, only five fields are collected: your
                Name, Telephone number, selected Dental Service, Preferred Date, and Preferred Time.
                No email address, age, medical history, or online payment details are collected on
                this website.
              </p>
            </div>

            <div>
              <h2 className="text-[20px] font-medium tracking-[-0.02em] text-[#0E0F10]">
                2. Why This Information Is Collected
              </h2>
              <p className="mt-2.5">
                The submitted details are used strictly to log your appointment request and enable
                clinic staff to follow up regarding slot availability. Submitting the form does not
                create an automatic confirmed booking or establish a clinical diagnosis.
              </p>
            </div>

            <div>
              <h2 className="text-[20px] font-medium tracking-[-0.02em] text-[#0E0F10]">
                3. Storage in Google Sheets
              </h2>
              <p className="mt-2.5">
                In the Phase 1 workflow, form submissions are transmitted to a Google Apps Script
                endpoint, validated and sanitized, and appended as a row in a dedicated Google
                Sheets log for appointment coordination.
              </p>
            </div>

            <div>
              <h2 className="text-[20px] font-medium tracking-[-0.02em] text-[#0E0F10]">
                4. Who Can Access the Data
              </h2>
              <p className="mt-2.5">
                Access to the Google Sheets appointment log is restricted to authorized clinic
                front-desk and clinical coordination personnel responsible for confirming patient
                requests.
              </p>
            </div>

            <div>
              <h2 className="text-[20px] font-medium tracking-[-0.02em] text-[#0E0F10]">
                5. Contacting the Clinic About Your Data
              </h2>
              <p className="mt-2.5">
                Visitors wishing to update or remove an appointment request may contact the clinic
                using the demo contact details below (which must be replaced with verified clinic
                details prior to launch):
              </p>
              <ul className="mt-3 space-y-1.5 text-[14px] text-[#4D4F4D]">
                <li className="tabular-nums">Phone: {CLINIC_DETAILS.phone}</li>
                <li>Address: {CLINIC_DETAILS.address}</li>
                <li>Hours: {CLINIC_DETAILS.hours}</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-[rgba(14,15,16,0.11)]">
            <Link
              to="/"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#0E0F10] text-[#F6F6F3] text-[13px] font-medium hover:bg-[#272A2C] transition-colors focus-sage"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
