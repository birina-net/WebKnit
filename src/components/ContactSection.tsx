import { FormEvent, useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, Instagram, Loader2 } from 'lucide-react';

const SCOPE_OPTIONS = ['Flagship Website', 'App Development'] as const;

interface FormErrors {
  name?: string;
  email?: string;
  mobile?: string;
  brief?: string;
}

export function ContactSection() {
  const [selectedScope, setSelectedScope] = useState<string>(SCOPE_OPTIONS[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [company, setCompany] = useState('');
  const [brief, setBrief] = useState('');
  const [website, setWebsite] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid work email address.';
    }
    const trimmedMobile = mobile.trim();
    const mobileDigits = trimmedMobile.replace(/\D/g, '');
    if (
      !trimmedMobile ||
      !/^[+\d\s().-]+$/.test(trimmedMobile) ||
      mobileDigits.length < 7 ||
      mobileDigits.length > 15
    ) {
      nextErrors.mobile = 'Please enter a valid mobile number (7–15 digits).';
    }
    if (!brief.trim() || brief.trim().length < 15) {
      nextErrors.brief = 'Share at least a brief sentence on your goals and timeline.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          service: selectedScope,
          name: name.trim(),
          email: email.trim(),
          mobile: mobile.trim(),
          company: company.trim(),
          brief: brief.trim(),
          website,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string };

      if (!response.ok) {
        setSubmitError(
          data.error ||
            'Unable to send your brief right now. Please try again or email webknit.in@gmail.com.'
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setSubmitError(
        'Network error while sending your brief. Please check your connection or email webknit.in@gmail.com.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMobile('');
    setCompany('');
    setBrief('');
    setWebsite('');
    setErrors({});
    setSubmitError(null);
  };

  return (
    <section id="contact" className="border-b border-[#20454C] bg-[#041A1D] py-20 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Studio Intro */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="text-xs font-medium tracking-wide text-[#9DB5B9]">
                Start a Conversation
              </p>
              <h2
                className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F7F7] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Tell us what you are building next.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#9DB5B9]">
                Contact us using either the email or the form below:
              </p>
            </div>
          </div>

          {/* Right Interactive Brief Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#20454C] bg-[#071F22] p-6 sm:p-8">
              {submitted ? (
                <div className="py-6">
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#D4F56B]">
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    <span>Project Brief Received</span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-semibold text-[#F4F7F7]">
                    Thank you, {name.trim()}.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9DB5B9]">
                    We have logged your <span className="text-[#F4F7F7]">{selectedScope}</span>{' '}
                    inquiry and will follow up at{' '}
                    <span className="font-mono text-[#F4F7F7]">{email.trim()}</span> within 24
                    hours with proposed discovery call times.
                  </p>

                  <div className="mt-6 rounded-lg border border-[#20454C] bg-[#021517] p-4 text-xs text-[#9DB5B9]">
                    <div className="font-semibold text-[#F4F7F7]">Submitted Brief Summary</div>
                    <p className="mt-1.5 leading-relaxed">{brief.trim()}</p>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 inline-flex min-h-[44px] items-center rounded-lg border border-[#20454C] px-4 py-2 text-xs font-semibold text-[#F4F7F7] transition-colors hover:border-[#D4F56B] hover:text-[#D4F56B]"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Honeypot field to reduce automated spam */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="wk-website">Website</label>
                    <input
                      id="wk-website"
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  {/* Engagement Scope */}
                  <div>
                    <p className="text-sm font-medium text-[#F4F7F7]">
                      Use this contact form to tell us about your requirement.
                    </p>
                    <label className="mt-4 block text-xs font-semibold tracking-wide text-[#9DB5B9]">
                      Service You Need:
                    </label>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {SCOPE_OPTIONS.map((option) => {
                        const active = selectedScope === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setSelectedScope(option)}
                            className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4F56B] ${
                              active
                                ? 'border-[#D4F56B] bg-[#D4F56B] text-[#021517]'
                                : 'border-[#20454C] bg-[#021517] text-[#9DB5B9] hover:border-[#497B85] hover:text-[#F4F7F7]'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Name & Email */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="wk-name" className="block text-xs font-medium text-[#F4F7F7]">
                        Full Name *
                      </label>
                      <input
                        id="wk-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Elena Rostova"
                        className="mt-1.5 w-full rounded-lg border border-[#20454C] bg-[#021517] px-3.5 py-2.5 text-sm text-[#F4F7F7] placeholder:text-[#5E7C82] focus:border-[#D4F56B] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FCA5A5]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="wk-email" className="block text-xs font-medium text-[#F4F7F7]">
                        Work Email *
                      </label>
                      <input
                        id="wk-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="elena@company.com"
                        className="mt-1.5 w-full rounded-lg border border-[#20454C] bg-[#021517] px-3.5 py-2.5 text-sm text-[#F4F7F7] placeholder:text-[#5E7C82] focus:border-[#D4F56B] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FCA5A5]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Mobile & Company */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="wk-mobile" className="block text-xs font-medium text-[#F4F7F7]">
                        Mobile Number *
                      </label>
                      <input
                        id="wk-mobile"
                        type="tel"
                        autoComplete="tel"
                        required
                        value={mobile}
                        onChange={(e) => {
                          setMobile(e.target.value);
                          if (errors.mobile) setErrors((prev) => ({ ...prev, mobile: undefined }));
                        }}
                        placeholder="+91 98765 43210"
                        className="mt-1.5 w-full rounded-lg border border-[#20454C] bg-[#021517] px-3.5 py-2.5 text-sm text-[#F4F7F7] placeholder:text-[#5E7C82] focus:border-[#D4F56B] focus:outline-none"
                      />
                      {errors.mobile && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FCA5A5]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.mobile}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="wk-company" className="block text-xs font-medium text-[#F4F7F7]">
                        Company or Organization
                      </label>
                      <input
                        id="wk-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Aura Audio Inc."
                        className="mt-1.5 w-full rounded-lg border border-[#20454C] bg-[#021517] px-3.5 py-2.5 text-sm text-[#F4F7F7] placeholder:text-[#5E7C82] focus:border-[#D4F56B] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Brief */}
                  <div>
                    <label htmlFor="wk-brief" className="block text-xs font-medium text-[#F4F7F7]">
                      Project Scope &amp; Target Launch Window *
                    </label>
                    <textarea
                      id="wk-brief"
                      rows={4}
                      value={brief}
                      onChange={(e) => {
                        setBrief(e.target.value);
                        if (errors.brief) setErrors((prev) => ({ ...prev, brief: undefined }));
                      }}
                      placeholder="Share your current stack, key goals, and desired launch quarter..."
                      className="mt-1.5 w-full rounded-lg border border-[#20454C] bg-[#021517] px-3.5 py-2.5 text-sm text-[#F4F7F7] placeholder:text-[#5E7C82] focus:border-[#D4F56B] focus:outline-none"
                    />
                    {errors.brief && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FCA5A5]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.brief}</span>
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-lg border border-[#7F1D1D] bg-[#2A0E12] px-4 py-3 text-xs leading-relaxed text-[#FCA5A5]"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <span className="text-xs text-[#9DB5B9]">
                      NDA available prior to technical discovery.
                    </span>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#D4F56B] px-6 py-2.5 text-sm font-semibold text-[#021517] transition-colors hover:bg-[#E1FA8A] disabled:cursor-not-allowed disabled:opacity-70 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4F56B]"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Sending Brief...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Project Brief</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Direct Studio Details below Contact Form */}
            <div className="mt-10 space-y-6 border-t border-[#20454C] pt-8 text-sm">
              <div>
                <div className="text-xs font-medium text-[#9DB5B9]">Direct Studio Desk</div>
                <div className="mt-1.5 flex flex-wrap items-center gap-4">
                  <a
                    href="mailto:webknit.in@gmail.com"
                    className="inline-block font-display text-lg font-medium text-[#F4F7F7] transition-colors hover:text-[#D4F56B]"
                  >
                    webknit.in@gmail.com
                  </a>
                  <a
                    href="https://www.instagram.com/web.knit"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow Web Knit on Instagram"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#20454C] bg-[#071F22] px-3 py-1.5 text-xs font-medium text-[#F4F7F7] transition-colors hover:border-[#D4F56B] hover:text-[#D4F56B] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4F56B]"
                  >
                    <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Insta</span>
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 border-t border-[#20454C]/60 pt-6 sm:grid-cols-2">
                <div>
                  <div className="text-xs font-medium text-[#9DB5B9]">Guwahati Studio</div>
                  <div className="mt-1 text-sm text-[#F4F7F7]">GS Road, Assam</div>
                </div>
                <div>
                  <div className="text-xs font-medium text-[#9DB5B9]">Dubai Studio</div>
                  <div className="mt-1 text-sm text-[#F4F7F7]">Business Bay, UAE</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
