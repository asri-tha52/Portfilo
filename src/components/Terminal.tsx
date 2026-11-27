import React, { useState, useRef, useEffect } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import {
  Terminal as TermIcon,
  Trash2,
  Command,
} from 'lucide-react';

interface HistoryItem {
  id: string;
  command: string;
  output: React.ReactNode;
}

export const Terminal: React.FC = () => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      id: 'init-1',
      command: 'welcome',
      output: (
        <div className="space-y-1.5 text-slate-300">
          <p className="text-emerald-400 font-bold">
            ✔ Connected to Asritha Moyya's Interactive Digital Shell [v2.4.0-prod]
          </p>
          <p className="text-slate-400 text-xs">
            Type <span className="text-blue-400 font-bold">'help'</span> to see available commands or click the shortcut chips below.
          </p>
        </div>
      ),
    },
  ]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);

  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [history]);

  const quickCommands = [
    'help',
    'about',
    'skills',
    'projects',
    'experience',
    'education',
    'contact',
    'resume',
    'clear',
  ];

  const handleCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    setCommandHistory((prev) => [...prev, cmd]);
    setHistoryIndex(-1);

    if (cmd === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    let output: React.ReactNode = null;

    switch (cmd) {
      case 'help':
        output = (
          <div className="space-y-2 text-xs">
            <p className="text-blue-400 font-bold">Available Commands:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 font-mono">
              <div><span className="text-emerald-400 font-semibold">about</span> : Summary & technical journey</div>
              <div><span className="text-emerald-400 font-semibold">skills</span> : Verified core competencies</div>
              <div><span className="text-emerald-400 font-semibold">projects</span> : Production & AI projects</div>
              <div><span className="text-emerald-400 font-semibold">experience</span> : Internships & trajectory</div>
              <div><span className="text-emerald-400 font-semibold">education</span> : Degree, CGPA & college</div>
              <div><span className="text-emerald-400 font-semibold">certifications</span> : Coursera & NPTEL credentials</div>
              <div><span className="text-emerald-400 font-semibold">leadership</span> : Math Club Technical Lead</div>
              <div><span className="text-emerald-400 font-semibold">contact</span> : Email, phone, location</div>
              <div><span className="text-emerald-400 font-semibold">socials</span> : GitHub, LinkedIn, LeetCode, CodeChef</div>
              <div><span className="text-emerald-400 font-semibold">resume</span> : Download official resume PDF</div>
              <div><span className="text-emerald-400 font-semibold">whoami</span> : Current session info</div>
              <div><span className="text-emerald-400 font-semibold">clear</span> : Clear terminal output</div>
            </div>
          </div>
        );
        break;

      case 'about':
        output = (
          <div className="space-y-2 text-xs">
            <p className="font-bold text-white">{PORTFOLIO_DATA.personal.name} — {PORTFOLIO_DATA.personal.title}</p>
            <p className="text-slate-300 leading-relaxed">{PORTFOLIO_DATA.personal.aboutStory}</p>
            <p className="text-blue-400 font-mono">Current Focus: {PORTFOLIO_DATA.personal.specializations.join(', ')}</p>
          </div>
        );
        break;

      case 'skills':
        output = (
          <div className="space-y-3 text-xs">
            {PORTFOLIO_DATA.skillsCategories.map((cat) => (
              <div key={cat.id}>
                <span className="text-purple-400 font-bold uppercase">{cat.title}:</span>{' '}
                <span className="text-slate-300">
                  {cat.skills.map((s) => s.name).join(' • ')}
                </span>
              </div>
            ))}
          </div>
        );
        break;

      case 'projects':
        output = (
          <div className="space-y-3 text-xs">
            {PORTFOLIO_DATA.projects.map((proj, idx) => (
              <div key={idx} className="p-2.5 rounded-lg bg-white/5 border border-white/5">
                <div className="flex items-center justify-between text-white font-bold">
                  <span>{proj.title}</span>
                  <span className="text-blue-400 font-mono text-[10px]">{proj.duration}</span>
                </div>
                <p className="text-slate-300 text-[11px] mt-1">{proj.description}</p>
                <div className="text-[10px] text-purple-300 font-mono mt-1.5">
                  Stack: {proj.tags.join(' | ')}
                </div>
              </div>
            ))}
          </div>
        );
        break;

      case 'experience':
        output = (
          <div className="space-y-3 text-xs">
            {PORTFOLIO_DATA.experiences.map((exp, idx) => (
              <div key={idx} className="p-2 rounded-lg bg-white/5">
                <span className="text-emerald-400 font-bold">{exp.position}</span> @{' '}
                <span className="text-white font-semibold">{exp.company}</span>{' '}
                <span className="text-slate-400 font-mono">({exp.duration} • {exp.location})</span>
                <ul className="list-disc list-inside text-slate-300 text-[11px] mt-1 space-y-0.5">
                  {exp.responsibilities.slice(0, 2).map((r, rIdx) => (
                    <li key={rIdx}>{r}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        );
        break;

      case 'education':
        output = (
          <div className="space-y-2 text-xs">
            {PORTFOLIO_DATA.education.map((edu, idx) => (
              <div key={idx}>
                <span className="text-blue-400 font-bold">{edu.institution}</span> —{' '}
                <span className="text-white">{edu.degree}</span>{' '}
                <span className="text-emerald-400 font-mono font-bold">({edu.gradeType}: {edu.grade})</span>
              </div>
            ))}
          </div>
        );
        break;

      case 'certifications':
        output = (
          <div className="space-y-1.5 text-xs">
            {PORTFOLIO_DATA.certifications.map((c, idx) => (
              <div key={idx} className="text-slate-300">
                • <strong className="text-white">{c.title}</strong> — {c.issuer} ({c.date})
              </div>
            ))}
          </div>
        );
        break;

      case 'leadership':
        output = (
          <div className="text-xs text-slate-300 space-y-2.5">
            {PORTFOLIO_DATA.leaderships.map((lead, idx) => (
              <div key={idx} className="p-2 rounded bg-white/5 space-y-0.5">
                <p className="text-emerald-400 font-bold">
                  {lead.title} — {lead.organization} <span className="text-slate-400 text-[10px]">({lead.duration})</span>
                </p>
                <p className="text-slate-300 text-[11px]">"{lead.description}"</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'contact':
        output = (
          <div className="space-y-1 text-xs font-mono">
            <div>Email: <a href={`mailto:${PORTFOLIO_DATA.personal.email}`} className="text-blue-400 underline">{PORTFOLIO_DATA.personal.email}</a></div>
            <div>Phone: <a href={`tel:${PORTFOLIO_DATA.personal.phone}`} className="text-emerald-400 underline">+91 {PORTFOLIO_DATA.personal.phone}</a></div>
            <div>Location: <span className="text-slate-300">{PORTFOLIO_DATA.personal.location}</span></div>
          </div>
        );
        break;

      case 'socials':
        output = (
          <div className="space-y-1 text-xs font-mono">
            <div>GitHub: <a href={PORTFOLIO_DATA.socials.github} target="_blank" rel="noreferrer" className="text-purple-400 underline">{PORTFOLIO_DATA.socials.github}</a></div>
            <div>LinkedIn: <a href={PORTFOLIO_DATA.socials.linkedin} target="_blank" rel="noreferrer" className="text-blue-400 underline">{PORTFOLIO_DATA.socials.linkedin}</a></div>
            <div>LeetCode: <a href={PORTFOLIO_DATA.socials.leetcode} target="_blank" rel="noreferrer" className="text-amber-400 underline">{PORTFOLIO_DATA.socials.leetcode}</a></div>
            <div>CodeChef: <a href={PORTFOLIO_DATA.socials.codechef} target="_blank" rel="noreferrer" className="text-orange-400 underline">{PORTFOLIO_DATA.socials.codechef}</a></div>
          </div>
        );
        break;

      case 'resume':
        output = (
          <div className="space-y-1.5 text-xs">
            <p className="text-emerald-400">Initiating resume download...</p>
            <a
              href={PORTFOLIO_DATA.personal.resumeUrl}
              download={PORTFOLIO_DATA.personal.resumeFilename}
              className="text-blue-400 underline font-mono"
            >
              Click here if download did not start automatically ({PORTFOLIO_DATA.personal.resumeFilename})
            </a>
          </div>
        );
        {
          const link = document.createElement('a');
          link.href = PORTFOLIO_DATA.personal.resumeUrl;
          link.download = PORTFOLIO_DATA.personal.resumeFilename;
          link.click();
        }
        break;

      case 'whoami':
        output = (
          <div className="text-xs font-mono text-slate-300">
            visitor@asritha-portfolio-client // IP: Verified Guest // Access: ReadOnly
          </div>
        );
        break;

      default:
        output = (
          <div className="text-xs text-rose-400">
            command not found: '{cmd}'. Type <span className="text-white font-bold">'help'</span> for list of commands.
          </div>
        );
        break;
    }

    setHistory((prev) => [
      ...prev,
      {
        id: `cmd-${Date.now()}-${Math.random()}`,
        command: rawCmd,
        output,
      },
    ]);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length === 0) return;
      const nextIdx = historyIndex + 1 < commandHistory.length ? historyIndex + 1 : historyIndex;
      setHistoryIndex(nextIdx);
      setInput(commandHistory[commandHistory.length - 1 - nextIdx] || '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(commandHistory[commandHistory.length - 1 - nextIdx]);
      } else {
        setHistoryIndex(-1);
        setInput('');
      }
    }
  };

  return (
    <section id="terminal" className="py-14 sm:py-16 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-cyan-500/10 dark:bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-white/5 border border-emerald-200 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-400 text-[11px] font-mono mb-3 shadow-sm">
            <TermIcon className="w-3.5 h-3.5" />
            <span>INTERACTIVE CLI</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-2.5">
            Explore Asritha's Digital Workspace.
          </h2>
          <p className="max-w-lg text-slate-600 dark:text-slate-300 text-xs sm:text-sm">
            Execute terminal commands to inspect resume records, technical competencies, and system architectures.
          </p>
        </div>

        {/* Quick Command Chips */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 mb-5">
          <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1 mr-1">
            <Command className="w-3.5 h-3.5" />
            <span>Quick:</span>
          </span>
          {quickCommands.map((cmd) => (
            <button
              key={cmd}
              onClick={() => handleCommand(cmd)}
              className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-white dark:bg-white/5 hover:bg-blue-50 dark:hover:bg-blue-600/20 text-slate-700 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400 hover:border-blue-400 border border-slate-200 dark:border-white/10 shadow-sm transition-all"
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Terminal Window Card - Stays authentically dark for best developer CLI UX */}
        <div className="rounded-3xl overflow-hidden bg-[#0a0c16] border border-slate-700/50 dark:border-blue-500/30 shadow-2xl flex flex-col font-mono text-left">
          {/* Terminal Title Bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#0f1222] border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
              <span className="ml-2 text-[11px] text-slate-200 font-semibold tracking-wide">
                asritha@workspace: ~/portfolio
              </span>
            </div>

            <div className="flex items-center gap-3 text-slate-400">
              <button
                onClick={() => setHistory([])}
                className="hover:text-rose-400 transition-colors"
                title="Clear terminal"
                aria-label="Clear terminal"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Terminal Content Screen */}
          <div
            className="p-4 sm:p-5 min-h-[260px] max-h-[360px] overflow-y-auto space-y-3.5"
            onClick={() => inputRef.current?.focus()}
          >
            {history.map((item) => (
              <div key={item.id} className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-cyan-400 font-bold">asritha@portfolio:~$</span>
                  <span className="text-white font-semibold">{item.command}</span>
                </div>
                <div className="pl-4 text-xs">{item.output}</div>
              </div>
            ))}

            {/* Live Prompt Line */}
            <div className="flex items-center gap-2 text-xs pt-1">
              <span className="text-cyan-400 font-bold shrink-0">asritha@portfolio:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="type a command (e.g. help, skills, projects)..."
                className="w-full bg-transparent text-white focus:outline-none font-mono text-xs placeholder:text-slate-500 caret-blue-400"
                autoComplete="off"
                spellCheck="false"
              />
            </div>

            <div ref={terminalEndRef} />
          </div>

          {/* Terminal Footer */}
          <div className="px-5 py-2.5 bg-[#090b14] border-t border-white/5 flex items-center justify-between text-[11px] text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Shell Connected: Bash 5.2.15
            </span>
            <span>Press Enter ↵ to run</span>
          </div>
        </div>
      </div>
    </section>
  );
};
