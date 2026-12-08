import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import { Menu, X } from 'lucide-react';
import { CLINIC_DETAILS } from '../data/clinicData';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleBookAppointment = () => {
    setMobileMenuOpen(false);
    navigate('/contact#book-appointment');
    setTimeout(() => {
      const formEl = document.getElementById('book-appointment');
      if (formEl) {
        formEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 40);
  };

  return (
    <>
      <div
        role="note"
        aria-label="Demo clinic notice"
        className="w-full bg-[#0E0F10] text-[#F6F6F3] border-b border-[rgba(246,246,243,0.12)]"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-10 py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs">
          <p className="font-medium tracking-[0.01em] text-[#F6F6F3]">
            {CLINIC_DETAILS.demoNotice}
          </p>
          <p className="text-[#C5C8C6] hidden sm:block">
            Fictional clinic preview · Vijay Nagar, Pune · Sample details marked as demo
          </p>
        </div>
      </div>

      <header className="sticky top-0 z-40 w-full bg-[#F6F6F3]/90 backdrop-blur-md border-b border-[rgba(14,15,16,0.08)]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-10 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand wordmark only */}
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 text-[#0E0F10] whitespace-nowrap shrink-0 focus-sage rounded-full py-1"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect width="28" height="28" rx="14" fill="#0E0F10" />
              <path
                d="M14 6.5C10.8 9.2 9.5 12.2 10.2 15.8C10.7 18.2 12.2 19.8 14 21.5C15.8 19.8 17.3 18.2 17.8 15.8C18.5 12.2 17.2 9.2 14 6.5Z"
                stroke="#A9CDBF"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <line x1="14" y1="10.5" x2="14" y2="21.5" stroke="#F6F6F3" strokeWidth="1.2" />
            </svg>
            <span className="text-[16px] font-medium tracking-[-0.02em]">
              {CLINIC_DETAILS.clinicName}
            </span>
          </Link>

          {/* Zone 2: Clean single-line route links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 lg:gap-8 text-[13px] font-normal text-[#0E0F10]/80"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `whitespace-nowrap shrink-0 py-1 transition-colors focus-sage rounded underline-offset-4 ${
                    isActive
                      ? 'text-[#0E0F10] font-medium underline decoration-[#A9CDBF] decoration-2'
                      : 'hover:text-[#0E0F10] hover:underline decoration-[#A9CDBF] decoration-2'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Primary CTA + Mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleBookAppointment}
              className="hidden sm:inline-flex items-center justify-center h-10 px-5 rounded-full bg-[#A9CDBF] text-[#0E0F10] text-[13px] font-medium whitespace-nowrap shrink-0 hover:bg-[#96BFAF] transition-colors duration-150 cursor-pointer focus-sage"
            >
              Book an Appointment
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[rgba(14,15,16,0.18)] text-[#0E0F10] hover:border-[#0E0F10] transition-colors cursor-pointer focus-sage"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="md:hidden border-t border-[rgba(14,15,16,0.08)] bg-[#F6F6F3] px-4 py-5"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `py-3 px-2 text-[15px] border-b border-[rgba(14,15,16,0.06)] focus-sage rounded ${
                      isActive ? 'font-medium text-[#0E0F10]' : 'font-normal text-[#353736]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
            <div className="mt-5">
              <button
                type="button"
                onClick={handleBookAppointment}
                className="w-full h-12 px-5 rounded-full bg-[#A9CDBF] text-[#0E0F10] text-[14px] font-medium hover:bg-[#96BFAF] transition-colors cursor-pointer focus-sage"
              >
                Book an Appointment
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
