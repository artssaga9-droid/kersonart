import { AlertCircle, CheckCircle2, Clock, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import {
  BUSINESS_INFO,
  ServiceOffering,
  getPhoneLink,
  getWhatsAppLink,
} from '../data/workshopData';

interface ContactSectionProps {
  services: ServiceOffering[];
  preselectedService: string;
  preselectedNote: string;
}

interface FormState {
  name: string;
  phone: string;
  service: string;
  details: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  service?: string;
  details?: string;
}

export function ContactSection({
  services,
  preselectedService,
  preselectedNote,
}: ContactSectionProps) {
  const activeServices = services.filter((s) => s.active);

  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    service: preselectedService || activeServices[0]?.name || 'Vehicle Stickers',
    details: preselectedNote || '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedQuote, setSubmittedQuote] = useState<FormState | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({
        ...prev,
        service: preselectedService,
        details: preselectedNote ? preselectedNote : prev.details,
      }));
      setSubmittedQuote(null);
    }
  }, [preselectedService, preselectedNote]);

  const validate = (data: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (data.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name or business name.';
    }
    const cleanDigits = data.phone.replace(/[\s\-+()]/g, '');
    if (cleanDigits.length < 9 || cleanDigits.length > 15 || !/^\d+$/.test(cleanDigits)) {
      nextErrors.phone = 'Enter a valid Sri Lankan or WhatsApp phone number (e.g. 0779706616).';
    }
    if (!data.service) {
      nextErrors.service = 'Please select a service offering.';
    }
    if (data.details.trim().length < 8) {
      nextErrors.details =
        'Please share brief dimensions, quantity, or project details (at least 8 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedQuote({ ...form });
  };

  const buildWhatsAppQuoteText = (quote: FormState) => {
    return [
      `Hello Kerson Art, I would like to request a quote:`,
      `Name: ${quote.name}`,
      `Phone: ${quote.phone}`,
      `Service: ${quote.service}`,
      `Project Details: ${quote.details}`,
    ].join('\n');
  };

  return (
    <section id="contact" className="bg-[#0A0A0A] py-20 text-white lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Direct Contact Channels */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-sm font-semibold text-[#FF7A33]">Contact &amp; Quotations</p>
              <h2
                className="font-display mt-2 font-extrabold tracking-tight text-white text-balance"
                style={{ fontSize: 'clamp(1.85rem, 3vw, 2.75rem)', lineHeight: 1.12 }}
              >
                Start your sticker or printing project today.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-neutral-300">
                Call directly, send artwork dimensions via WhatsApp, or submit the quotation form
                with your requirements. We respond promptly to businesses and individuals across
                Pesalai and Mannar District.
              </p>

              {/* Direct Action Buttons */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col">
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md bg-[#FF5500] px-5 py-3 text-sm font-semibold text-neutral-950 transition-colors hover:bg-[#ff6a1f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Message on WhatsApp (+94779706616)</span>
                </a>

                <a
                  href={getPhoneLink()}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md border border-neutral-700 bg-neutral-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-neutral-500 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Phone className="h-4 w-4 text-[#FF5500]" aria-hidden="true" />
                  <span className="font-mono tabular-nums">Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Workshop Location & Hours Metadata */}
            <div className="mt-10 space-y-4 border-t border-neutral-800 pt-8 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5500]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">Workshop Location</p>
                  <p className="mt-0.5 text-neutral-400">{BUSINESS_INFO.locationFull}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5500]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">Workshop Hours</p>
                  <p className="mt-0.5 text-neutral-400">{BUSINESS_INFO.hours}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Quotation Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-neutral-800 bg-[#141414] p-6 sm:p-8">
              {submittedQuote ? (
                <div className="py-4" role="status" aria-live="polite">
                  <div className="flex items-center gap-3 text-emerald-400">
                    <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                    <span className="text-sm font-semibold">Quotation Request Ready</span>
                  </div>

                  <h3 className="font-display mt-3 text-2xl font-bold text-white">
                    Thank you, {submittedQuote.name}.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                    Your inquiry for <strong className="text-white">{submittedQuote.service}</strong>{' '}
                    has been recorded. For the fastest reply from our Pesalai workshop, send these
                    pre-filled details directly to our WhatsApp desk or call{' '}
                    <a
                      href={getPhoneLink()}
                      className="font-mono font-semibold text-[#FF7A33] underline"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                    .
                  </p>

                  <div className="mt-6 rounded-lg border border-neutral-800 bg-neutral-950 p-4 text-sm">
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <div>
                        <span className="text-xs text-neutral-500">Contact Number</span>
                        <p className="font-mono tabular-nums text-white">{submittedQuote.phone}</p>
                      </div>
                      <div>
                        <span className="text-xs text-neutral-500">Selected Offering</span>
                        <p className="text-white">{submittedQuote.service}</p>
                      </div>
                    </div>
                    <div className="mt-3 border-t border-neutral-800 pt-3">
                      <span className="text-xs text-neutral-500">Project Brief</span>
                      <p className="mt-1 text-neutral-300">{submittedQuote.details}</p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={getWhatsAppLink(buildWhatsAppQuoteText(submittedQuote))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#FF5500] px-5 py-2.5 text-sm font-semibold text-neutral-950 transition-colors hover:bg-[#ff6a1f]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send via WhatsApp Now</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedQuote(null);
                        setForm((prev) => ({ ...prev, details: '' }));
                      }}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-neutral-700 px-4 py-2.5 text-sm font-medium text-neutral-200 transition-colors hover:border-neutral-500 hover:text-white cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="border-b border-neutral-800 pb-4">
                    <h3 className="font-display text-xl font-bold text-white">
                      Request a Quotation
                    </h3>
                    <p className="mt-1 text-sm text-neutral-400">
                      Tell us what you need printed or cut and we will confirm pricing and turnaround.
                    </p>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="quote-name" className="block text-sm font-medium text-neutral-200">
                        Your Name or Business
                      </label>
                      <input
                        id="quote-name"
                        type="text"
                        required
                        placeholder="e.g. Anton / Pesalai Motors"
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        className={`mt-1.5 w-full rounded-md border bg-neutral-950 px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:outline-none ${
                          errors.name
                            ? 'border-red-500 focus:border-red-400'
                            : 'border-neutral-700 focus:border-[#FF5500]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="quote-phone" className="block text-sm font-medium text-neutral-200">
                        Phone / WhatsApp Number
                      </label>
                      <input
                        id="quote-phone"
                        type="tel"
                        required
                        placeholder="e.g. 0779706616"
                        value={form.phone}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, phone: e.target.value }));
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        className={`mt-1.5 w-full rounded-md border bg-neutral-950 px-3.5 py-2.5 text-sm font-mono tabular-nums text-white placeholder:font-sans placeholder:text-neutral-500 focus:outline-none ${
                          errors.phone
                            ? 'border-red-500 focus:border-red-400'
                            : 'border-neutral-700 focus:border-[#FF5500]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-5">
                    <label htmlFor="quote-service" className="block text-sm font-medium text-neutral-200">
                      Service Offering
                    </label>
                    <select
                      id="quote-service"
                      value={form.service}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, service: e.target.value }));
                        if (errors.service) setErrors((prev) => ({ ...prev, service: undefined }));
                      }}
                      className="mt-1.5 w-full rounded-md border border-neutral-700 bg-neutral-950 px-3.5 py-2.5 text-sm text-white focus:border-[#FF5500] focus:outline-none"
                    >
                      {activeServices.map((s) => (
                        <option key={s.id} value={s.name}>
                          {s.name} ({s.category})
                        </option>
                      ))}
                      <option value="Custom Multi-Service Package">
                        Custom Multi-Service Package
                      </option>
                    </select>
                  </div>

                  <div className="mt-5">
                    <label htmlFor="quote-details" className="block text-sm font-medium text-neutral-200">
                      Dimensions, Quantity &amp; Project Notes
                    </label>
                    <textarea
                      id="quote-details"
                      rows={4}
                      required
                      placeholder="Describe size (e.g. 6ft x 3ft banner or 100 die-cut labels), colors, vehicle model, or text needed..."
                      value={form.details}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, details: e.target.value }));
                        if (errors.details) setErrors((prev) => ({ ...prev, details: undefined }));
                      }}
                      aria-invalid={Boolean(errors.details)}
                      className={`mt-1.5 w-full rounded-md border bg-neutral-950 px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:outline-none ${
                        errors.details
                          ? 'border-red-500 focus:border-red-400'
                          : 'border-neutral-700 focus:border-[#FF5500]'
                      }`}
                    />
                    {errors.details && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.details}</span>
                      </p>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <p className="text-xs text-neutral-400">
                      No obligation · Direct workshop quote from Pesalai
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#FF5500] px-6 py-3 text-sm font-semibold text-neutral-950 whitespace-nowrap shrink-0 transition-colors hover:bg-[#ff6a1f] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500] cursor-pointer"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Submit Quote Request</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
