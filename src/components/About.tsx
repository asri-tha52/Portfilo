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
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background ambient accents */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-white/5 border border-blue-200 dark:border-blue-500/30 text-blue-700 dark:text-blue-400 text-xs font-mono mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>DISCOVER MY JOURNEY</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
            Beyond the Code.
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-500 dark:to-purple-500 rounded-full" />
        </div>

        {/* Narrative & Profile Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          {/* Main Story Narrative Card */}
          <div className="lg:col-span-8 p-8 sm:p-10 rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 shadow-lg shadow-slate-900/5 dark:shadow-none flex flex-col justify-between transition-colors">
            <div className="space-y-6 text-slate-700 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
              <p>
                I am a Computer Science undergraduate at <strong className="text-slate-950 dark:text-white font-bold">GMR Institute of Technology</strong> with a CGPA of <strong className="text-blue-600 dark:text-blue-400 font-extrabold">9.07</strong>. My technical interests center around Python backend development, Generative AI, and intelligent application development.
              </p>
              <p>
                I work with technologies such as <span className="text-purple-700 dark:text-purple-300 font-semibold">FastAPI, PostgreSQL, Redis, Docker</span>, and modern AI frameworks to develop practical software solutions.
              </p>
              <p>
                I am particularly interested in building <span className="text-sky-700 dark:text-cyan-300 font-semibold">RAG pipelines, integrating LLMs</span>, and designing reliable backend systems.
              </p>
              <p className="border-l-3 border-blue-600 pl-4 italic text-slate-600 dark:text-slate-400 text-base">
                "I believe in continuous learning, problem-solving, and building technology that creates real-world value."
              </p>
            </div>

            {/* Quick Contact & Location Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 mt-6 border-t border-slate-200 dark:border-white/10 text-xs">
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/90 dark:border-white/10">
                <MapPin className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <span className="text-slate-800 dark:text-slate-200 font-semibold truncate">
                  {personal.location}
                </span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/90 dark:border-white/10">
                <Mail className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" />
                <a
                  href={`mailto:${personal.email}`}
                  className="text-slate-800 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 font-semibold truncate"
                >
                  {personal.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/90 dark:border-white/10">
                <Phone className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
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
          <div className="lg:col-span-4 p-8 rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 shadow-lg shadow-slate-900/5 dark:shadow-none flex flex-col items-center text-center justify-between transition-colors">
            <div className="relative mb-5 group">
              <div className="w-40 h-40 rounded-2xl overflow-hidden border-2 border-blue-500/50 shadow-xl relative">
                <img
                  src={personal.photoUrl}
                  alt={personal.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 px-3 py-1 rounded-full bg-blue-600 text-white font-mono text-[11px] font-bold shadow-md">
                B.Tech '27
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-heading text-2xl font-bold text-slate-900 dark:text-white">
                {personal.name}
              </h3>
              <p className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400 mt-1">
                {personal.title}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-medium">
                GMR Institute of Technology • Rajam, AP
              </p>
            </div>

            <a
              href={personal.resumeUrl}
              download={personal.resumeFilename}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 transition-all shadow-md hover:shadow-lg"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>
          </div>
        </div>

        {/* 4 Premium Bento Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {aboutBentoCards.map((card, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 shadow-lg shadow-slate-900/5 dark:shadow-none flex flex-col justify-between relative overflow-hidden group hover:border-blue-400/50 transition-all duration-300"
            >
              <div
                className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${card.gradient} blur-2xl rounded-full opacity-40 dark:opacity-60 group-hover:opacity-80 transition-opacity`}
              />

              <div className="relative z-10">
                <div className="p-3 w-fit rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200/90 dark:border-white/10 mb-5 shadow-sm">
                  {iconMap[card.iconName]}
                </div>
                <h4 className="font-heading text-lg font-bold text-slate-900 dark:text-white mb-1">
                  {card.title}
                </h4>
                <p className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400 mb-3">
                  {card.subtitle}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {card.description}
                </p>
              </div>

              <div className="relative z-10 pt-4 mt-4 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400 font-medium">
                <span>VERIFIED FOCUS</span>
                <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
