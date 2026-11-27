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
  MapPin,
  Leaf,
} from 'lucide-react';
import { GithubIcon } from './SocialIcons';

export const Projects: React.FC = () => {
  const { projects } = PORTFOLIO_DATA;
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Custom high-fidelity mock UI renderer for each project preview
  const renderProjectVisual = (project: Project) => {
    if (project.id === 'ai-cv-search-engine') {
      return (
        <div className="w-full h-48 sm:h-52 rounded-2xl bg-slate-900 dark:bg-[#080b15] border border-blue-500/30 p-4 font-mono text-[11px] flex flex-col justify-between overflow-hidden shadow-inner relative group-hover:border-blue-400 transition-colors text-left">
          <div className="flex items-center justify-between pb-2 border-b border-white/10">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
            </div>
            <span className="text-[10px] text-slate-300">rag_evaluator // mcp_agent.py</span>
            <span className="px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 text-[9px] font-bold">ONLINE</span>
          </div>

          <div className="space-y-2 py-2">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 border border-white/15 text-slate-200">
              <Search className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              <span className="truncate">"Senior AI Engineer with RAG & PostgreSQL experience"</span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[10px]">
              <div className="p-2 rounded-lg bg-blue-900/40 border border-blue-400/40">
                <div className="flex items-center justify-between text-blue-200 font-bold">
                  <span>Candidate #1042</span>
                  <span className="text-emerald-400">98.4% Match</span>
                </div>
                <div className="text-slate-300 text-[9px] mt-0.5">Semantic Vector Distance: 0.12</div>
              </div>
              <div className="p-2 rounded-lg bg-white/5 border border-white/10">
                <div className="flex items-center justify-between text-slate-200 font-semibold">
                  <span>Candidate #0893</span>
                  <span className="text-cyan-400">92.1% Match</span>
                </div>
                <div className="text-slate-300 text-[9px] mt-0.5">Role: Backend Specialist</div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] text-slate-300 pt-2 border-t border-white/10">
            <span className="text-purple-300 font-semibold">RBAC: Admin | Recruiter | Auditor</span>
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
        <div className="w-full h-48 sm:h-52 rounded-2xl bg-slate-900 dark:bg-[#090b14] border border-purple-500/30 p-4 font-mono text-[11px] flex flex-col justify-between overflow-hidden shadow-inner relative group-hover:border-purple-400 transition-colors text-left">
          <div className="flex items-center justify-between pb-2 border-b border-white/10">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
            </div>
            <span className="text-[10px] text-purple-300 font-semibold">BullMQ :: Redis Distributed Worker</span>
            <span className="px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 text-[9px] font-bold">CONCURRENCY x8</span>
          </div>

          <div className="grid grid-cols-3 gap-2 py-2 text-center">
            <div className="p-2 rounded-xl bg-purple-950/60 border border-purple-500/30">
              <div className="text-lg font-bold text-white">45,210</div>
              <div className="text-[9px] text-purple-300 uppercase font-semibold">Processed</div>
            </div>
            <div className="p-2 rounded-xl bg-blue-950/60 border border-blue-500/30">
              <div className="text-lg font-bold text-cyan-400">99.98%</div>
              <div className="text-[9px] text-blue-300 uppercase font-semibold">Rate Limited OK</div>
            </div>
            <div className="p-2 rounded-xl bg-emerald-950/60 border border-emerald-500/30">
              <div className="text-lg font-bold text-emerald-400">0 Fails</div>
              <div className="text-[9px] text-emerald-300 uppercase font-semibold">Auto-Rescheduled</div>
            </div>
          </div>

          <div className="px-3 py-1.5 rounded-lg bg-black/60 border border-white/10 text-[9px] text-slate-300 flex items-center justify-between">
            <span className="text-emerald-400 truncate">⚡ BullBoard Monitoring Active // Elasticsearch Log Sync</span>
            <span className="text-slate-400">Docker</span>
          </div>

          <div className="flex items-center justify-between text-[10px] text-slate-300 pt-2 border-t border-white/10">
            <span className="text-blue-300">Multi-Sender SMTP Pool</span>
            <span className="text-purple-300">Token-Bucket Rate Limiter</span>
          </div>
        </div>
      );
    }

    if (project.id === 'live-location-tracker-pro') {
      return (
        <div className="w-full h-48 sm:h-52 rounded-2xl bg-slate-900 dark:bg-[#0c0d16] border border-amber-500/30 p-4 font-mono text-[11px] flex flex-col justify-between overflow-hidden shadow-inner relative group-hover:border-amber-400 transition-colors text-left">
          <div className="flex items-center justify-between pb-2 border-b border-white/10">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
            </div>
            <span className="text-[10px] text-amber-300 font-semibold">Socket.io // Leaflet Map Stream</span>
            <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[9px] font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
              LIVE
            </span>
          </div>

          {/* Real-time Map Radar Preview */}
          <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/30 space-y-2 relative overflow-hidden">
            <div className="flex items-center justify-between text-[10px]">
              <span className="text-slate-300 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                Lat: 18.4621° N, Lon: 83.6624° E
              </span>
              <span className="text-emerald-400 font-bold">14ms Ping</span>
            </div>
            <div className="h-10 w-full rounded-lg bg-black/40 border border-white/10 flex items-center justify-center relative">
              <div className="w-3 h-3 rounded-full bg-amber-400 shadow-[0_0_12px_#f59e0b] animate-pulse" />
              <span className="text-[9px] text-slate-400 ml-2">Device #1 Active (Broadcasting via WebSockets)</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] text-slate-300 pt-2 border-t border-white/10">
            <span className="text-amber-300 font-semibold">Node.js + Socket.io Server</span>
            <span className="text-emerald-400">Continuous GPS Stream</span>
          </div>
        </div>
      );
    }

    if (project.id === 'medical-plant-detection') {
      return (
        <div className="w-full h-48 sm:h-52 rounded-2xl bg-slate-900 dark:bg-[#07130f] border border-emerald-500/30 p-4 font-mono text-[11px] flex flex-col justify-between overflow-hidden shadow-inner relative group-hover:border-emerald-400 transition-colors text-left">
          <div className="flex items-center justify-between pb-2 border-b border-white/10">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
            </div>
            <span className="text-[10px] text-emerald-300 font-semibold">leaf_classifier // cnn_model.h5</span>
            <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[9px] font-bold">INFERENCE READY</span>
          </div>

          {/* CNN Scanner Card */}
          <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 space-y-1.5">
            <div className="flex items-center justify-between text-emerald-300 font-bold text-xs">
              <span className="flex items-center gap-1.5">
                <Leaf className="w-3.5 h-3.5 text-emerald-400" />
                Plant Disease Detection
              </span>
              <span className="text-emerald-400 text-[10px]">96.8% Accuracy</span>
            </div>
            <p className="text-[10px] text-slate-200 font-sans leading-relaxed">
              OpenCV leaf contour extraction, normalization, and CNN multi-class disease diagnosis.
            </p>
          </div>

          <div className="flex items-center justify-between text-[10px] text-slate-300 pt-2 border-t border-white/10">
            <span className="text-emerald-300">TensorFlow / Keras CNN</span>
            <span className="text-cyan-300">Data Augmentation</span>
          </div>
        </div>
      );
    }

    // AyurSathi AI
    return (
      <div className="w-full h-48 sm:h-52 rounded-2xl bg-slate-900 dark:bg-[#061014] border border-cyan-500/30 p-4 font-mono text-[11px] flex flex-col justify-between overflow-hidden shadow-inner relative group-hover:border-cyan-400 transition-colors text-left">
        <div className="flex items-center justify-between pb-2 border-b border-white/10">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
          </div>
          <span className="text-[10px] text-cyan-300 font-semibold">ayursathi_ai // context_recommender.tsx</span>
          <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[9px] font-bold">ACTIVE</span>
        </div>

        <div className="p-3 rounded-xl bg-cyan-950/50 border border-cyan-500/40 space-y-1.5">
          <div className="flex items-center justify-between text-cyan-300 font-bold text-xs">
            <span>Contextual Wellness Plan</span>
            <span className="text-emerald-400 text-[10px]">AI Heuristic v2</span>
          </div>
          <p className="text-[10px] text-slate-200 font-sans leading-relaxed">
            "Recommended morning hydration & balanced diet plan dynamically tuned to sleep quality score of 8.4/10."
          </p>
        </div>

        <div className="flex items-center justify-between text-[10px] text-slate-300 pt-2 border-t border-white/10">
          <span className="text-emerald-400">Personalized Diet Vectors</span>
          <span className="text-cyan-300">Responsive React UI</span>
        </div>
      </div>
    );
  };

  return (
    <section id="projects" className="py-14 sm:py-16 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-blue-500/10 dark:bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-white/5 border border-blue-200 dark:border-blue-500/30 text-blue-700 dark:text-blue-400 text-[11px] font-mono mb-3 shadow-sm">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>PRODUCTION & APPLIED SYSTEMS</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3">
            Featured Engineering Projects.
          </h2>
          <p className="max-w-2xl text-slate-600 dark:text-slate-300 text-xs sm:text-sm">
            Architected and delivered end-to-end applications demonstrating AI-powered semantic search, asynchronous distributed queues, computer vision, and real-time WebSocket systems.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <div
              key={project.id}
              className="p-5 rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 shadow-lg shadow-slate-900/5 dark:shadow-none flex flex-col justify-between group transition-all duration-300 hover:border-blue-400/50 text-left"
            >
              <div>
                {/* Visual Screenshot / Live UI Preview Mockup */}
                <div className="mb-4 relative">
                  {renderProjectVisual(project)}
                  <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-slate-950/80 backdrop-blur-md text-[10px] font-mono text-white border border-white/20">
                    PROJECT 0{idx + 1}
                  </span>
                </div>

                {/* Duration & Status Badge */}
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400 mb-2">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                    <span>{project.duration}</span>
                  </div>
                  {project.statusBadge && (
                    <span
                      className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                        project.inProgress
                          ? 'bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-500/30'
                          : 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-500/30'
                      }`}
                    >
                      {project.statusBadge}
                    </span>
                  )}
                </div>

                {/* Project Title */}
                <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3.5 border-t border-slate-200 dark:border-white/10 flex flex-col gap-2">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="w-full inline-flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 shadow-md transition-all hover:scale-[1.02]"
                >
                  <span>View Project Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-1.5 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 transition-all"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                    <span>{project.inProgress ? 'GitHub (In Dev)' : 'Live Demo'}</span>
                  </a>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-1.5 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 transition-all"
                  >
                    <GithubIcon className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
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
