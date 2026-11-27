import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { Scene3D } from './Scene3D';
import {
  Download,
  ArrowRight,
  Cpu,
  Database,
  CheckCircle2,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetCodeIcon, CodeChefIcon } from './SocialIcons';

export const Hero: React.FC = () => {
  const { personal, socials, metrics } = PORTFOLIO_DATA;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-2rem)] pt-24 pb-10 flex flex-col justify-center overflow-hidden"
    >
      {/* Dynamic Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-blue-500/10 dark:bg-blue-600/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 dark:bg-purple-600/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Column: Headline, Bio & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-300 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-300 text-[11px] font-mono mb-4 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
              </span>
              <span className="font-semibold">{personal.availability}</span>
            </div>

            {/* Candidate Name with Cyber Accent */}
            <div className="relative mb-1.5">
              <h1 className="font-heading text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.08]">
                {personal.name.toUpperCase()}
              </h1>
              <div className="h-1 w-20 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 rounded-full mt-2" />
            </div>

            {/* Headline */}
            <h2 className="font-heading text-lg sm:text-xl lg:text-2xl font-bold text-slate-800 dark:text-slate-200 mt-3 mb-2.5">
              "{personal.headline}"
            </h2>

            {/* Professional Title & Specialization */}
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="px-2.5 py-1 rounded-lg bg-blue-100 dark:bg-blue-600/20 border border-blue-200 dark:border-blue-500/30 text-blue-800 dark:text-blue-300 text-xs font-bold">
                {personal.title}
              </span>
              <span className="text-slate-400 dark:text-slate-500">•</span>
              <span className="text-xs font-mono font-medium text-slate-700 dark:text-slate-300">
                {personal.specializations.join(' | ')}
              </span>
            </div>

            {/* Supporting Intro */}
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed mb-6">
              "I build intelligent backend systems and AI-powered applications, transforming ideas into scalable and meaningful digital experiences."
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 mb-7 w-full sm:w-auto">
              <button
                onClick={() => scrollTo('projects')}
                className="group relative inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-lg shadow-blue-600/25 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] w-full sm:w-auto"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <a
                href={personal.resumeUrl}
                download={personal.resumeFilename}
                className="group relative inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-slate-800 shadow-sm transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] w-full sm:w-auto"
              >
                <Download className="w-4 h-4 text-blue-600 dark:text-blue-400 group-hover:-translate-y-0.5 transition-transform" />
                <span>Download Resume</span>
              </a>

              <button
                onClick={() => scrollTo('contact')}
                className="group relative inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/5 transition-all w-full sm:w-auto"
              >
                <span>Contact Me</span>
              </button>
            </div>

            {/* Verified Social Channels */}
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200 dark:border-white/10 w-full">
              <span className="font-mono text-[11px] font-bold text-slate-500 dark:text-slate-400">CONNECT:</span>
              <div className="flex items-center gap-2.5">
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-600/10 shadow-sm transition-all"
                  aria-label="GitHub Profile"
                  title="GitHub - asri-tha52"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-600/10 shadow-sm transition-all"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn - Asritha Moyya"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href={socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-2 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 hover:border-amber-500 hover:bg-amber-50 dark:hover:bg-amber-600/10 shadow-sm transition-all font-mono text-xs font-bold flex items-center gap-1.5"
                  aria-label="LeetCode Profile"
                  title="LeetCode - asritha_16"
                >
                  <LeetCodeIcon className="w-3.5 h-3.5" />
                  <span className="text-[11px]">LeetCode</span>
                </a>
                <a
                  href={socials.codechef}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-2 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-orange-600 dark:hover:text-orange-400 hover:border-orange-500 hover:bg-orange-50 dark:hover:bg-orange-600/10 shadow-sm transition-all font-mono text-xs font-bold flex items-center gap-1.5"
                  aria-label="CodeChef Profile"
                  title="CodeChef - cs23341a05g6"
                >
                  <CodeChefIcon className="w-3.5 h-3.5" />
                  <span className="text-[11px]">CodeChef</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Real Professional Photo with Holographic 3D Cyber Frame */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            {/* Embedded 3D Scene Layer in the background */}
            <div className="absolute -inset-8 z-0">
              <Scene3D className="w-full h-full" />
            </div>

            {/* Profile Centerpiece */}
            <div className="relative z-10 w-full max-w-[260px] sm:max-w-[300px] mx-auto">
              {/* Outer Holographic Glow Boundary */}
              <div className="relative rounded-3xl p-1 bg-gradient-to-b from-blue-500/60 via-purple-500/30 to-cyan-500/50 holo-frame shadow-2xl">
                {/* Tech Glass Container */}
                <div className="relative rounded-[22px] overflow-hidden bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-white/20 shadow-2xl">
                  {/* Real Photograph of Asritha Moyya */}
                  <div className="relative aspect-[4/4.2] w-full overflow-hidden group">
                    <img
                      src={personal.photoUrl}
                      alt={personal.name}
                      className="w-full h-full object-cover object-top filter contrast-[1.03] brightness-[1.02] transition-transform duration-700 group-hover:scale-105"
                      loading="eager"
                    />

                    {/* Gradient Overlay for Cyber Depth */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 dark:from-[#090b14] via-transparent to-transparent opacity-75" />

                    {/* Floating Bottom Card Over Photo */}
                    <div className="absolute bottom-3 inset-x-3 p-2.5 rounded-xl bg-slate-950/85 backdrop-blur-md border border-white/20 shadow-lg text-left">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="font-heading font-bold text-xs text-white">
                            {personal.name}
                          </p>
                          <p className="font-mono text-[10px] text-blue-300">
                            B.Tech CSE • GMRIT
                          </p>
                        </div>
                        <div className="px-2 py-0.5 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[10px] font-mono font-bold flex items-center gap-1 shrink-0">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>9.07 CGPA</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Abstract Tech Badges */}
                {/* Badge 1: Top-Left */}
                <div className="absolute -top-3 -left-3 sm:-left-5 px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-900/95 backdrop-blur-md border border-slate-200 dark:border-blue-500/40 shadow-xl flex items-center gap-2 animate-float-slow text-left">
                  <div className="p-1 rounded-lg bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-400">
                    <Cpu className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="font-mono text-[9px] text-slate-500 dark:text-slate-400">ARCH</div>
                    <div className="font-heading text-[11px] font-bold text-slate-900 dark:text-white">RAG & LLMs</div>
                  </div>
                </div>

                {/* Badge 2: Bottom-Right */}
                <div className="absolute -bottom-3 -right-3 sm:-right-5 px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-900/95 backdrop-blur-md border border-slate-200 dark:border-purple-500/40 shadow-xl flex items-center gap-2 animate-float-delayed text-left">
                  <div className="p-1 rounded-lg bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-400">
                    <Database className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="font-mono text-[9px] text-slate-500 dark:text-slate-400">STACK</div>
                    <div className="font-heading text-[11px] font-bold text-slate-900 dark:text-white">FastAPI & Redis</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Metrics Ribbon */}
        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-white/5 shadow-md shadow-slate-900/5 dark:shadow-none hover:border-blue-400/50 transition-colors"
            >
              <div className="font-heading text-xl sm:text-2xl font-extrabold text-blue-600 dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-blue-400 dark:via-indigo-300 dark:to-purple-400">
                {item.value}
              </div>
              <div className="font-bold text-xs text-slate-900 dark:text-white mt-0.5">
                {item.label}
              </div>
              <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                {item.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
