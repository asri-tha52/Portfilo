import React, { useEffect } from 'react';
import type { Project } from '../data/portfolio';
import {
  X,
  ExternalLink,
  Calendar,
  CheckCircle2,
  Cpu,
  Layers,
} from 'lucide-react';
import { GithubIcon } from './SocialIcons';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 bg-black/80 backdrop-blur-md transition-opacity duration-300 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl my-8 rounded-3xl bg-[#0d101d] light:bg-white border border-white/20 light:border-slate-300 shadow-2xl p-6 sm:p-8 overflow-hidden text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Ambient Top Glow */}
        <div
          className={`absolute top-0 right-0 w-80 h-40 bg-gradient-to-bl ${project.colorScheme.gradient} blur-3xl pointer-events-none opacity-70`}
        />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full glass-pill text-slate-300 light:text-slate-700 hover:text-white light:hover:text-black hover:bg-white/10 transition-colors z-10"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Duration & Tag */}
        <div className="flex items-center gap-3 text-xs font-mono text-slate-400 mb-3">
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-blue-400" />
            {project.duration}
          </span>
          <span>•</span>
          <span className="text-blue-400 font-semibold">FEATURED PROJECT</span>
        </div>

        {/* Title */}
        <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-white light:text-slate-900 mb-4">
          {project.title}
        </h3>

        {/* Overview */}
        <p className="text-sm sm:text-base text-slate-300 light:text-slate-700 leading-relaxed mb-6">
          "{project.description}"
        </p>

        {/* Technology Pills */}
        <div className="mb-6">
          <h4 className="font-mono text-xs text-slate-400 mb-2.5 uppercase tracking-wider flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-blue-400" />
            <span>Technologies & Tools</span>
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-lg text-xs font-medium bg-blue-500/15 border border-blue-500/30 text-blue-300 light:text-blue-800"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Key Contributions */}
        <div className="mb-6">
          <h4 className="font-mono text-xs text-slate-400 mb-2.5 uppercase tracking-wider flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Key Contributions & Implementation</span>
          </h4>
          <ul className="space-y-2">
            {project.contributions.map((bullet, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 light:text-slate-700"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 shrink-0" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Architectural Highlights */}
        {project.architectureHighlights && (
          <div className="mb-8 p-4 rounded-2xl bg-white/5 light:bg-slate-100 border border-white/10 light:border-slate-200">
            <h4 className="font-mono text-xs text-blue-400 light:text-blue-600 mb-2 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5" />
              <span>System & Engineering Architecture</span>
            </h4>
            <ul className="space-y-1.5">
              {project.architectureHighlights.map((arch, idx) => (
                <li
                  key={idx}
                  className="text-xs text-slate-300 light:text-slate-600 flex items-center gap-2"
                >
                  <span className="text-emerald-400 text-xs">✓</span>
                  <span>{arch}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/10 light:border-slate-200">
          <a
            href={project.liveDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-md transition-all hover:scale-105"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Open Live Demo</span>
          </a>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-200 light:text-slate-800 glass-panel hover:bg-white/10 transition-all hover:scale-105"
          >
            <GithubIcon className="w-4 h-4" />
            <span>View Source Code</span>
          </a>
        </div>
      </div>
    </div>
  );
};
