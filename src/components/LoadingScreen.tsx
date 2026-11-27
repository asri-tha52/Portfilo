import React, { useEffect, useState } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsFading(true);
          setTimeout(() => {
            onComplete();
          }, 500);
          return 100;
        }
        const increment = Math.floor(Math.random() * 18) + 12;
        return Math.min(prev + increment, 100);
      });
    }, 90);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#070911] transition-opacity duration-500 ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Ambient background glow */}
      <div className="absolute w-72 h-72 rounded-full bg-blue-600/15 blur-3xl animate-pulse pointer-events-none" />

      {/* Cybernetic AM Monogram Frame */}
      <div className="relative flex items-center justify-center w-28 h-28 mb-8">
        {/* Animated outer spinning rings */}
        <div className="absolute inset-0 rounded-2xl border border-blue-500/20 animate-spin" style={{ animationDuration: '6s' }} />
        <div className="absolute inset-1 rounded-2xl border-2 border-dashed border-purple-500/30 animate-spin" style={{ animationDuration: '10s', animationDirection: 'reverse' }} />

        {/* Inner Glass badge */}
        <div className="relative flex items-center justify-center w-20 h-20 rounded-xl bg-slate-900/90 border border-blue-500/40 shadow-[0_0_30px_rgba(59,130,246,0.3)]">
          <span className="font-heading text-3xl font-extrabold tracking-wider bg-gradient-to-br from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
            AM
          </span>
        </div>
      </div>

      {/* Title & subtitle */}
      <h2 className="font-heading text-lg font-semibold tracking-widest text-slate-200 uppercase mb-2">
        Asritha Moyya
      </h2>
      <p className="font-mono text-xs text-blue-400/90 tracking-wider mb-6">
        INITIALIZING DIGITAL WORKSPACE...
      </p>

      {/* High-tech Progress bar */}
      <div className="w-56 h-1.5 rounded-full bg-slate-800/80 overflow-hidden border border-white/5 relative">
        <div
          className="h-full bg-gradient-to-r from-blue-500 via-indigo-400 to-cyan-400 transition-all duration-150 ease-out rounded-full"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Progress percentage */}
      <div className="mt-3 font-mono text-xs text-slate-400 flex items-center gap-2">
        <span>{progress}%</span>
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
      </div>
    </div>
  );
};
