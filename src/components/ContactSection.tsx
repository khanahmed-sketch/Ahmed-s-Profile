import React, { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  buildMailtoHref,
  formatInquiryClipboardText,
  validateContactForm,
  type ContactFormValues,
} from '../utils/portfolioLogic';
import { Reveal } from './Reveal';

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [submitState, setSubmitState] = useState<'idle' | 'error' | 'prepared'>('idle');
  const [preparedMailto, setPreparedMailto] = useState<string>('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const handleChange = (field: keyof ContactFormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitState !== 'idle') {
      setSubmitState('idle');
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(values);

    if (!validation.isValid) {
      setErrors(validation.errors);
      setSubmitState('error');
      return;
    }

    setErrors({});
    setPreparedMailto(buildMailtoHref(PROFILE.email, values));
    setSubmitState('prepared');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formatInquiryClipboardText(values));
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      setCopiedDraft(false);
    }
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmitState('idle');
    setPreparedMailto('');
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-xs font-medium tracking-wider text-cyan-400">
              05. Contact
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl text-balance">
              Let&apos;s connect and build something meaningful
            </h2>
            <p className="mt-3 text-base text-slate-400">
              Open to software engineering internships, collaborative projects, and learning
              opportunities in Java, Web Development, and AI.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Direct Details & Links */}
          <Reveal className="lg:col-span-5" direction="left">
            <div className="glass-surface flex flex-col justify-between rounded-2xl p-6 sm:p-7">
              <div>
                <h3 className="font-display text-xl font-semibold text-slate-100">
                  Direct Channels
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Reach out directly via email or connect through GitHub and LinkedIn.
                </p>

                <div className="mt-6 space-y-4">
                  <div className="rounded-xl border border-slate-800/80 bg-[#0B101E]/75 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <Mail className="h-5 w-5 shrink-0 text-cyan-400" aria-hidden="true" />
                        <div className="min-w-0">
                          <p className="text-xs text-slate-400">Email</p>
                          <a
                            href={`mailto:${PROFILE.email}`}
                            className="block truncate text-sm font-medium text-slate-100 hover:text-cyan-300"
                          >
                            {PROFILE.email}
                          </a>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/70 px-3 text-xs font-medium text-slate-200 hover:border-cyan-400/50 hover:text-white"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-800/80 bg-[#0B101E]/75 p-4">
                    <div className="flex items-center gap-3">
                      <MapPin className="h-5 w-5 shrink-0 text-blue-400" aria-hidden="true" />
                      <div>
                        <p className="text-xs text-slate-400">Location &amp; University</p>
                        <p className="text-sm font-medium text-slate-100">
                          {PROFILE.university}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-slate-800/80 pt-6">
                <p className="text-xs font-medium text-slate-400">Developer Profiles</p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-4 py-2 text-sm font-medium text-slate-100 hover:border-cyan-400/50 hover:text-white whitespace-nowrap shrink-0 transition-colors"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-4 py-2 text-sm font-medium text-slate-100 hover:border-blue-400/60 hover:text-white whitespace-nowrap shrink-0 transition-colors"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Validated Honest Contact Form */}
          <Reveal className="lg:col-span-7" delayMs={80}>
            <div className="glass-surface rounded-2xl p-6 sm:p-7">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {submitState === 'error' && (
                  <div
                    role="alert"
                    data-testid="contact-error-banner"
                    className="flex items-start gap-3 rounded-xl border border-rose-500/40 bg-rose-950/35 p-4 text-sm text-rose-200"
                  >
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" aria-hidden="true" />
                    <div>
                      <p className="font-semibold">Please review the highlighted fields</p>
                      <p className="mt-0.5 text-xs text-rose-200/80">
                        Complete all required details accurately before preparing your message.
                      </p>
                    </div>
                  </div>
                )}

                {submitState === 'prepared' && (
                  <div
                    role="status"
                    data-testid="contact-prepared-banner"
                    className="rounded-xl border border-cyan-400/35 bg-cyan-950/30 p-4 text-sm text-slate-100"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400"
                        aria-hidden="true"
                      />
                      <div className="flex-1">
                        <p className="font-semibold text-cyan-200">
                          Message validated and ready to send
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-300">
                          No live backend mail server is configured on this static site, so your
                          inquiry has not been transmitted automatically. Open your email client
                          below to send it directly, or copy the formatted message.
                        </p>
                        <div className="mt-3 flex flex-wrap items-center gap-3">
                          <a
                            href={preparedMailto}
                            className="inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-500"
                          >
                            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Open in Email App</span>
                          </a>
                          <button
                            type="button"
                            onClick={handleCopyMessage}
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/80 px-3.5 py-2 text-xs font-semibold text-slate-100 hover:border-cyan-400/50"
                          >
                            {copiedDraft ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                                <span>Copied Message</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Copy Message</span>
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={handleReset}
                            className="min-h-[38px] px-2 text-xs font-medium text-slate-400 hover:text-slate-200"
                          >
                            Clear Form
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={`mt-2 w-full rounded-xl border bg-[#0B101E]/90 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                        errors.name
                          ? 'border-rose-500/70 focus:ring-rose-500/40'
                          : 'border-slate-800 focus:border-blue-500 focus:ring-blue-500/30'
                      }`}
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="mt-1.5 text-xs text-rose-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={`mt-2 w-full rounded-xl border bg-[#0B101E]/90 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                        errors.email
                          ? 'border-rose-500/70 focus:ring-rose-500/40'
                          : 'border-slate-800 focus:border-blue-500 focus:ring-blue-500/30'
                      }`}
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="mt-1.5 text-xs text-rose-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={values.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    placeholder="Project collaboration, internship, or inquiry"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    className={`mt-2 w-full rounded-xl border bg-[#0B101E]/90 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                      errors.subject
                        ? 'border-rose-500/70 focus:ring-rose-500/40'
                        : 'border-slate-800 focus:border-blue-500 focus:ring-blue-500/30'
                    }`}
                  />
                  {errors.subject && (
                    <p id="contact-subject-error" className="mt-1.5 text-xs text-rose-400">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Share a bit about what you are building or how we can connect..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className={`mt-2 w-full resize-y rounded-xl border bg-[#0B101E]/90 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                      errors.message
                        ? 'border-rose-500/70 focus:ring-rose-500/40'
                        : 'border-slate-800 focus:border-blue-500 focus:ring-blue-500/30'
                    }`}
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-1.5 text-xs text-rose-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="text-xs text-slate-400">
                    Validates input and prepares an email draft directly to {PROFILE.email}.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white hover:from-blue-500 hover:to-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 whitespace-nowrap shrink-0 transition-colors"
                  >
                    <span>Send Message</span>
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
