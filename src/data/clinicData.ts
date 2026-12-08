export interface DentalService {
  index: string;
  id: string;
  title: string;
  category: string;
  summary: string;
  detail: string;
}

export interface CareStep {
  index: string;
  title: string;
  description: string;
}

export interface FirstVisitItem {
  index: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const CLINIC_DETAILS = {
  clinicName: 'White Oak Dental',
  demoNotice: 'Demo website — fictional clinic',
  locality: 'Vijay Nagar, Pune, Maharashtra, India',
  doctorProfile: 'Dr. Ananya Kulkarni (Sample profile)',
  phone: '+91 00000 00000 (demo)',
  whatsapp: '+91 00000 00000 (demo)',
  address: '12, Sample Lane, Vijay Nagar, Pune (demo)',
  hours: 'Mon–Sat, 10 AM – 7 PM (demo)',
  mapLabel: 'Demo location',
} as const;

export const WHATSAPP_PREFILL_TEXT =
  'Hello White Oak Dental, I would like to enquire about booking a dental appointment.';

export const DENTAL_SERVICES: DentalService[] = [
  {
    index: '01',
    id: 'general-dentistry',
    title: 'General Dentistry & Check-ups',
    category: 'Preventive & Diagnostic',
    summary:
      'Routine oral examinations, diagnostic assessments, and preventive care plans for patients of all age groups.',
    detail:
      'Focused on early detection, practical home-care guidance, and establishing a clear baseline for long-term oral health.',
  },
  {
    index: '02',
    id: 'teeth-cleaning',
    title: 'Teeth Cleaning & Scaling',
    category: 'Periodontal Hygiene',
    summary:
      'Gentle removal of plaque, calculus, and surface staining to help support healthy gums and enamel.',
    detail:
      'Performed at a comfortable pace with hygiene advice tailored to sensitivity, brushing habits, and gum care needs.',
  },
  {
    index: '03',
    id: 'root-canal',
    title: 'Root Canal Treatment (RCT)',
    category: 'Endodontic Care',
    summary:
      'Targeted endodontic care aimed at relieving deep tooth pain or infection while preserving the natural tooth.',
    detail:
      'Carefully assessed through clinical examination and imaging to determine tooth restorability and follow-up crown needs.',
  },
  {
    index: '04',
    id: 'dental-implants',
    title: 'Dental Implants',
    category: 'Restorative Replacement',
    summary:
      'Structured tooth-replacement options evaluated according to bone support, bite alignment, and overall oral health.',
    detail:
      'Includes step-by-step discussion of clinical suitability, healing timelines, and restorative crown planning.',
  },
  {
    index: '05',
    id: 'braces-orthodontics',
    title: 'Braces & Orthodontics',
    category: 'Alignment & Bite',
    summary:
      'Alignment planning for children, teenagers, and adults to address crowding, spacing, and bite balance.',
    detail:
      'Begins with a diagnostic bite evaluation to outline suitable orthodontic appliances and expected review intervals.',
  },
  {
    index: '06',
    id: 'pediatric-dentistry',
    title: 'Pediatric Dentistry',
    category: 'Children & Adolescents',
    summary:
      'Calm, age-appropriate check-ups, preventive protection, and gentle guidance for growing smiles.',
    detail:
      'Designed to help young patients feel comfortable in the clinic while supporting parents with practical daily habits.',
  },
];

export const CARE_PROCESS_STEPS: CareStep[] = [
  {
    index: '01',
    title: 'Request & Coordination',
    description:
      'Submit an appointment request online or reach out via WhatsApp. Our front desk reviews preferred dates and contacts you to confirm a slot.',
  },
  {
    index: '02',
    title: 'Unhurried Assessment',
    description:
      'Your visit begins with listening to your concerns and completing a clinical examination before any treatment decision is made.',
  },
  {
    index: '03',
    title: 'Plain-Language Plan',
    description:
      'Findings, suitable options, and expected next steps are explained clearly so you can ask questions without feeling rushed.',
  },
  {
    index: '04',
    title: 'Ongoing Prevention',
    description:
      'Practical aftercare guidance and routine check-up intervals help keep your oral health steady across every stage of life.',
  },
];

export const FIRST_VISIT_ITEMS: FirstVisitItem[] = [
  {
    index: '01',
    title: 'Request Status First',
    description:
      'Submitting the online form logs an appointment request rather than an instant live booking. Our team follows up to coordinate your confirmed time.',
  },
  {
    index: '02',
    title: 'What to Bring Along',
    description:
      'If you have recent dental X-rays, prior treatment notes, or a current list of regular medications, bringing them helps inform your assessment.',
  },
  {
    index: '03',
    title: 'Assessment Before Treatment',
    description:
      'Treatment suitability is always determined by a qualified dentist after an in-person check-up. Nothing is performed without clear discussion first.',
  },
  {
    index: '04',
    title: 'Voice Booking Roadmap (Phase 2)',
    description:
      'A future voice-based booking assistant is planned to collect the same five request details by phone and hand over directly to clinical staff for urgent needs.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-confirmation',
    question: 'Does submitting the booking form confirm my appointment immediately?',
    answer:
      'No. Submitting the form sends an appointment request. A team member reviews clinic availability and contacts you to confirm a suitable appointment slot.',
  },
  {
    id: 'faq-service-choice',
    question: 'What if I am unsure which dental service to select?',
    answer:
      'Select "General Dentistry & Check-ups" or the option closest to your concern. Treatment suitability is always determined by a qualified dentist after an in-person assessment.',
  },
  {
    id: 'faq-age-groups',
    question: 'Who does White Oak Dental serve?',
    answer:
      'This fictional clinic website represents a family dental practice serving children, teenagers, adults, and older adults in and around Vijay Nagar, Pune.',
  },
  {
    id: 'faq-demo-details',
    question: 'Why are the doctor profile, phone number, address, and hours marked as demo details?',
    answer:
      'This is a demo website for a fictional dental clinic. Contact details, clinic hours, and the sample clinician profile are clearly labelled so fictional information is never presented as real facts.',
  },
  {
    id: 'faq-data-privacy',
    question: 'What information is collected in the appointment request form?',
    answer:
      'The form collects only five fields: Name, Phone, Service, Preferred Date, and Preferred Time. No email address, age, medical history, or online payment details are requested here.',
  },
];
