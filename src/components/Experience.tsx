import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
} from 'lucide-react';

export const Experience: React.FC = () => {
  const { experiences } = PORTFOLIO_DATA;

  return (
    <section id="experience" className="py-14 sm:py-16 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-purple-500/10 dark:bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 dark:bg-white/5 border border-purple-200 dark:border-purple-500/30 text-purple-700 dark:text-purple-400 text-[11px] font-mono mb-3 shadow-sm">
            <Briefcase className="w-3.5 h-3.5" />
            <span>PROFESSIONAL TRAJECTORY</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3">
            Work Experience.
          </h2>
          <p className="max-w-xl text-slate-600 dark:text-slate-300 text-xs sm:text-sm">
            Hands-on software engineering internships delivering production features, AI platform components, and full-stack API architectures.
          </p>
        </div>

        {/* Vertical Animated Timeline */}
        <div className="relative pl-6 sm:pl-9 border-l-2 border-blue-500/40 space-y-8 ml-2 sm:ml-4 text-left">
          {experiences.map((exp, idx) => (
            <div key={idx} className="relative group">
              {/* Timeline Indicator Node */}
              <div className="absolute -left-[31px] sm:-left-[43px] top-1.5 flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white dark:bg-[#090b14] border-2 border-blue-600 dark:border-blue-500 shadow-md group-hover:scale-125 transition-transform duration-300">
                <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400 animate-pulse" />
              </div>

              {/* Experience Card */}
              <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 shadow-lg shadow-slate-900/5 dark:shadow-none transition-all duration-300 hover:border-blue-400/50">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-2.5">
                  <div>
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-500/20 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-500/30 text-[10px] font-mono font-bold">
                      EXPERIENCE 0{idx + 1} • {exp.type.toUpperCase()}
                    </span>
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-slate-900 dark:text-white mt-2 flex flex-wrap items-center gap-1.5">
                      <span>{exp.position}</span>
                      <span className="text-slate-400">@</span>
                      <span className="text-blue-600 dark:text-blue-400">{exp.company}</span>
                    </h3>
                  </div>

                  <div className="flex flex-col sm:items-end text-[11px] font-mono text-slate-500 dark:text-slate-400 space-y-1">
                    <span className="flex items-center gap-1 text-slate-700 dark:text-slate-300 font-semibold">
                      <Calendar className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                      {exp.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Responsibilities */}
                <div className="mt-3 pt-3 border-t border-slate-200 dark:border-white/10">
                  <h4 className="font-mono text-[11px] uppercase text-slate-500 dark:text-slate-400 mb-2.5 tracking-wider font-bold">
                    Responsibilities & Impact
                  </h4>
                  <ul className="space-y-2">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li
                        key={rIdx}
                        className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 leading-relaxed"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-0.5 rounded-lg text-[11px] font-mono bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10 font-semibold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
