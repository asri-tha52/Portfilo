import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import type { Project } from '../data/portfolio';
import { ProjectModal } from './ProjectModal';
import {
  ExternalLink,
  FolderGit2,
  Calendar,
  ArrowUpRight,
  Search,
} from 'lucide-react';
import { GithubIcon } from './SocialIcons';

export const Projects: React.FC = () => {
  const { projects } = PORTFOLIO_DATA;
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Custom high-fidelity mock UI renderer for each project preview
  const renderProjectVisual = (project: Project) => {
    if (project.id === 'ai-cv-search-engine') {
      return (
        <div className="w-full h-56 sm:h-64 rounded-2xl bg-[#080b15] border border-blue-500/30 p-4 font-mono text-[11px] flex flex-col justify-between overflow-hidden shadow-inner relative group-hover:border-blue-400 transition-colors">
          {/* Top Window Bar */}
          <div className="flex items-center justify-between pb-2 border-b border-white/10">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
            </div>
            <span className="text-[10px] text-slate-400">rag_evaluator // mcp_agent.py</span>
            <span className="px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 text-[9px]">ONLINE</span>
          </div>

          {/* Center: Search Query & Candidates */}
          <div className="space-y-2 py-2">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-300">
              <Search className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              <span className="truncate">"Senior AI Engineer with RAG & PostgreSQL experience"</span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[10px]">
              <div className="p-2 rounded-lg bg-blue-900/30 border border-blue-500/30">
                <div className="flex items-center justify-between text-blue-300 font-bold">
                  <span>Candidate #1042</span>
                  <span className="text-emerald-400">98.4% Match</span>
                </div>
                <div className="text-slate-400 text-[9px] mt-0.5">Semantic Vector Distance: 0.12</div>
              </div>
              <div className="p-2 rounded-lg bg-slate-900/40 border border-white/10">
                <div className="flex items-center justify-between text-slate-200">
                  <span>Candidate #0893</span>
                  <span className="text-cyan-400">92.1% Match</span>
                </div>
                <div className="text-slate-400 text-[9px] mt-0.5">Role: Backend Specialist</div>
              </div>
            </div>
          </div>

          {/* Bottom RBAC Indicator */}
          <div className="flex items-center justify-between text-[10px] text-slate-400 pt-2 border-t border-white/10">
            <span className="text-purple-400 font-semibold">RBAC: Admin | Recruiter | Auditor</span>
            <span className="text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Parsed 1,250+ CVs
            </span>
          </div>
        </div>
      );
    }

    if (project.id === 'reachinbox-email-scheduler') {
      return (
        <div className="w-full h-56 sm:h-64 rounded-2xl bg-[#090b14] border border-purple-500/30 p-4 font-mono text-[11px] flex flex-col justify-between overflow-hidden shadow-inner relative group-hover:border-purple-400 transition-colors">
          {/* Top Window Bar */}
          <div className="flex items-center justify-between pb-2 border-b border-white/10">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
            </div>
            <span className="text-[10px] text-purple-300">BullMQ :: Redis Distributed Worker</span>
            <span className="px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 text-[9px]">CONCURRENCY x8</span>
          </div>

          {/* Live Metrics Grid */}
          <div className="grid grid-cols-3 gap-2 py-2 text-center">
            <div className="p-2 rounded-xl bg-purple-950/40 border border-purple-500/30">
              <div className="text-lg font-bold text-white">45,210</div>
              <div className="text-[9px] text-purple-300 uppercase">Processed</div>
            </div>
            <div className="p-2 rounded-xl bg-blue-950/40 border border-blue-500/30">
              <div className="text-lg font-bold text-cyan-400">99.98%</div>
              <div className="text-[9px] text-blue-300 uppercase">Rate Limited OK</div>
            </div>
            <div className="p-2 rounded-xl bg-emerald-950/40 border border-emerald-500/30">
              <div className="text-lg font-bold text-emerald-400">0 Fails</div>
              <div className="text-[9px] text-emerald-300 uppercase">Auto-Rescheduled</div>
            </div>
          </div>

          {/* Worker Pipeline logs */}
          <div className="px-3 py-1.5 rounded-lg bg-black/50 border border-white/5 text-[9px] text-slate-400 flex items-center justify-between">
            <span className="text-emerald-400 truncate">⚡ BullBoard Monitoring Active // Elasticsearch Log Sync</span>
            <span className="text-slate-500">Docker</span>
          </div>

          {/* Bottom */}
          <div className="flex items-center justify-between text-[10px] text-slate-400 pt-2 border-t border-white/10">
            <span className="text-blue-400">Multi-Sender SMTP Pool</span>
            <span className="text-purple-400">Token-Bucket Rate Limiter</span>
          </div>
        </div>
      );
    }

    // AyurSathi AI
    return (
      <div className="w-full h-56 sm:h-64 rounded-2xl bg-[#061014] border border-cyan-500/30 p-4 font-mono text-[11px] flex flex-col justify-between overflow-hidden shadow-inner relative group-hover:border-cyan-400 transition-colors">
        {/* Top Window Bar */}
        <div className="flex items-center justify-between pb-2 border-b border-white/10">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <span className="text-[10px] text-cyan-300">ayursathi_ai // context_recommender.tsx</span>
          <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[9px]">ACTIVE</span>
        </div>

        {/* Suggestion Card */}
        <div className="p-3 rounded-xl bg-cyan-950/30 border border-cyan-500/30 space-y-1.5">
          <div className="flex items-center justify-between text-cyan-300 font-bold text-xs">
            <span>Contextual Wellness Plan</span>
            <span className="text-emerald-400 text-[10px]">AI Heuristic v2</span>
          </div>
          <p className="text-[10px] text-slate-300 font-sans leading-relaxed">
            "Recommended morning hydration & balanced diet plan dynamically tuned to sleep quality score of 8.4/10."
          </p>
        </div>

        {/* Bottom Features */}
        <div className="flex items-center justify-between text-[10px] text-slate-400 pt-2 border-t border-white/10">
          <span className="text-emerald-400">Personalized Diet Vectors</span>
          <span className="text-cyan-400">Responsive React UI</span>
        </div>
      </div>
    );
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill border border-blue-500/30 text-blue-400 text-xs font-mono mb-4">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>PRODUCTION & APPLIED SYSTEMS</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-white light:text-slate-900 mb-4">
            Featured Engineering Projects.
          </h2>
          <p className="max-w-2xl text-slate-300 light:text-slate-600 text-sm sm:text-base">
            Architected and delivered end-to-end applications demonstrating AI-powered semantic search, asynchronous distributed queues, and intelligent user experiences.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div
              key={project.id}
              className="p-6 rounded-3xl glass-panel glass-panel-hover border border-white/10 light:border-slate-200 flex flex-col justify-between group transition-all duration-300"
            >
              <div>
                {/* Visual Screenshot / Live UI Preview Mockup */}
                <div className="mb-6 relative">
                  {renderProjectVisual(project)}
                  <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-slate-900/80 backdrop-blur-md text-[10px] font-mono text-slate-300 border border-white/10">
                    PROJECT 0{idx + 1}
                  </span>
                </div>

                {/* Duration */}
                <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-2">
                  <Calendar className="w-3.5 h-3.5 text-blue-400" />
                  <span>{project.duration}</span>
                </div>

                {/* Project Title */}
                <h3 className="font-heading text-xl font-bold text-white light:text-slate-900 mb-3 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-300 light:text-slate-600 leading-relaxed mb-5">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/5 light:bg-slate-100 text-slate-300 light:text-slate-700 border border-white/10 light:border-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-white/10 light:border-slate-200 flex flex-col gap-2.5">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold text-white bg-blue-600/30 hover:bg-blue-600 border border-blue-500/40 transition-all hover:scale-[1.02]"
                >
                  <span>View Project Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold text-slate-200 light:text-slate-800 bg-white/5 light:bg-slate-100 hover:bg-white/10 border border-white/10 transition-all"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-blue-400" />
                    <span>Live Demo</span>
                  </a>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold text-slate-200 light:text-slate-800 bg-white/5 light:bg-slate-100 hover:bg-white/10 border border-white/10 transition-all"
                  >
                    <GithubIcon className="w-3.5 h-3.5 text-purple-400" />
                    <span>Source</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Deep-dive Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
