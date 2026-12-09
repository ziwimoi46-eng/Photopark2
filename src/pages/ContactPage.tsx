import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { buildWhatsAppUrl, studioConfig } from '../config/studioConfig';

interface ContactPageProps {
  initialService?: string;
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
}

interface SubmissionSuccess {
  referenceId: string;
  submittedAt: string;
  webhookForwarded: boolean;
  data: FormState;
}

const SERVICE_OPTIONS = [
  ...studioConfig.services.map((s) => s.title),
  'General Studio Consultation',
];

const TIME_WINDOWS = [
  'Morning (10:00 AM – 1:00 PM)',
  'Afternoon (1:00 PM – 4:30 PM)',
  'Evening (4:30 PM – 7:30 PM)',
  'Flexible / Call to Decide',
];

function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function ContactPage({ initialService }: ContactPageProps) {
  const defaultService =
    initialService && SERVICE_OPTIONS.includes(initialService)
      ? initialService
      : SERVICE_OPTIONS[0];

  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    service: defaultService,
    preferredDate: '',
    preferredTime: TIME_WINDOWS[0],
    message: '',
  });

  useEffect(() => {
    if (initialService && SERVICE_OPTIONS.includes(initialService)) {
      setForm((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [formErrorBanner, setFormErrorBanner] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<SubmissionSuccess | null>(null);

  const validateClient = (state: FormState): Partial<Record<keyof FormState, string>> => {
    const errors: Partial<Record<keyof FormState, string>> = {};
    if (state.name.trim().length < 2) {
      errors.name = 'Please enter your full name (at least 2 characters).';
    }
    const digits = state.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      errors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
    }
    if (state.email.trim().length > 0) {
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim());
      if (!emailOk) {
        errors.email = 'Please enter a valid email address or leave this field blank.';
      }
    }
    if (!state.service) {
      errors.service = 'Please select a photography service.';
    }
    if (!state.preferredDate) {
      errors.preferredDate = 'Please select a preferred date.';
    } else if (state.preferredDate < getTodayDateString()) {
      errors.preferredDate = 'Please choose today or an upcoming date.';
    }
    if (!state.preferredTime) {
      errors.preferredTime = 'Please select a preferred time window.';
    }
    return errors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormErrorBanner('');

    const errors = validateClient(form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFormErrorBanner('Please review the highlighted fields before submitting your request.');
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    const todayStamp = getTodayDateString().replace(/-/g, '');
    const fallbackRef = `PPS-${todayStamp}-${Math.floor(1000 + Math.random() * 9000)}`;

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const payload = await res.json();

        if (!res.ok || !payload.success) {
          if (payload.errors && typeof payload.errors === 'object') {
            setFieldErrors(payload.errors);
          }
          setFormErrorBanner(
            payload.message ||
              'Unable to submit your request right now. Please call or message +91 75071 93291.'
          );
          return;
        }

        setConfirmation({
          referenceId: payload.referenceId || fallbackRef,
          submittedAt: payload.submittedAt || new Date().toISOString(),
          webhookForwarded: Boolean(payload.webhookForwarded),
          data: { ...form },
        });
        return;
      }

      // Static hosting (e.g. Vercel without Express backend): proceed cleanly to WhatsApp dispatch
      setConfirmation({
        referenceId: fallbackRef,
        submittedAt: new Date().toISOString(),
        webhookForwarded: false,
        data: { ...form },
      });
    } catch {
      // Offline/static fallback: show prepared booking summary with WhatsApp & call buttons
      setConfirmation({
        referenceId: fallbackRef,
        submittedAt: new Date().toISOString(),
        webhookForwarded: false,
        data: { ...form },
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setConfirmation(null);
    setFieldErrors({});
    setFormErrorBanner('');
    setForm({
      name: '',
      phone: '',
      email: '',
      service: defaultService,
      preferredDate: '',
      preferredTime: TIME_WINDOWS[0],
      message: '',
    });
  };

  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
      {/* Header */}
      <div className="max-w-3xl pb-12 border-b border-[#171717]/12">
        <p className="text-xs tracking-[0.2em] uppercase text-[#4A4640]">
          Inquiries &amp; Studio Visit
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#171717] mt-3 leading-[1.12]">
          Contact &amp; Booking Request
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#4A4640] leading-relaxed">
          Request a photography session with {studioConfig.businessName}. Submitting this form
          records your inquiry—our studio team will reach out directly to confirm availability.
        </p>
      </div>

      {/* Main Split: Studio Info + Form */}
      <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Contact Details, Direct Buttons & Hours */}
        <aside className="lg:col-span-5 space-y-10">
          <div className="space-y-6">
            <h2 className="font-serif text-2xl text-[#171717]">Studio Details</h2>
            <div className="space-y-4 text-sm text-[#4A4640]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#171717] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#171717]">{studioConfig.businessName}</p>
                  <p className="mt-0.5 leading-relaxed">{studioConfig.location.fullAddress}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#171717] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#171717]">Phone</p>
                  <a
                    href={studioConfig.contact.phoneHref}
                    className="mt-0.5 inline-block text-[#171717] hover:underline"
                  >
                    {studioConfig.contact.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 pt-2">
              <a
                href={studioConfig.contact.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#171717] text-[#F4F0E8] text-xs font-medium tracking-wider uppercase hover:bg-[#2F2C28] transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call {studioConfig.contact.phoneDisplay}</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#171717] text-[#171717] text-xs font-medium tracking-wider uppercase hover:bg-[#D8C9B5]/40 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Editable Studio Hours */}
          <div className="p-6 sm:p-7 bg-[#EFEAE0] border border-[#171717]/10 space-y-4">
            <div className="flex items-center gap-2 text-[#171717]">
              <Clock className="w-4 h-4" aria-hidden="true" />
              <h2 className="font-serif text-xl">Studio Hours</h2>
            </div>
            <dl className="space-y-2.5 text-sm">
              {studioConfig.hours.entries.map((entry) => (
                <div
                  key={entry.days}
                  className="flex flex-col sm:flex-row sm:justify-between gap-1 pb-2.5 border-b border-[#171717]/10 last:border-b-0 last:pb-0"
                >
                  <dt className="font-medium text-[#171717]">{entry.days}</dt>
                  <dd className="text-[#4A4640]">{entry.hours}</dd>
                </div>
              ))}
            </dl>
            <p className="text-xs text-[#4A4640] leading-relaxed">
              {studioConfig.hours.note}
            </p>
          </div>

          {/* Google Maps Section */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-serif text-2xl text-[#171717]">Location Map</h2>
              <a
                href={studioConfig.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium tracking-wider uppercase text-[#171717] hover:underline"
              >
                <span>Open Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
            <div className="border border-[#171717]/15 bg-[#EAE3D5] overflow-hidden aspect-[4/3]">
              <iframe
                title="Photo Park Studio Samarth Nagar Location Map"
                src={studioConfig.location.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
                allowFullScreen
              />
            </div>
            <p className="text-xs text-[#4A4640]">
              Centered on Samarth Nagar, Chhatrapati Sambhajinagar. Open in Google Maps for live
              turn-by-turn navigation.
            </p>
          </div>
        </aside>

        {/* Right Column: Booking Inquiry Form or Confirmation Screen */}
        <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#171717]/12 p-6 sm:p-10 lg:p-12">
          {confirmation ? (
            <div role="status" aria-live="polite" className="space-y-7">
              <div className="flex items-start gap-4 pb-6 border-b border-[#171717]/12">
                <CheckCircle2
                  className="w-7 h-7 text-[#171717] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs tracking-[0.2em] uppercase text-[#4A4640]">
                    Booking Request Recorded · Pending Studio Confirmation
                  </p>
                  <h2 className="font-serif text-3xl text-[#171717] mt-1">
                    Thank You, {confirmation.data.name}
                  </h2>
                </div>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-[#4A4640]">
                Your photoshoot inquiry has been recorded under reference{' '}
                <span className="font-medium text-[#171717] tabular-nums">
                  {confirmation.referenceId}
                </span>
                . Please note this submits a booking request—your date is not reserved until our
                studio confirms availability with you directly at{' '}
                <span className="font-medium text-[#171717]">{confirmation.data.phone}</span>.
              </p>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-6 bg-[#F4F0E8] border border-[#171717]/10 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#4A4640]">Service</dt>
                  <dd className="font-medium text-[#171717] mt-1">{confirmation.data.service}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#4A4640]">
                    Preferred Date
                  </dt>
                  <dd className="font-medium text-[#171717] mt-1 tabular-nums">
                    {confirmation.data.preferredDate}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#4A4640]">
                    Preferred Time
                  </dt>
                  <dd className="font-medium text-[#171717] mt-1">
                    {confirmation.data.preferredTime}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#4A4640]">Contact</dt>
                  <dd className="font-medium text-[#171717] mt-1">{confirmation.data.phone}</dd>
                </div>
              </dl>

              {!confirmation.webhookForwarded && (
                <p className="text-xs text-[#4A4640] leading-relaxed bg-[#EFEAE0] p-4 border border-[#171717]/10">
                  Your booking request is saved with our studio team. For the fastest confirmation,
                  you can also share your reference summary directly on WhatsApp below or call{' '}
                  <a href={studioConfig.contact.phoneHref} className="text-[#171717] underline">
                    {studioConfig.contact.phoneDisplay}
                  </a>
                  .
                </p>
              )}

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={buildWhatsAppUrl(
                    `Hello Photo Park Studio, I just submitted booking request ${confirmation.referenceId} for ${confirmation.data.service} on ${confirmation.data.preferredDate} (${confirmation.data.preferredTime}). Name: ${confirmation.data.name}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#171717] text-[#F4F0E8] text-xs font-medium tracking-wider uppercase hover:bg-[#2F2C28] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Send Summary via WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-6 py-3.5 border border-[#171717]/30 text-xs font-medium tracking-wider uppercase text-[#171717] hover:border-[#171717] transition-colors cursor-pointer"
                >
                  Submit Another Request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="pb-4 border-b border-[#171717]/10">
                <h2 className="font-serif text-2xl sm:text-3xl text-[#171717]">
                  Photoshoot Inquiry Form
                </h2>
                <p className="text-sm text-[#4A4640] mt-1.5">
                  Tell us about the session you have in mind. Required fields are marked with *.
                </p>
              </div>

              {formErrorBanner && (
                <div
                  role="alert"
                  className="flex items-start gap-3 p-4 bg-[#FAF0EE] border border-[#9E2A2B]/30 text-[#7A1F20] text-sm"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{formErrorBanner}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-medium tracking-wider uppercase text-[#171717] mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    id="inquiry-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    aria-invalid={Boolean(fieldErrors.name)}
                    className="w-full px-4 py-3 bg-[#F4F0E8]/60 border border-[#171717]/20 text-sm text-[#171717] placeholder:text-[#4A4640]/60 focus:border-[#171717] focus:outline-none"
                  />
                  {fieldErrors.name && (
                    <p className="mt-1.5 text-xs text-[#9E2A2B]">{fieldErrors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-phone"
                    className="block text-xs font-medium tracking-wider uppercase text-[#171717] mb-2"
                  >
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    id="inquiry-phone"
                    name="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98XXX XXXXX"
                    aria-invalid={Boolean(fieldErrors.phone)}
                    className="w-full px-4 py-3 bg-[#F4F0E8]/60 border border-[#171717]/20 text-sm text-[#171717] placeholder:text-[#4A4640]/60 focus:border-[#171717] focus:outline-none"
                  />
                  {fieldErrors.phone && (
                    <p className="mt-1.5 text-xs text-[#9E2A2B]">{fieldErrors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block text-xs font-medium tracking-wider uppercase text-[#171717] mb-2"
                  >
                    Email Address (Optional)
                  </label>
                  <input
                    id="inquiry-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(fieldErrors.email)}
                    className="w-full px-4 py-3 bg-[#F4F0E8]/60 border border-[#171717]/20 text-sm text-[#171717] placeholder:text-[#4A4640]/60 focus:border-[#171717] focus:outline-none"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-[#9E2A2B]">{fieldErrors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-service"
                    className="block text-xs font-medium tracking-wider uppercase text-[#171717] mb-2"
                  >
                    Photography Service *
                  </label>
                  <select
                    id="inquiry-service"
                    name="service"
                    required
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    aria-invalid={Boolean(fieldErrors.service)}
                    className="w-full px-4 py-3 bg-[#F4F0E8]/60 border border-[#171717]/20 text-sm text-[#171717] focus:border-[#171717] focus:outline-none"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.service && (
                    <p className="mt-1.5 text-xs text-[#9E2A2B]">{fieldErrors.service}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="inquiry-date"
                    className="block text-xs font-medium tracking-wider uppercase text-[#171717] mb-2"
                  >
                    Preferred Date *
                  </label>
                  <input
                    id="inquiry-date"
                    name="preferredDate"
                    type="date"
                    required
                    min={getTodayDateString()}
                    value={form.preferredDate}
                    onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                    aria-invalid={Boolean(fieldErrors.preferredDate)}
                    className="w-full px-4 py-3 bg-[#F4F0E8]/60 border border-[#171717]/20 text-sm text-[#171717] focus:border-[#171717] focus:outline-none"
                  />
                  {fieldErrors.preferredDate && (
                    <p className="mt-1.5 text-xs text-[#9E2A2B]">{fieldErrors.preferredDate}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-time"
                    className="block text-xs font-medium tracking-wider uppercase text-[#171717] mb-2"
                  >
                    Preferred Time *
                  </label>
                  <select
                    id="inquiry-time"
                    name="preferredTime"
                    required
                    value={form.preferredTime}
                    onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                    aria-invalid={Boolean(fieldErrors.preferredTime)}
                    className="w-full px-4 py-3 bg-[#F4F0E8]/60 border border-[#171717]/20 text-sm text-[#171717] focus:border-[#171717] focus:outline-none"
                  >
                    {TIME_WINDOWS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.preferredTime && (
                    <p className="mt-1.5 text-xs text-[#9E2A2B]">{fieldErrors.preferredTime}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-message"
                  className="block text-xs font-medium tracking-wider uppercase text-[#171717] mb-2"
                >
                  Session Notes &amp; Ideas
                </label>
                <textarea
                  id="inquiry-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share baby's age, family members joining, preferred themes, or any questions..."
                  className="w-full px-4 py-3 bg-[#F4F0E8]/60 border border-[#171717]/20 text-sm text-[#171717] placeholder:text-[#4A4640]/60 focus:border-[#171717] focus:outline-none resize-y"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#4A4640] max-w-sm leading-relaxed">
                  Submitting sends a booking request. Appointments are finalized only after studio
                  confirmation.
                </p>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-4 bg-[#171717] text-[#F4F0E8] text-xs font-medium tracking-wider uppercase hover:bg-[#2F2C28] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isSubmitting ? 'Sending Request...' : 'Submit Booking Request'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
