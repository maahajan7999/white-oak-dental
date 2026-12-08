export interface RouteMeta {
  path: string;
  outFile: string;
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
}

export const SITE_BASE_URL = 'https://white-oak-dental-demo.netlify.app';

export const ROUTES_META: Record<string, RouteMeta> = {
  '/': {
    path: '/',
    outFile: 'index.html',
    title: 'White Oak Dental — Dental Clinic in Vijay Nagar, Pune (Demo)',
    description:
      'Demo website for White Oak Dental in Vijay Nagar, Pune. Explore six dental services, patient-care approach, FAQs, and submit an appointment request.',
    ogTitle: 'White Oak Dental — Dental Clinic in Vijay Nagar, Pune (Demo)',
    ogDescription:
      'Demo website for White Oak Dental, a fictional dental clinic serving patients of all age groups in Vijay Nagar, Pune.',
  },
  '/services': {
    path: '/services',
    outFile: 'services/index.html',
    title: 'Dental Services — White Oak Dental, Vijay Nagar, Pune (Demo)',
    description:
      'General dentistry, teeth cleaning, root canal treatment, dental implants, orthodontics, and pediatric dentistry at White Oak Dental (demo website).',
    ogTitle: 'Dental Services — White Oak Dental (Demo)',
    ogDescription:
      'Explore six core dental services offered at White Oak Dental. Treatment suitability is determined by a qualified dentist after assessment.',
  },
  '/about': {
    path: '/about',
    outFile: 'about/index.html',
    title: 'About White Oak Dental & Care Approach — Pune (Demo)',
    description:
      'Learn about White Oak Dental in Vijay Nagar, Pune, our four-step patient-care process, what to expect, and our sample clinician profile.',
    ogTitle: 'About White Oak Dental & Care Approach (Demo)',
    ogDescription:
      'Clinical approach, patient-care process, first-visit expectations, and Dr. Ananya Kulkarni (Sample profile) at White Oak Dental.',
  },
  '/contact': {
    path: '/contact',
    outFile: 'contact/index.html',
    title: 'Contact & Appointment Request — White Oak Dental (Demo)',
    description:
      'Submit an appointment request or start a WhatsApp enquiry with White Oak Dental in Vijay Nagar, Pune. Demo phone, address, and clinic hours.',
    ogTitle: 'Contact & Appointment Request — White Oak Dental (Demo)',
    ogDescription:
      'Request a dental appointment online or connect via WhatsApp with White Oak Dental in Vijay Nagar, Pune (demo website).',
  },
  '/privacy': {
    path: '/privacy',
    outFile: 'privacy/index.html',
    title: 'Privacy Policy — White Oak Dental Demo Website',
    description:
      'Read how appointment request details are collected, stored in Google Sheets, and accessed for White Oak Dental (demo website).',
    ogTitle: 'Privacy Policy — White Oak Dental (Demo)',
    ogDescription:
      'Information about appointment request data collection, Google Sheets storage, access controls, and clinic contact details.',
  },
  '/thank-you': {
    path: '/thank-you',
    outFile: 'thank-you/index.html',
    title: 'Appointment Request Received — White Oak Dental (Demo)',
    description:
      'Your appointment request has been received by White Oak Dental. This request is not yet a confirmed appointment slot.',
    ogTitle: 'Appointment Request Received — White Oak Dental (Demo)',
    ogDescription:
      'Thank you for submitting an appointment request to White Oak Dental. Clinic staff contact visitors separately to confirm availability.',
  },
  '/404': {
    path: '/404',
    outFile: '404.html',
    title: 'Page Not Found (404) — White Oak Dental Demo Website',
    description:
      'The requested page could not be found on the White Oak Dental demo website. Navigate to Home, Services, or Contact.',
    ogTitle: 'Page Not Found (404) — White Oak Dental (Demo)',
    ogDescription:
      'Page not found. Return to White Oak Dental Home, Services, or Contact pages.',
  },
};

export function getRouteMeta(pathname: string): RouteMeta {
  const normalized = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  return ROUTES_META[normalized] || ROUTES_META['/404'];
}
