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
    GraduationCap: <GraduationCap className="w-6 h-6 text-blue-400" />,
    Server: <Server className="w-6 h-6 text-purple-400" />,
    Cpu: <Cpu className="w-6 h-6 text-cyan-400" />,
    ShieldCheck: <ShieldCheck className="w-6 h-6 text-emerald-400" />,
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background ambient accents */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill border border-blue-500/30 text-blue-400 text-xs font-mono mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>DISCOVER MY JOURNEY</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-white light:text-slate-900 mb-4">
            Beyond the Code.
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" />
        </div>

        {/* Narrative & Profile Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          {/* Main Story Narrative */}
          <div className="lg:col-span-8 p-8 rounded-3xl glass-panel border border-white/10 light:border-slate-200 flex flex-col justify-between">
            <div className="space-y-6 text-slate-300 light:text-slate-700 text-base sm:text-lg leading-relaxed">
              <p>
                I am a Computer Science undergraduate at <strong className="text-white light:text-slate-950 font-semibold">GMR Institute of Technology</strong> with a CGPA of <strong className="text-blue-400 light:text-blue-600 font-bold">9.07</strong>. My technical interests center around Python backend development, Generative AI, and intelligent application development.
              </p>
              <p>
                I work with technologies such as <span className="text-purple-300 light:text-purple-700 font-medium">FastAPI, PostgreSQL, Redis, Docker</span>, and modern AI frameworks to develop practical software solutions.
              </p>
              <p>
                I am particularly interested in building <span className="text-cyan-300 light:text-cyan-700 font-medium">RAG pipelines, integrating LLMs</span>, and designing reliable backend systems.
              </p>
              <p className="border-l-2 border-blue-500 pl-4 italic text-slate-400 light:text-slate-600 text-base">
                "I believe in continuous learning, problem-solving, and building technology that creates real-world value."
              </p>
            </div>

            {/* Quick Contact & Location Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 mt-6 border-t border-white/10 light:border-slate-200 text-xs">
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 light:bg-slate-100">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                <span className="text-slate-300 light:text-slate-700 font-medium truncate">
                  {personal.location}
                </span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 light:bg-slate-100">
                <Mail className="w-4 h-4 text-purple-400 shrink-0" />
                <a
                  href={`mailto:${personal.email}`}
                  className="text-slate-300 light:text-slate-700 hover:text-blue-400 font-medium truncate"
                >
                  {personal.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 light:bg-slate-100">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={`tel:${personal.phone}`}
                  className="text-slate-300 light:text-slate-700 hover:text-emerald-400 font-medium truncate"
                >
                  +91 {personal.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Real Photo Profile Card */}
          <div className="lg:col-span-4 p-6 rounded-3xl glass-panel border border-white/10 light:border-slate-200 flex flex-col items-center text-center justify-between">
            <div className="relative mb-4 group">
              <div className="w-36 h-36 rounded-2xl overflow-hidden border-2 border-blue-500/50 shadow-xl relative">
                <img
                  src={personal.photoUrl}
                  alt={personal.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 px-2.5 py-1 rounded-full bg-blue-600 text-white font-mono text-[10px] font-bold shadow-md">
                B.Tech '27
              </div>
            </div>

            <div className="mb-4">
              <h3 className="font-heading text-xl font-bold text-white light:text-slate-900">
                {personal.name}
              </h3>
              <p className="font-mono text-xs text-blue-400 light:text-blue-600 mt-1">
                {personal.title}
              </p>
              <p className="text-xs text-slate-400 light:text-slate-500 mt-2">
                GMR Institute of Technology • Rajam, AP
              </p>
            </div>

            <a
              href={personal.resumeUrl}
              download={personal.resumeFilename}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 transition-all shadow-md"
            >
              <Download className="w-3.5 h-3.5" />
              Download Resume
            </a>
          </div>
        </div>

        {/* 4 Premium Bento Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {aboutBentoCards.map((card, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl glass-panel glass-panel-hover border border-white/10 light:border-slate-200 flex flex-col justify-between relative overflow-hidden group"
            >
              <div
                className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${card.gradient} blur-2xl rounded-full opacity-60 group-hover:opacity-100 transition-opacity`}
              />

              <div className="relative z-10">
                <div className="p-3 w-fit rounded-2xl bg-white/5 light:bg-slate-100 border border-white/10 light:border-slate-200 mb-5">
                  {iconMap[card.iconName]}
                </div>
                <h4 className="font-heading text-lg font-bold text-white light:text-slate-900 mb-1">
                  {card.title}
                </h4>
                <p className="font-mono text-xs text-blue-400 light:text-blue-600 mb-3">
                  {card.subtitle}
                </p>
                <p className="text-xs text-slate-300 light:text-slate-600 leading-relaxed">
                  {card.description}
                </p>
              </div>

              <div className="relative z-10 pt-4 mt-4 border-t border-white/5 light:border-slate-200 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>VERIFIED FOCUS</span>
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
