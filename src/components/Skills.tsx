import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import {
  Code,
  Cpu,
  Server,
  Database,
  Layers,
  Sparkles,
} from 'lucide-react';

export const Skills: React.FC = () => {
  const { skillsCategories } = PORTFOLIO_DATA;
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filterTabs = [
    { id: 'all', label: 'All Capabilities' },
    { id: 'ai-genai', label: 'AI & GenAI' },
    { id: 'backend', label: 'Backend Engineering' },
    { id: 'languages', label: 'Languages' },
    { id: 'databases-tools', label: 'DBs & Infrastructure' },
  ];

  const categoryIcons: Record<string, React.ReactNode> = {
    languages: <Code className="w-5 h-5 text-blue-400" />,
    'ai-genai': <Cpu className="w-5 h-5 text-purple-400" />,
    backend: <Server className="w-5 h-5 text-cyan-400" />,
    'databases-tools': <Database className="w-5 h-5 text-emerald-400" />,
  };

  const displayedCategories =
    activeCategory === 'all'
      ? skillsCategories
      : skillsCategories.filter((cat) => cat.id === activeCategory);

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill border border-purple-500/30 text-purple-400 text-xs font-mono mb-4">
            <Layers className="w-3.5 h-3.5" />
            <span>TECHNICAL ARSENAL</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-white light:text-slate-900 mb-4">
            Engineering Skillset.
          </h2>
          <p className="max-w-2xl text-slate-300 light:text-slate-600 text-sm sm:text-base">
            Verified technical competencies across AI architecture, asynchronous backend systems, databases, and modern developer tooling.
          </p>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterTabs.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(59,130,246,0.5)] scale-105'
                    : 'glass-panel text-slate-300 light:text-slate-700 hover:text-white light:hover:text-black hover:border-blue-500/30'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Bento Grid of Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {displayedCategories.map((category) => (
            <div
              key={category.id}
              className="p-8 rounded-3xl glass-panel glass-panel-hover border border-white/10 light:border-slate-200 relative overflow-hidden transition-all duration-300 group"
            >
              {/* Category Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-white/5 light:bg-slate-100 border border-white/10 light:border-slate-200">
                    {categoryIcons[category.id] || <Sparkles className="w-5 h-5 text-blue-400" />}
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-white light:text-slate-900">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-400 light:text-slate-500">
                      {category.skills.length} core proficiencies
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-300 light:text-slate-600 mb-6 leading-relaxed">
                {category.description}
              </p>

              {/* Skills Interactive Badges */}
              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className={`group/skill relative flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium transition-all duration-300 ${
                      skill.highlight
                        ? 'bg-blue-500/15 border border-blue-500/40 text-blue-200 light:text-blue-900 hover:border-blue-400 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)]'
                        : 'bg-white/5 light:bg-slate-100/90 border border-white/10 light:border-slate-300 text-slate-200 light:text-slate-800 hover:border-white/25 hover:bg-white/10'
                    }`}
                  >
                    {skill.highlight && (
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                    )}
                    <span className="font-semibold">{skill.name}</span>
                    <span className="text-[10px] font-mono text-slate-400 light:text-slate-500 opacity-80 border-l border-white/10 light:border-slate-300 pl-1.5">
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
