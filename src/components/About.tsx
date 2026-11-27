import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import {
  GraduationCap,
  Server,
  Cpu,
  ShieldCheck,
  MapPin,
  Mail,
  Phone,
  Sparkles,
  Download,
} from 'lucide-react';

export const About: React.FC = () => {
  const { personal, aboutBentoCards } = PORTFOLIO_DATA;

  const iconMap: Record<string, React.ReactNode> = {
    GraduationCap: <GraduationCap className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
    Server: <Server className="w-6 h-6 text-purple-600 dark:text-purple-400" />,
    Cpu: <Cpu className="w-6 h-6 text-sky-600 dark:text-cyan-400" />,
    ShieldCheck: <ShieldCheck className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />,
  };

  return (
    <section id="about" className="py-14 sm:py-16 relative overflow-hidden">
      {/* Background ambient accents */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-white/5 border border-blue-200 dark:border-blue-500/30 text-blue-700 dark:text-blue-400 text-[11px] font-mono mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>DISCOVER MY JOURNEY</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3">
            Beyond the Code.
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-500 dark:to-purple-500 rounded-full" />
        </div>

        {/* Narrative & Profile Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-8">
          {/* Main Story Narrative Card */}
          <div className="lg:col-span-8 p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 shadow-lg shadow-slate-900/5 dark:shadow-none flex flex-col justify-between transition-colors">
            <div className="space-y-4 text-slate-700 dark:text-slate-300 text-sm sm:text-[15px] leading-relaxed">
              <p>
                I am a Computer Science undergraduate at <strong className="text-slate-950 dark:text-white font-bold">GMR Institute of Technology</strong> with a CGPA of <strong className="text-blue-600 dark:text-blue-400 font-extrabold">9.07</strong>. My technical interests center around Python backend development, Generative AI, and intelligent application development.
              </p>
              <p>
                I work with technologies such as <span className="text-purple-700 dark:text-purple-300 font-semibold">FastAPI, PostgreSQL, Redis, Docker</span>, and modern AI frameworks to develop practical software solutions.
              </p>
              <p>
                I am particularly interested in building <span className="text-sky-700 dark:text-cyan-300 font-semibold">RAG pipelines, integrating LLMs</span>, and designing reliable backend systems.
              </p>
              <p className="border-l-3 border-blue-600 pl-4 italic text-slate-600 dark:text-slate-400 text-xs sm:text-sm">
                "I believe in continuous learning, problem-solving, and building technology that creates real-world value."
              </p>
            </div>

            {/* Quick Contact & Location Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 mt-5 border-t border-slate-200 dark:border-white/10 text-xs">
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/90 dark:border-white/10">
                <MapPin className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
                <span className="text-slate-800 dark:text-slate-200 font-semibold truncate">
                  {personal.location}
                </span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/90 dark:border-white/10">
                <Mail className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400 shrink-0" />
                <a
                  href={`mailto:${personal.email}`}
                  className="text-slate-800 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 font-semibold truncate"
                >
                  {personal.email}
                </a>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/90 dark:border-white/10">
                <Phone className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <a
                  href={`tel:${personal.phone}`}
                  className="text-slate-800 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 font-semibold truncate"
                >
                  +91 {personal.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Real Photo Profile Card */}
          <div className="lg:col-span-4 p-6 rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 shadow-lg shadow-slate-900/5 dark:shadow-none flex flex-col items-center text-center justify-between transition-colors">
            <div className="relative mb-4 group">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-blue-500/50 shadow-xl relative">
                <img
                  src={personal.photoUrl}
                  alt={personal.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 px-2.5 py-0.5 rounded-full bg-blue-600 text-white font-mono text-[10px] font-bold shadow-md">
                B.Tech '27
              </div>
            </div>

            <div className="mb-4">
              <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
                {personal.name}
              </h3>
              <p className="font-mono text-[11px] font-semibold text-blue-600 dark:text-blue-400 mt-1">
                {personal.title}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 font-medium">
                GMR Institute of Technology • Rajam, AP
              </p>
            </div>

            <a
              href={personal.resumeUrl}
              download={personal.resumeFilename}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 transition-all shadow-md hover:shadow-lg"
            >
              <Download className="w-3.5 h-3.5" />
              Download Resume
            </a>
          </div>
        </div>

        {/* 4 Premium Bento Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {aboutBentoCards.map((card, idx) => (
            <div
              key={idx}
              className="p-5 rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 shadow-lg shadow-slate-900/5 dark:shadow-none flex flex-col justify-between relative overflow-hidden group hover:border-blue-400/50 transition-all duration-300"
            >
              <div
                className={`absolute top-0 right-0 w-28 h-28 bg-gradient-to-br ${card.gradient} blur-2xl rounded-full opacity-40 dark:opacity-60 group-hover:opacity-80 transition-opacity`}
              />

              <div className="relative z-10">
                <div className="p-2.5 w-fit rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/90 dark:border-white/10 mb-4 shadow-sm">
                  {iconMap[card.iconName]}
                </div>
                <h4 className="font-heading text-base font-bold text-slate-900 dark:text-white mb-1">
                  {card.title}
                </h4>
                <p className="font-mono text-[11px] font-semibold text-blue-600 dark:text-blue-400 mb-2">
                  {card.subtitle}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {card.description}
                </p>
              </div>

              <div className="relative z-10 pt-3 mt-3 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between text-[10px] font-mono text-slate-500 dark:text-slate-400 font-medium">
                <span>VERIFIED FOCUS</span>
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
