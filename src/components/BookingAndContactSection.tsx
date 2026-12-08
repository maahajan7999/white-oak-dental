import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import {
  AlertCircle,
  ArrowRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { CLINIC_DETAILS, DENTAL_SERVICES } from '../data/clinicData';
import { SimpleLineIllustration } from './SimpleLineIllustration';

interface BookingAndContactSectionProps {
  preselectedService: string;
  onWhatsAppClick: () => void;
  focusTrigger: number;
}

interface FormValues {
  name: string;
  phone: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  honeypot: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  service?: string;
  preferredDate?: string;
  preferredTime?: string;
}

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function sanitizeText(value: string): string {
  return value.replace(/[<>]/g, '').replace(/\s+/g, ' ').trim();
}

export const BookingAndContactSection: React.FC<BookingAndContactSectionProps> = ({
  preselectedService,
  onWhatsAppClick,
  focusTrigger,
}) => {
  const navigate = useNavigate();
  const nameInputRef = useRef<HTMLInputElement>(null);
  const todayIso = useMemo(() => getTodayIsoDate(), []);

  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    service: preselectedService || DENTAL_SERVICES[0].title,
    preferredDate: '',
    preferredTime: '',
    honeypot: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [lastSubmittedSignature, setLastSubmittedSignature] = useState<string>('');

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({ ...prev, service: preselectedService }));
      setSubmitError('');
    }
  }, [preselectedService]);

  useEffect(() => {
    if (focusTrigger > 0 && nameInputRef.current) {
      nameInputRef.current.focus({ preventScroll: true });
    }
  }, [focusTrigger]);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    const cleanName = sanitizeText(form.name);
    const digitsOnly = form.phone.replace(/\D/g, '');

    if (!cleanName || cleanName.length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }

    if (!form.phone.trim() || digitsOnly.length < 7 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please enter a valid telephone number (7 to 15 digits).';
    }

    const validService = DENTAL_SERVICES.some((s) => s.title === form.service);
    if (!validService) {
      nextErrors.service = 'Please select a dental service from the list.';
    }

    if (!form.preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred date.';
    } else if (form.preferredDate < todayIso) {
      nextErrors.preferredDate = 'Please select today or an upcoming date.';
    }

    if (!form.preferredTime) {
      nextErrors.preferredTime = 'Please select a preferred time.';
    }

    return nextErrors;
  };

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field !== 'honeypot' && errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) {
      setSubmitError('');
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setSubmitError('');

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const sanitizedPayload = {
      name: sanitizeText(values.name),
      phone: sanitizeText(values.phone),
      service: values.service,
      preferredDate: values.preferredDate,
      preferredTime: values.preferredTime,
    };

    const signature = JSON.stringify(sanitizedPayload);
    if (signature === lastSubmittedSignature) {
      setSubmitError(
        'This identical appointment request was already submitted. Update a detail to submit again.'
      );
      return;
    }

    const endpoint = (import.meta.env.VITE_APPS_SCRIPT_URL as string | undefined)?.trim() || '';
    if (!endpoint) {
      setSubmitError(
        'Appointment submission endpoint (VITE_APPS_SCRIPT_URL) is not configured. Please use WhatsApp Us or try again later.'
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          ...sanitizedPayload,
          honeypot: values.honeypot,
        }),
      });

      let data: { ok?: boolean; error?: string } | null = null;
      try {
        data = (await response.json()) as { ok?: boolean; error?: string };
      } catch {
        data = null;
      }

      if (!response.ok || data?.ok !== true) {
        throw new Error(
          data?.error ||
            'Unable to confirm delivery of your appointment request. Please retry or contact us via WhatsApp.'
        );
      }

      setLastSubmittedSignature(signature);
      navigate('/thank-you', { state: { summary: sanitizedPayload } });
    } catch (err) {
      const message =
        err instanceof Error && err.message
          ? err.message
          : 'We could not submit your request right now. Please try again or contact us via WhatsApp.';
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBaseClass =
    'w-full h-12 px-4 rounded-xl bg-[#F6F6F3] border text-[15px] text-[#0E0F10] placeholder:text-[#6D706E] transition-colors focus-sage';

  return (
    <section
      id="contact"
      className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-10 py-16 sm:py-22 border-t border-[rgba(14,15,16,0.11)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        {/* Left Column: Contact & Location Preview */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-8">
          <div>
            <p className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#4D4F4D] mb-4">
              Contact &amp; Location
            </p>
            <h2 className="display-section text-[#0E0F10]">
              Visit or reach White Oak Dental.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.6] text-[#4D4F4D] max-w-[46ch]">
              {CLINIC_DETAILS.demoNotice}. Contact details, clinic hours, and location coordinates
              shown below are sample demo information.
            </p>

            <dl className="mt-8 space-y-5 border-t border-[rgba(14,15,16,0.11)] pt-7">
              <div className="flex items-start gap-3.5">
                <Phone className="w-4 h-4 mt-1 shrink-0 text-[#4D4F4D]" aria-hidden="true" />
                <div>
                  <dt className="font-mono-label text-[11px] uppercase tracking-[0.1em] text-[#4D4F4D]">
                    Phone
                  </dt>
                  <dd className="mt-1 text-[15px] font-medium text-[#0E0F10] tabular-nums">
                    {CLINIC_DETAILS.phone}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MessageCircle className="w-4 h-4 mt-1 shrink-0 text-[#4D4F4D]" aria-hidden="true" />
                <div>
                  <dt className="font-mono-label text-[11px] uppercase tracking-[0.1em] text-[#4D4F4D]">
                    WhatsApp
                  </dt>
                  <dd className="mt-1 text-[15px] font-medium text-[#0E0F10] tabular-nums">
                    {CLINIC_DETAILS.whatsapp}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#4D4F4D]" aria-hidden="true" />
                <div>
                  <dt className="font-mono-label text-[11px] uppercase tracking-[0.1em] text-[#4D4F4D]">
                    Address
                  </dt>
                  <dd className="mt-1 text-[15px] font-medium text-[#0E0F10]">
                    {CLINIC_DETAILS.address}
                  </dd>
                  <dd className="text-[13px] text-[#4D4F4D]">{CLINIC_DETAILS.locality}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-4 h-4 mt-1 shrink-0 text-[#4D4F4D]" aria-hidden="true" />
                <div>
                  <dt className="font-mono-label text-[11px] uppercase tracking-[0.1em] text-[#4D4F4D]">
                    Clinic Hours
                  </dt>
                  <dd className="mt-1 text-[15px] font-medium text-[#0E0F10]">
                    {CLINIC_DETAILS.hours}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-7">
              <button
                type="button"
                onClick={onWhatsAppClick}
                className="inline-flex items-center justify-center gap-2.5 h-12 px-6 rounded-full border border-[rgba(14,15,16,0.22)] bg-white/70 text-[#0E0F10] text-[14px] font-normal whitespace-nowrap shadow-outline-btn hover:border-[#0E0F10] hover:bg-white transition-colors cursor-pointer focus-sage"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </button>
            </div>
          </div>

          <SimpleLineIllustration
            variant="map"
            label={CLINIC_DETAILS.mapLabel}
            caption={CLINIC_DETAILS.address}
            className="min-h-[210px]"
          />
        </div>

        {/* Right Column: 5-Field Appointment Request Form */}
        <div
          id="book-appointment"
          className="lg:col-span-7 rounded-[28px] bg-[#E3E5E3]/70 border border-[rgba(14,15,16,0.08)] p-6 sm:p-10 lg:p-12 flex flex-col justify-between scroll-mt-24"
        >
          <form onSubmit={handleSubmit} noValidate aria-label="Appointment request form">
            <div>
              <p className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#4D4F4D] mb-3">
                Appointment Request
              </p>
              <h3 className="display-subheading text-[#0E0F10]">
                Request a dental visit.
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.6] text-[#4D4F4D] max-w-[54ch]">
                Complete the five fields below. Submitting sends an appointment request for
                review—it does not automatically confirm a time slot.
              </p>
            </div>

            {submitError && (
              <div
                role="alert"
                className="mt-6 rounded-2xl bg-[#FBEAE8] border border-[#C44536]/35 px-4 py-3.5 flex items-start gap-3 text-[13px] text-[#7A1E15]"
              >
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                <div className="flex-1">
                  <p className="font-medium">{submitError}</p>
                </div>
              </div>
            )}

            {/* Hidden Honeypot Field */}
            <div
              aria-hidden="true"
              className="absolute -left-[9999px] w-px h-px overflow-hidden opacity-0 pointer-events-none"
            >
              <label htmlFor="clinic_website_ref">Leave this field empty</label>
              <input
                id="clinic_website_ref"
                name="clinic_website_ref"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={values.honeypot}
                onChange={(e) => handleFieldChange('honeypot', e.target.value)}
              />
            </div>

            {/* Strictly 5 Visible Fields */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-[13px] font-medium text-[#0E0F10] mb-2"
                >
                  Name <span className="text-[#4D4F4D]">*</span>
                </label>
                <input
                  ref={nameInputRef}
                  id="booking-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Full name"
                  value={values.name}
                  onChange={(e) => handleFieldChange('name', e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'booking-name-error' : undefined}
                  className={`${inputBaseClass} ${
                    errors.name
                      ? 'border-[#B42318]'
                      : 'border-[rgba(14,15,16,0.16)] hover:border-[rgba(14,15,16,0.34)]'
                  }`}
                />
                {errors.name && (
                  <p
                    id="booking-name-error"
                    className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#8F1D14]"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-phone"
                  className="block text-[13px] font-medium text-[#0E0F10] mb-2"
                >
                  Phone <span className="text-[#4D4F4D]">*</span>
                </label>
                <input
                  id="booking-phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="10-digit mobile or landline"
                  value={values.phone}
                  onChange={(e) => handleFieldChange('phone', e.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                  className={`${inputBaseClass} tabular-nums ${
                    errors.phone
                      ? 'border-[#B42318]'
                      : 'border-[rgba(14,15,16,0.16)] hover:border-[rgba(14,15,16,0.34)]'
                  }`}
                />
                {errors.phone && (
                  <p
                    id="booking-phone-error"
                    className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#8F1D14]"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.phone}</span>
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="booking-service"
                  className="block text-[13px] font-medium text-[#0E0F10] mb-2"
                >
                  Service <span className="text-[#4D4F4D]">*</span>
                </label>
                <select
                  id="booking-service"
                  name="service"
                  required
                  value={values.service}
                  onChange={(e) => handleFieldChange('service', e.target.value)}
                  aria-invalid={Boolean(errors.service)}
                  aria-describedby={errors.service ? 'booking-service-error' : undefined}
                  className={`${inputBaseClass} cursor-pointer ${
                    errors.service
                      ? 'border-[#B42318]'
                      : 'border-[rgba(14,15,16,0.16)] hover:border-[rgba(14,15,16,0.34)]'
                  }`}
                >
                  {DENTAL_SERVICES.map((service) => (
                    <option key={service.id} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p
                    id="booking-service-error"
                    className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#8F1D14]"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.service}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-date"
                  className="block text-[13px] font-medium text-[#0E0F10] mb-2"
                >
                  Preferred Date <span className="text-[#4D4F4D]">*</span>
                </label>
                <input
                  id="booking-date"
                  name="preferredDate"
                  type="date"
                  required
                  min={todayIso}
                  value={values.preferredDate}
                  onChange={(e) => handleFieldChange('preferredDate', e.target.value)}
                  aria-invalid={Boolean(errors.preferredDate)}
                  aria-describedby={errors.preferredDate ? 'booking-date-error' : undefined}
                  className={`${inputBaseClass} tabular-nums ${
                    errors.preferredDate
                      ? 'border-[#B42318]'
                      : 'border-[rgba(14,15,16,0.16)] hover:border-[rgba(14,15,16,0.34)]'
                  }`}
                />
                {errors.preferredDate && (
                  <p
                    id="booking-date-error"
                    className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#8F1D14]"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.preferredDate}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-time"
                  className="block text-[13px] font-medium text-[#0E0F10] mb-2"
                >
                  Preferred Time <span className="text-[#4D4F4D]">*</span>
                </label>
                <input
                  id="booking-time"
                  name="preferredTime"
                  type="time"
                  required
                  value={values.preferredTime}
                  onChange={(e) => handleFieldChange('preferredTime', e.target.value)}
                  aria-invalid={Boolean(errors.preferredTime)}
                  aria-describedby={errors.preferredTime ? 'booking-time-error' : undefined}
                  className={`${inputBaseClass} tabular-nums ${
                    errors.preferredTime
                      ? 'border-[#B42318]'
                      : 'border-[rgba(14,15,16,0.16)] hover:border-[rgba(14,15,16,0.34)]'
                  }`}
                />
                {errors.preferredTime && (
                  <p
                    id="booking-time-error"
                    className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#8F1D14]"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.preferredTime}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-[#A9CDBF] text-[#0E0F10] text-[14px] font-medium whitespace-nowrap hover:bg-[#96BFAF] disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer focus-sage"
              >
                <span>{isSubmitting ? 'Submitting Request...' : 'Submit Appointment Request'}</span>
                {!isSubmitting && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
              </button>

              <p className="text-[12px] leading-[1.45] text-[#4D4F4D] max-w-[34ch]">
                Requests are subject to dentist assessment and slot confirmation.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
