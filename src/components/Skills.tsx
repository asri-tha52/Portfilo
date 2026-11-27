import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import {
  Code,
  Cpu,
  Server,
  Database,
  Layers,
  Sparkles,
  Palette,
} from 'lucide-react';

export const Skills: React.FC = () => {
  const { skillsCategories } = PORTFOLIO_DATA;
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filterTabs = [
    { id: 'all', label: 'All Capabilities' },
    { id: 'ai-genai', label: 'AI & GenAI' },
    { id: 'backend', label: 'Backend Engineering' },
    { id: 'frontend', label: 'Frontend & UI' },
    { id: 'languages', label: 'Languages' },
    { id: 'databases-tools', label: 'DBs, DevOps & Tools' },
  ];

  const categoryIcons: Record<string, React.ReactNode> = {
    languages: <Code className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
    'ai-genai': <Cpu className="w-5 h-5 text-purple-600 dark:text-purple-400" />,
    backend: <Server className="w-5 h-5 text-sky-600 dark:text-cyan-400" />,
    frontend: <Palette className="w-5 h-5 text-pink-600 dark:text-pink-400" />,
    'databases-tools': <Database className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
  };

  const displayedCategories =
    activeCategory === 'all'
      ? skillsCategories
      : skillsCategories.filter((cat) => cat.id === activeCategory);

  return (
    <section id="skills" className="py-14 sm:py-16 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-purple-500/10 dark:bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 dark:bg-white/5 border border-purple-200 dark:border-purple-500/30 text-purple-700 dark:text-purple-400 text-[11px] font-mono mb-3 shadow-sm">
            <Layers className="w-3.5 h-3.5" />
            <span>TECHNICAL ARSENAL</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3">
            Engineering Skillset.
          </h2>
          <p className="max-w-2xl text-slate-600 dark:text-slate-300 text-xs sm:text-sm">
            Verified technical competencies across AI architecture, asynchronous backend systems, databases, and modern developer tooling.
          </p>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {filterTabs.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-300 ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 scale-105'
                    : 'bg-white dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Bento Grid of Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
          {displayedCategories.map((category) => (
            <div
              key={category.id}
              className="p-6 rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 shadow-lg shadow-slate-900/5 dark:shadow-none relative overflow-hidden transition-all duration-300 group hover:border-blue-400/50"
            >
              {/* Category Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/90 dark:border-white/10 shadow-sm">
                    {categoryIcons[category.id] || <Sparkles className="w-5 h-5 text-blue-600" />}
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                      {category.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {category.skills.length} core proficiencies
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                {category.description}
              </p>

              {/* Skills Interactive Badges */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className={`group/skill relative flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-semibold transition-all duration-300 ${
                      skill.highlight
                        ? 'bg-blue-50 dark:bg-blue-500/15 border border-blue-200 dark:border-blue-500/40 text-blue-800 dark:text-blue-200 hover:border-blue-400 shadow-sm'
                        : 'bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-200 hover:border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    {skill.highlight && (
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 animate-pulse" />
                    )}
                    <span>{skill.name}</span>
                    <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 border-l border-slate-200 dark:border-white/10 pl-1.5">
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
