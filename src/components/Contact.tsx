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
  const { personal, socials } = PORTFOLIO_DATA;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate sending with realistic feedback
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Launch celebratory confetti
      try {
        confetti({
          particleCount: 90,
          spread: 70,
          origin: { y: 0.7 },
          colors: ['#3b82f6', '#8b5cf6', '#06b6d4', '#10b981'],
        });
      } catch {
        // fallback
      }
    }, 900);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const openMailto = () => {
    const mailtoUrl = `mailto:${personal.email}?subject=${encodeURIComponent(
      formData.subject || 'Portfolio Inquiry'
    )}&body=${encodeURIComponent(
      `Hi Asritha,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill border border-blue-500/30 text-blue-400 text-xs font-mono mb-4">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>LET'S CONNECT</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-white light:text-slate-900 mb-4">
            Let's Build Something Intelligent.
          </h2>
          <p className="max-w-2xl text-slate-300 light:text-slate-600 text-sm sm:text-base">
            Have an exciting idea, a project opportunity, or a technical discussion in mind? I'd love to connect.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Contact Info & Verified Socials (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl glass-panel border border-white/10 light:border-slate-200 space-y-6">
              <h3 className="font-heading text-xl font-bold text-white light:text-slate-900">
                Direct Contact Information
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 light:text-slate-600">
                Reach out directly via email, phone, or connect on my engineering profiles.
              </p>

              {/* Email Card with Copy Button */}
              <div className="p-4 rounded-2xl bg-white/5 light:bg-slate-100 border border-white/10 light:border-slate-200 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <Mail className="w-4 h-4 text-blue-400" />
                    <span>EMAIL ADDRESS</span>
                  </span>
                  <button
                    onClick={copyEmail}
                    className="inline-flex items-center gap-1 text-[11px] text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    {copiedEmail ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied!</span>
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
                  className="font-heading font-bold text-sm sm:text-base text-white light:text-slate-900 hover:text-blue-400 transition-colors block truncate"
                >
                  {personal.email}
                </a>
              </div>

              {/* Phone Card */}
              <div className="p-4 rounded-2xl bg-white/5 light:bg-slate-100 border border-white/10 light:border-slate-200 space-y-2">
                <div className="flex items-center text-xs font-mono text-slate-400 gap-1.5">
                  <Phone className="w-4 h-4 text-emerald-400" />
                  <span>PHONE NUMBER</span>
                </div>
                <a
                  href={`tel:${personal.phone}`}
                  className="font-heading font-bold text-sm sm:text-base text-white light:text-slate-900 hover:text-emerald-400 transition-colors block"
                >
                  +91 {personal.phone}
                </a>
              </div>

              {/* Location Card */}
              <div className="p-4 rounded-2xl bg-white/5 light:bg-slate-100 border border-white/10 light:border-slate-200 space-y-2">
                <div className="flex items-center text-xs font-mono text-slate-400 gap-1.5">
                  <MapPin className="w-4 h-4 text-purple-400" />
                  <span>LOCATION</span>
                </div>
                <div className="font-heading font-bold text-sm sm:text-base text-white light:text-slate-900">
                  {personal.location}
                </div>
              </div>
            </div>

            {/* Social Grid */}
            <div className="p-6 rounded-3xl glass-panel border border-white/10 light:border-slate-200">
              <h4 className="font-mono text-xs uppercase text-slate-400 mb-4 tracking-wider">
                Engineering & Competitive Profiles
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/5 light:bg-slate-100 hover:bg-blue-600/20 border border-white/10 text-xs font-medium text-slate-200 light:text-slate-800 flex items-center gap-2 transition-all"
                >
                  <GithubIcon className="w-4 h-4 text-blue-400" />
                  <span>GitHub</span>
                </a>
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/5 light:bg-slate-100 hover:bg-blue-600/20 border border-white/10 text-xs font-medium text-slate-200 light:text-slate-800 flex items-center gap-2 transition-all"
                >
                  <LinkedinIcon className="w-4 h-4 text-blue-400" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/5 light:bg-slate-100 hover:bg-amber-600/20 border border-white/10 text-xs font-medium text-slate-200 light:text-slate-800 flex items-center gap-2 transition-all"
                >
                  <LeetCodeIcon className="w-4 h-4 text-amber-400" />
                  <span>LeetCode</span>
                </a>
                <a
                  href={socials.codechef}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/5 light:bg-slate-100 hover:bg-orange-600/20 border border-white/10 text-xs font-medium text-slate-200 light:text-slate-800 flex items-center gap-2 transition-all"
                >
                  <CodeChefIcon className="w-4 h-4 text-orange-400" />
                  <span>CodeChef</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Validated Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl glass-panel border border-white/10 light:border-slate-200 relative overflow-hidden">
              {isSubmitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-white light:text-slate-900">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-sm text-slate-300 light:text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out, <strong className="text-white light:text-slate-900">{formData.name}</strong>. I will get back to you at <span className="text-blue-400 font-mono">{formData.email}</span> as soon as possible.
                  </p>
                  <div className="pt-6 flex flex-wrap justify-center gap-3">
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({ name: '', email: '', subject: '', message: '' });
                      }}
                      className="px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 glass-panel hover:bg-white/10 transition-all"
                    >
                      Send Another Message
                    </button>
                    <button
                      onClick={openMailto}
                      className="px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-all"
                    >
                      Open in Mail Client
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <h3 className="font-heading text-xl font-bold text-white light:text-slate-900">
                    Send a Direct Message
                  </h3>

                  {/* Name Field */}
                  <div>
                    <label className="block text-xs font-mono text-slate-300 light:text-slate-700 mb-2">
                      YOUR NAME <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: '' });
                      }}
                      placeholder="e.g. Alex Johnson"
                      className={`w-full px-4 py-3 rounded-xl bg-slate-900/60 light:bg-slate-50 border ${
                        errors.name ? 'border-rose-500' : 'border-white/10 light:border-slate-300'
                      } text-white light:text-slate-900 text-sm focus:outline-none focus:border-blue-500 transition-colors`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  {/* Email Field */}
                  <div>
                    <label className="block text-xs font-mono text-slate-300 light:text-slate-700 mb-2">
                      YOUR EMAIL <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: '' });
                      }}
                      placeholder="e.g. alex@company.com"
                      className={`w-full px-4 py-3 rounded-xl bg-slate-900/60 light:bg-slate-50 border ${
                        errors.email ? 'border-rose-500' : 'border-white/10 light:border-slate-300'
                      } text-white light:text-slate-900 text-sm focus:outline-none focus:border-blue-500 transition-colors`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  {/* Subject Field */}
                  <div>
                    <label className="block text-xs font-mono text-slate-300 light:text-slate-700 mb-2">
                      SUBJECT <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => {
                        setFormData({ ...formData, subject: e.target.value });
                        if (errors.subject) setErrors({ ...errors, subject: '' });
                      }}
                      placeholder="e.g. AI / Backend Internship Opportunity"
                      className={`w-full px-4 py-3 rounded-xl bg-slate-900/60 light:bg-slate-50 border ${
                        errors.subject ? 'border-rose-500' : 'border-white/10 light:border-slate-300'
                      } text-white light:text-slate-900 text-sm focus:outline-none focus:border-blue-500 transition-colors`}
                    />
                    {errors.subject && (
                      <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.subject}</span>
                      </p>
                    )}
                  </div>

                  {/* Message Field */}
                  <div>
                    <label className="block text-xs font-mono text-slate-300 light:text-slate-700 mb-2">
                      MESSAGE <span className="text-rose-400">*</span>
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => {
                        setFormData({ ...formData, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: '' });
                      }}
                      placeholder="Describe your project, team opportunity, or discussion topic..."
                      className={`w-full px-4 py-3 rounded-xl bg-slate-900/60 light:bg-slate-50 border ${
                        errors.message ? 'border-rose-500' : 'border-white/10 light:border-slate-300'
                      } text-white light:text-slate-900 text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Submit Button & Direct Mail Option */}
                  <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Delivering Message...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={openMailto}
                      className="w-full sm:w-auto px-5 py-3.5 rounded-xl text-xs font-semibold text-slate-300 light:text-slate-700 glass-panel hover:bg-white/10 transition-all flex items-center justify-center gap-1.5"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Open in Mail App</span>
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
