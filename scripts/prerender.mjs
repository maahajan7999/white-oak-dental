import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const distDir = path.resolve(process.cwd(), 'dist');
const serverDir = path.join(distDir, 'server');
const templatePath = path.join(distDir, 'index.html');
const serverEntryPath = path.join(serverDir, 'entry-server.js');

const BASE_URL = 'https://white-oak-dental-demo.netlify.app';

const ROUTES = [
  {
    path: '/',
    outFile: 'index.html',
    title: 'White Oak Dental — Dental Clinic in Vijay Nagar, Pune (Demo)',
    description:
      'Demo website for White Oak Dental in Vijay Nagar, Pune. Explore six dental services, patient-care approach, FAQs, and submit an appointment request.',
    ogTitle: 'White Oak Dental — Dental Clinic in Vijay Nagar, Pune (Demo)',
    ogDescription:
      'Demo website for White Oak Dental, a fictional dental clinic serving patients of all age groups in Vijay Nagar, Pune.',
  },
  {
    path: '/services',
    outFile: 'services/index.html',
    title: 'Dental Services — White Oak Dental, Vijay Nagar, Pune (Demo)',
    description:
      'General dentistry, teeth cleaning, root canal treatment, dental implants, orthodontics, and pediatric dentistry at White Oak Dental (demo website).',
    ogTitle: 'Dental Services — White Oak Dental (Demo)',
    ogDescription:
      'Explore six core dental services offered at White Oak Dental. Treatment suitability is determined by a qualified dentist after assessment.',
  },
  {
    path: '/about',
    outFile: 'about/index.html',
    title: 'About White Oak Dental & Care Approach — Pune (Demo)',
    description:
      'Learn about White Oak Dental in Vijay Nagar, Pune, our four-step patient-care process, what to expect, and our sample clinician profile.',
    ogTitle: 'About White Oak Dental & Care Approach (Demo)',
    ogDescription:
      'Clinical approach, patient-care process, first-visit expectations, and Dr. Ananya Kulkarni (Sample profile) at White Oak Dental.',
  },
  {
    path: '/contact',
    outFile: 'contact/index.html',
    title: 'Contact & Appointment Request — White Oak Dental (Demo)',
    description:
      'Submit an appointment request or start a WhatsApp enquiry with White Oak Dental in Vijay Nagar, Pune. Demo phone, address, and clinic hours.',
    ogTitle: 'Contact & Appointment Request — White Oak Dental (Demo)',
    ogDescription:
      'Request a dental appointment online or connect via WhatsApp with White Oak Dental in Vijay Nagar, Pune (demo website).',
  },
  {
    path: '/privacy',
    outFile: 'privacy/index.html',
    title: 'Privacy Policy — White Oak Dental Demo Website',
    description:
      'Read how appointment request details are collected, stored in Google Sheets, and accessed for White Oak Dental (demo website).',
    ogTitle: 'Privacy Policy — White Oak Dental (Demo)',
    ogDescription:
      'Information about appointment request data collection, Google Sheets storage, access controls, and clinic contact details.',
  },
  {
    path: '/thank-you',
    outFile: 'thank-you/index.html',
    title: 'Appointment Request Received — White Oak Dental (Demo)',
    description:
      'Your appointment request has been received by White Oak Dental. This request is not yet a confirmed appointment slot.',
    ogTitle: 'Appointment Request Received — White Oak Dental (Demo)',
    ogDescription:
      'Thank you for submitting an appointment request to White Oak Dental. Clinic staff contact visitors separately to confirm availability.',
  },
  {
    path: '/404',
    outFile: '404.html',
    title: 'Page Not Found (404) — White Oak Dental Demo Website',
    description:
      'The requested page could not be found on the White Oak Dental demo website. Navigate to Home, Services, or Contact.',
    ogTitle: 'Page Not Found (404) — White Oak Dental (Demo)',
    ogDescription: 'Page not found. Return to White Oak Dental Home, Services, or Contact pages.',
  },
];

function escapeAttr(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

async function run() {
  const template = fs.readFileSync(templatePath, 'utf-8');
  const { render } = await import(pathToFileURL(serverEntryPath).href);

  for (const route of ROUTES) {
    const appHtml = render(route.path);
    const fullUrl = `${BASE_URL}${route.path}`;

    const ogImageUrl = `${BASE_URL}/og-image.jpg`;

    let html = template
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(route.title)}</title>`)
      .replace(
        /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
        `<meta name="description" content="${escapeAttr(route.description)}" />`
      )
      .replace(
        /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
        `<meta property="og:title" content="${escapeAttr(route.ogTitle)}" />`
      )
      .replace(
        /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
        `<meta property="og:description" content="${escapeAttr(route.ogDescription)}" />`
      )
      .replace(
        /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
        `<meta property="og:url" content="${escapeAttr(fullUrl)}" />`
      )
      .replace(
        /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
        `<meta property="og:image" content="${escapeAttr(ogImageUrl)}" />`
      )
      .replace(
        /<meta\s+name="twitter:card"\s+content="[^"]*"\s*\/?>/,
        `<meta name="twitter:card" content="summary_large_image" />`
      )
      .replace(
        /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
        `<meta name="twitter:image" content="${escapeAttr(ogImageUrl)}" />`
      )
      .replace(
        /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
        `<meta name="twitter:title" content="${escapeAttr(route.ogTitle)}" />`
      )
      .replace(
        /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
        `<meta name="twitter:description" content="${escapeAttr(route.ogDescription)}" />`
      )
      .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

    const targetPath = path.join(distDir, route.outFile);
    fs.mkdirSync(path.dirname(targetPath), { recursive: true });
    fs.writeFileSync(targetPath, html, 'utf-8');
    console.log(`Pre-rendered ${route.path} -> ${route.outFile}`);
  }

  // Clean up temporary SSR build folder
  fs.rmSync(serverDir, { recursive: true, force: true });
}

run().catch((err) => {
  console.error('Pre-render failed:', err);
  process.exit(1);
});
