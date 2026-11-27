import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import {
  GraduationCap,
  Award,
  Users2,
  Calendar,
  MapPin,
  CheckCircle2,
} from 'lucide-react';

export const Education: React.FC = () => {
  const { education, certifications, leadership } = PORTFOLIO_DATA;

  return (
    <section id="education" className="py-24 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-blue-500/10 dark:bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-white/5 border border-blue-200 dark:border-blue-500/30 text-blue-700 dark:text-blue-400 text-xs font-mono mb-4 shadow-sm">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>RIGOROUS LEARNING & EXCELLENCE</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
            Academic Foundation.
          </h2>
          <p className="max-w-xl text-slate-600 dark:text-slate-300 text-sm sm:text-base">
            Exceptional academic standing, certified deep learning competencies, and active leadership in algorithmic problem-solving.
          </p>
        </div>

        {/* Education Bento Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {education.map((item, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 shadow-lg shadow-slate-900/5 dark:shadow-none flex flex-col justify-between group transition-all duration-300 relative overflow-hidden text-left hover:border-blue-400/50"
            >
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-colors" />

              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-2xl bg-blue-50 dark:bg-blue-500/15 border border-blue-200 dark:border-blue-500/30 text-blue-600 dark:text-blue-400 shadow-sm">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div className="px-3.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/20 border border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-400 font-mono text-xs font-extrabold shadow-sm">
                    {item.gradeType}: {item.grade}
                  </div>
                </div>

                <h3 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-1">
                  {item.institution}
                </h3>
                <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-3">
                  {item.degree}
                </p>

                <div className="flex items-center gap-4 text-xs font-mono text-slate-500 dark:text-slate-400 mb-6">
                  <span className="flex items-center gap-1 font-medium">
                    <Calendar className="w-3.5 h-3.5 text-blue-600 dark:text-slate-400" />
                    {item.duration}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-purple-600 dark:text-slate-400" />
                    {item.location}
                  </span>
                </div>

                <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 border-t border-slate-200 dark:border-white/10 pt-4 leading-relaxed">
                  {item.highlights.map((hl, hIdx) => (
                    <li key={hIdx} className="flex items-start gap-2">
                      <span className="text-blue-600 dark:text-blue-400 mt-0.5 font-bold">▹</span>
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
                <span>VERIFIED DEGREE TRACK</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">EXCELLENT</span>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications & Leadership Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch text-left">
          {/* Certifications (7 cols) */}
          <div className="lg:col-span-7 p-8 rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 shadow-lg shadow-slate-900/5 dark:shadow-none flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-6">
                <div className="p-2.5 rounded-xl bg-purple-50 dark:bg-purple-500/20 text-purple-700 dark:text-purple-400 border border-purple-200 dark:border-purple-500/30 shadow-sm">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
                    Certifications & Specializations
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Recognized credentials in Deep Learning and Computational Problem Solving
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {certifications.map((cert, cIdx) => (
                  <div
                    key={cIdx}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-between hover:border-purple-400 transition-all"
                  >
                    <div>
                      <div className="font-heading text-sm font-bold text-slate-900 dark:text-white">
                        {cert.title}
                      </div>
                      <div className="text-xs text-purple-700 dark:text-purple-400 font-semibold mt-0.5">
                        {cert.issuer} • {cert.date}
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-purple-100 dark:bg-purple-500/20 border border-purple-200 dark:border-purple-500/30 text-purple-800 dark:text-purple-300 text-[11px] font-mono font-bold">
                      {cert.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 dark:border-white/10 text-xs font-mono text-slate-500 dark:text-slate-400 flex items-center justify-between">
              <span>CONTINUOUS LEARNING</span>
              <span className="text-blue-600 dark:text-blue-400 font-semibold">DeepLearning.AI & IIT NPTEL</span>
            </div>
          </div>

          {/* Leadership (5 cols) */}
          <div className="lg:col-span-5 p-8 rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 shadow-lg shadow-slate-900/5 dark:shadow-none flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-all" />

            <div>
              <div className="flex items-center gap-2.5 mb-6">
                <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30 shadow-sm">
                  <Users2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
                    Leadership & Community
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Technical Lead, Math Club • GMRIT
                  </p>
                </div>
              </div>

              <div className="mb-4">
                <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-500/20 border border-emerald-200 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-300 text-xs font-mono font-bold">
                  {leadership.duration}
                </span>
                <h4 className="font-heading text-lg font-bold text-slate-900 dark:text-white mt-2">
                  {leadership.title} — {leadership.organization}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                  "{leadership.description}"
                </p>
              </div>

              <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300 border-t border-slate-200 dark:border-white/10 pt-4">
                {leadership.achievements.map((ach, aIdx) => (
                  <li key={aIdx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{ach}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 dark:border-white/10 text-xs font-mono text-slate-500 dark:text-slate-400 flex items-center justify-between">
              <span>ROLE</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-bold">PEER MENTOR</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
