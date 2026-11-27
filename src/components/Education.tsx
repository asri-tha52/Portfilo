import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import {
  GraduationCap,
  Award,
  Users2,
  Calendar,
  MapPin,
} from 'lucide-react';

export const Education: React.FC = () => {
  const { education, certifications, leaderships } = PORTFOLIO_DATA;

  return (
    <section id="education" className="py-14 sm:py-16 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/3 left-1/3 w-80 h-80 bg-blue-500/10 dark:bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-white/5 border border-blue-200 dark:border-blue-500/30 text-blue-700 dark:text-blue-400 text-[11px] font-mono mb-3 shadow-sm">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>RIGOROUS LEARNING & EXCELLENCE</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3">
            Academic Foundation.
          </h2>
          <p className="max-w-xl text-slate-600 dark:text-slate-300 text-xs sm:text-sm">
            Exceptional academic standing, certified machine learning competencies, and active leadership in algorithmic problem-solving and design.
          </p>
        </div>

        {/* Education Bento Cards (3 cards: B.Tech, Intermediate, School) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {education.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 shadow-lg shadow-slate-900/5 dark:shadow-none flex flex-col justify-between group transition-all duration-300 relative overflow-hidden text-left hover:border-blue-400/50"
            >
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-colors" />

              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-500/15 border border-blue-200 dark:border-blue-500/30 text-blue-600 dark:text-blue-400 shadow-sm">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div className="px-3 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/20 border border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-400 font-mono text-[11px] font-extrabold shadow-sm">
                    {item.gradeType}: {item.grade}
                  </div>
                </div>

                <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white mb-1">
                  {item.institution}
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 mb-2">
                  {item.degree}
                </p>

                <div className="flex items-center gap-3 text-[11px] font-mono text-slate-500 dark:text-slate-400 mb-4">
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

                <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 border-t border-slate-200 dark:border-white/10 pt-3 leading-relaxed">
                  {item.highlights.map((hl, hIdx) => (
                    <li key={hIdx} className="flex items-start gap-2">
                      <span className="text-blue-600 dark:text-blue-400 mt-0.5 font-bold">▹</span>
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                <span>ACADEMIC TRACK</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">DISTINCTION</span>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications & Leadership Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch text-left">
          {/* Certifications (6 cols) */}
          <div className="lg:col-span-6 p-6 rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 shadow-lg shadow-slate-900/5 dark:shadow-none flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-5">
                <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-500/20 text-purple-700 dark:text-purple-400 border border-purple-200 dark:border-purple-500/30 shadow-sm">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                    Certifications & Achievements
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Recognized competitive credentials and foundational specializations
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {certifications.map((cert, cIdx) => (
                  <div
                    key={cIdx}
                    className="p-3.5 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-between gap-2 hover:border-purple-400 transition-all"
                  >
                    <div>
                      <div className="font-heading text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                        {cert.title}
                      </div>
                      <div className="text-[11px] text-purple-700 dark:text-purple-400 font-semibold mt-0.5">
                        {cert.issuer} • {cert.date}
                      </div>
                    </div>
                    <span className="px-2 py-1 rounded-lg bg-purple-100 dark:bg-purple-500/20 border border-purple-200 dark:border-purple-500/30 text-purple-800 dark:text-purple-300 text-[10px] font-mono font-bold shrink-0">
                      {cert.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-200 dark:border-white/10 text-[11px] font-mono text-slate-500 dark:text-slate-400 flex items-center justify-between">
              <span>CONTINUOUS LEARNING</span>
              <span className="text-blue-600 dark:text-blue-400 font-semibold">Flipkart Runway • NPTEL • Coursera</span>
            </div>
          </div>

          {/* Leadership & Extracurriculars (6 cols) */}
          <div className="lg:col-span-6 p-6 rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 shadow-lg shadow-slate-900/5 dark:shadow-none flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-28 h-28 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-all" />

            <div>
              <div className="flex items-center gap-2.5 mb-5">
                <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30 shadow-sm">
                  <Users2 className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                    Leadership & Extracurricular
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Active roles in technical problem-solving & campus entrepreneurship
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {leaderships.map((lead, lIdx) => (
                  <div key={lIdx} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10">
                    <div className="flex items-center justify-between mb-1">
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 text-[10px] font-mono font-bold">
                        {lead.duration}
                      </span>
                      <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 font-semibold">
                        GMRIT
                      </span>
                    </div>
                    <h4 className="font-heading text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                      <span>{lead.title}</span>
                      <span className="text-slate-400">•</span>
                      <span className="text-blue-600 dark:text-blue-400">{lead.organization}</span>
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                      "{lead.description}"
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-200 dark:border-white/10 text-[11px] font-mono text-slate-500 dark:text-slate-400 flex items-center justify-between">
              <span>COLLABORATION & IMPACT</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-bold">COMMUNITY BUILDER</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
