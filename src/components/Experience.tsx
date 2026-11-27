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
    <section id="experience" className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill border border-purple-500/30 text-purple-400 text-xs font-mono mb-4">
            <Briefcase className="w-3.5 h-3.5" />
            <span>PROFESSIONAL TRAJECTORY</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-white light:text-slate-900 mb-4">
            Work Experience.
          </h2>
          <p className="max-w-xl text-slate-300 light:text-slate-600 text-sm sm:text-base">
            Hands-on software engineering internships delivering production features, AI platform components, and full-stack API architectures.
          </p>
        </div>

        {/* Vertical Animated Timeline */}
        <div className="relative pl-6 sm:pl-10 border-l-2 border-blue-500/30 space-y-12 ml-2 sm:ml-4">
          {experiences.map((exp, idx) => (
            <div key={idx} className="relative group">
              {/* Timeline Indicator Node */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#090b14] border-2 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.6)] group-hover:scale-125 transition-transform duration-300">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-pulse" />
              </div>

              {/* Experience Card */}
              <div className="p-6 sm:p-8 rounded-3xl glass-panel glass-panel-hover border border-white/10 light:border-slate-200 transition-all duration-300">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div>
                    <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-mono font-bold">
                      EXPERIENCE 0{idx + 1} • {exp.type.toUpperCase()}
                    </span>
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-white light:text-slate-900 mt-2 flex items-center gap-2">
                      <span>{exp.position}</span>
                      <span className="text-slate-500">@</span>
                      <span className="text-blue-400 light:text-blue-600">{exp.company}</span>
                    </h3>
                  </div>

                  <div className="flex flex-col sm:items-end text-xs font-mono text-slate-400 space-y-1">
                    <span className="flex items-center gap-1 text-slate-300 light:text-slate-600 font-semibold">
                      <Calendar className="w-3.5 h-3.5 text-blue-400" />
                      {exp.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-purple-400" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Responsibilities */}
                <div className="mt-4 pt-4 border-t border-white/10 light:border-slate-200">
                  <h4 className="font-mono text-xs uppercase text-slate-400 mb-3 tracking-wider">
                    Responsibilities & Impact
                  </h4>
                  <ul className="space-y-2.5">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li
                        key={rIdx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 light:text-slate-700 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {exp.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-3 py-1 rounded-lg text-xs font-mono bg-white/5 light:bg-slate-100 text-slate-300 light:text-slate-700 border border-white/10"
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
