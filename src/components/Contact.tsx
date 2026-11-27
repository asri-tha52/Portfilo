import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import confetti from 'canvas-confetti';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Copy,
  ExternalLink,
  MessageSquare,
  AlertCircle,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetCodeIcon, CodeChefIcon } from './SocialIcons';

export const Contact: React.FC = () => {
  const { personal, socials, contactConfig } = PORTFOLIO_DATA;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitError, setSubmitError] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMode, setSubmitMode] = useState<'none' | 'api' | 'mailto'>('none');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errs.name = 'Please provide your full name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      errs.email = 'Please provide a valid email address.';
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      errs.subject = 'Please specify a subject (at least 3 characters).';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errs.message = 'Please provide a message with at least 10 characters.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const buildMailtoUrl = () =>
    `mailto:${personal.email}?subject=${encodeURIComponent(
      formData.subject.trim() || 'Portfolio Inquiry'
    )}&body=${encodeURIComponent(
      `Hi Asritha,\n\nName: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\nMessage:\n${formData.message.trim()}`
    )}`;

  const openMailto = () => {
    window.location.href = buildMailtoUrl();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    const endpoint = contactConfig.endpoint;

    // If a live form endpoint (e.g., Formspree / Web3Forms) is configured, POST directly
    if (endpoint) {
      setIsSubmitting(true);
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: formData.name.trim(),
            email: formData.email.trim(),
            subject: formData.subject.trim(),
            message: formData.message.trim(),
          }),
        });

        if (!res.ok) {
          throw new Error(`Submission returned HTTP ${res.status}`);
        }

        setSubmitMode('api');
        try {
          confetti({
            particleCount: 90,
            spread: 70,
            origin: { y: 0.7 },
            colors: ['#2563eb', '#7c3aed', '#0284c7', '#059669'],
          });
        } catch {
          // ignore animation failures
        }
      } catch {
        setSubmitError(
          'Unable to reach the configured email service right now. Please use "Open in Mail App" or copy the email address.'
        );
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    // No external form API configured: honestly hand off to user's mail client without faking server delivery
    openMailto();
    setSubmitMode('mailto');
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="contact" className="py-14 sm:py-16 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-blue-500/10 dark:bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-white/5 border border-blue-200 dark:border-blue-500/30 text-blue-700 dark:text-blue-400 text-[11px] font-mono mb-3 shadow-sm">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>LET'S CONNECT</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3">
            Let's Build Something Intelligent.
          </h2>
          <p className="max-w-2xl text-slate-600 dark:text-slate-300 text-xs sm:text-sm">
            Have an exciting idea, a project opportunity, or a technical discussion in mind? I'd love to connect.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
          {/* Left Column: Direct Contact Info & Verified Socials (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 shadow-lg shadow-slate-900/5 dark:shadow-none space-y-4">
              <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                Direct Contact Information
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Reach out directly via email, phone, or connect on my engineering profiles.
              </p>

              {/* Email Card with Copy Button */}
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1.5 font-bold">
                    <Mail className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                    <span>EMAIL ADDRESS</span>
                  </span>
                  <button
                    onClick={copyEmail}
                    type="button"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
                  >
                    {copiedEmail ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span className="text-emerald-600 dark:text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <a
                  href={`mailto:${personal.email}`}
                  className="font-heading font-bold text-sm text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors block truncate"
                >
                  {personal.email}
                </a>
              </div>

              {/* Phone Card */}
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 space-y-1.5">
                <div className="flex items-center text-[11px] font-mono text-slate-500 dark:text-slate-400 gap-1.5 font-bold">
                  <Phone className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>PHONE NUMBER</span>
                </div>
                <a
                  href={`tel:${personal.phone}`}
                  className="font-heading font-bold text-sm text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors block"
                >
                  +91 {personal.phone}
                </a>
              </div>

              {/* Location Card */}
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 space-y-1.5">
                <div className="flex items-center text-[11px] font-mono text-slate-500 dark:text-slate-400 gap-1.5 font-bold">
                  <MapPin className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                  <span>LOCATION</span>
                </div>
                <div className="font-heading font-bold text-sm text-slate-900 dark:text-white">
                  {personal.location}
                </div>
              </div>
            </div>

            {/* Social Grid */}
            <div className="p-5 rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 shadow-lg shadow-slate-900/5 dark:shadow-none">
              <h4 className="font-mono text-[11px] uppercase text-slate-500 dark:text-slate-400 mb-3 tracking-wider font-bold">
                Engineering & Competitive Profiles
              </h4>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-white/5 dark:hover:bg-blue-600/20 border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2 transition-all"
                >
                  <GithubIcon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>GitHub</span>
                </a>
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-white/5 dark:hover:bg-blue-600/20 border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2 transition-all"
                >
                  <LinkedinIcon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-white/5 dark:hover:bg-amber-600/20 border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2 transition-all"
                >
                  <LeetCodeIcon className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <span>LeetCode</span>
                </a>
                <a
                  href={socials.codechef}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-white/5 dark:hover:bg-orange-600/20 border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2 transition-all"
                >
                  <CodeChefIcon className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                  <span>CodeChef</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Validated Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 shadow-lg shadow-slate-900/5 dark:shadow-none relative overflow-hidden">
              {submitMode === 'api' ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-100 dark:bg-emerald-500/20 border border-emerald-300 dark:border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
                    Message Delivered!
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out, <strong className="text-slate-950 dark:text-white font-bold">{formData.name}</strong>. I will get back to you at <span className="text-blue-600 dark:text-blue-400 font-mono font-bold">{formData.email}</span> shortly.
                  </p>
                  <div className="pt-4 flex flex-wrap justify-center gap-3">
                    <button
                      onClick={() => {
                        setSubmitMode('none');
                        setFormData({ name: '', email: '', subject: '', message: '' });
                      }}
                      className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:text-slate-950 dark:text-slate-300 bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/20 transition-all"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                      Send a Direct Message
                    </h3>
                    {!contactConfig.endpoint && (
                      <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        Opens your default email client
                      </span>
                    )}
                  </div>

                  {submitMode === 'mailto' && (
                    <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/30 text-xs text-blue-800 dark:text-blue-300 flex items-start gap-2">
                      <ExternalLink className="w-4 h-4 shrink-0 mt-0.5" />
                      <div>
                        Your email app was launched with this message pre-filled for{' '}
                        <span className="font-mono font-semibold">{personal.email}</span>. If it did not open, copy the email address on the left.
                      </div>
                    </div>
                  )}

                  {submitError && (
                    <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 text-xs text-rose-700 dark:text-rose-300 flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name Field */}
                    <div>
                      <label className="block text-[11px] font-mono font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                        YOUR NAME <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: '' });
                        }}
                        placeholder="e.g. Alex Johnson"
                        className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border ${
                          errors.name ? 'border-rose-500' : 'border-slate-200 dark:border-white/10'
                        } text-slate-900 dark:text-white text-sm focus:outline-none focus:border-blue-600 focus:bg-white dark:focus:bg-slate-900 transition-colors`}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-rose-500 flex items-center gap-1 font-medium">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Email Field */}
                    <div>
                      <label className="block text-[11px] font-mono font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                        YOUR EMAIL <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: '' });
                        }}
                        placeholder="e.g. alex@company.com"
                        className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border ${
                          errors.email ? 'border-rose-500' : 'border-slate-200 dark:border-white/10'
                        } text-slate-900 dark:text-white text-sm focus:outline-none focus:border-blue-600 focus:bg-white dark:focus:bg-slate-900 transition-colors`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-rose-500 flex items-center gap-1 font-medium">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject Field */}
                  <div>
                    <label className="block text-[11px] font-mono font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      SUBJECT <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => {
                        setFormData({ ...formData, subject: e.target.value });
                        if (errors.subject) setErrors({ ...errors, subject: '' });
                      }}
                      placeholder="e.g. AI / Backend Internship Opportunity"
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border ${
                        errors.subject ? 'border-rose-500' : 'border-slate-200 dark:border-white/10'
                      } text-slate-900 dark:text-white text-sm focus:outline-none focus:border-blue-600 focus:bg-white dark:focus:bg-slate-900 transition-colors`}
                    />
                    {errors.subject && (
                      <p className="mt-1 text-xs text-rose-500 flex items-center gap-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.subject}</span>
                      </p>
                    )}
                  </div>

                  {/* Message Field */}
                  <div>
                    <label className="block text-[11px] font-mono font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      MESSAGE <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => {
                        setFormData({ ...formData, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: '' });
                      }}
                      placeholder="Describe your project, team opportunity, or discussion topic..."
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border ${
                        errors.message ? 'border-rose-500' : 'border-slate-200 dark:border-white/10'
                      } text-slate-900 dark:text-white text-sm focus:outline-none focus:border-blue-600 focus:bg-white dark:focus:bg-slate-900 transition-colors resize-none`}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-rose-500 flex items-center gap-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Submit Button & Direct Mail Option */}
                  <div className="flex flex-col sm:flex-row items-center gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-md shadow-blue-600/25 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Delivering Message...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>{contactConfig.endpoint ? 'Send Message' : 'Compose Email'}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={openMailto}
                      className="w-full sm:w-auto px-4 py-3 rounded-xl text-xs font-semibold text-slate-700 hover:text-slate-950 dark:text-slate-300 bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/20 border border-slate-200 dark:border-white/10 transition-all flex items-center justify-center gap-1.5"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Open Mail App</span>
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
};
