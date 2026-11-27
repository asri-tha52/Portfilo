import React, { useState, useEffect } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import {
  ArrowUp,
  Mail,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetCodeIcon, CodeChefIcon } from './SocialIcons';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  const { personal, socials } = PORTFOLIO_DATA;
  const currentYear = CURRENT_YEAR;

  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', checkScroll);
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Education', href: '#education' },
    { label: 'Terminal', href: '#terminal' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="relative pt-12 pb-8 bg-slate-100 dark:bg-[#060810] border-t border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-200 dark:border-white/10">
          {/* Identity Column */}
          <div className="md:col-span-6 space-y-4 text-left">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white font-heading font-extrabold text-lg shadow-[0_0_15px_rgba(59,130,246,0.4)]">
                AM
              </div>
              <div>
                <h3 className="font-heading font-extrabold text-lg tracking-wider text-slate-900 dark:text-white">
                  {personal.name.toUpperCase()}
                </h3>
                <p className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                  {personal.title}
                </p>
              </div>
            </div>

            <p className="text-sm italic text-slate-600 dark:text-slate-400 max-w-md">
              "{personal.headline}"
            </p>

            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
              Computer Science undergraduate at GMR Institute of Technology specializing in high-performance backends, Generative AI, RAG architectures, and scalable services.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 text-left">
            <h4 className="font-mono text-xs uppercase text-slate-900 dark:text-white font-bold mb-4 tracking-wider">
              Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs font-medium">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors py-1"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Connect Column */}
          <div className="md:col-span-3 text-left">
            <h4 className="font-mono text-xs uppercase text-slate-900 dark:text-white font-bold mb-4 tracking-wider">
              Connect With Me
            </h4>
            <div className="flex flex-col space-y-2.5 text-xs font-mono">
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
              >
                <GithubIcon className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                <span>GitHub (asri-tha52)</span>
              </a>
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
              >
                <LinkedinIcon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>LinkedIn</span>
              </a>
              <a
                href={socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-600 hover:text-amber-600 dark:text-slate-400 dark:hover:text-amber-400 transition-colors"
              >
                <LeetCodeIcon className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <span>LeetCode (asritha_16)</span>
              </a>
              <a
                href={socials.codechef}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-600 hover:text-orange-600 dark:text-slate-400 dark:hover:text-orange-400 transition-colors"
              >
                <CodeChefIcon className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                <span>CodeChef (cs23341a05g6)</span>
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="flex items-center gap-2 text-slate-600 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors"
              >
                <Mail className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>{personal.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500 dark:text-slate-400">
          <div>
            © {currentYear} {personal.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-2 font-medium">
            <span>Built with React, TypeScript, Three.js & Tailwind</span>
          </div>
        </div>
      </div>

      {/* Floating Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 p-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white shadow-xl shadow-blue-600/30 border border-blue-400/40 transition-all hover:scale-110 active:scale-95"
          aria-label="Back to top"
          title="Back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </footer>
  );
};
