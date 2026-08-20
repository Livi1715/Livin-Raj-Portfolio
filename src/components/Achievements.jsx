import React from 'react';
import { 
  Trophy, 
  Award, 
  Sparkles, 
  Star, 
  Calendar, 
  Building2, 
  CheckCircle2,
  Medal
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { portfolioData } from '../data/portfolioData';

export default function Achievements() {
  const { achievements } = portfolioData;

  const triggerCelebration = () => {
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#38bdf8', '#fbbf24', '#f59e0b', '#6366f1', '#10b981']
    });
  };

  return (
    <section id="achievements" className="py-20 relative bg-slate-950/40">
      {/* Amber/Gold background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono mb-3">
            <Trophy className="w-3.5 h-3.5" />
            <span>Honors & Recognitions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Awards & <span className="text-gradient-gold">Achievements</span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            Honored for academic distinction, discipline, and exemplary performance.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-amber-500 to-yellow-400 mx-auto mt-4 rounded-full" />
        </div>

        {/* Award Showcase Card */}
        <div className="space-y-6">
          {achievements.map((item, idx) => (
            <div
              key={idx}
              className="glass-card rounded-3xl p-6 sm:p-10 border border-amber-500/30 bg-gradient-to-br from-amber-950/15 via-slate-900/90 to-slate-900/80 shadow-2xl shadow-amber-950/20 relative overflow-hidden group hover:border-amber-400/60 transition-all duration-300"
            >
              {/* Decorative background rays */}
              <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-500"></div>

              <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
                {/* Trophy Medal Graphic */}
                <div 
                  onClick={triggerCelebration}
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-gradient-to-tr from-amber-500 via-yellow-400 to-amber-300 p-0.5 shadow-xl shadow-amber-500/20 shrink-0 cursor-pointer group-hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center"
                  title="Click for celebration confetti!"
                >
                  <div className="w-full h-full bg-slate-950 rounded-[22px] flex flex-col items-center justify-center text-amber-400 group-hover:text-amber-300">
                    <Trophy className="w-12 h-12 stroke-[1.5] animate-bounce-short" />
                    <span className="text-[10px] font-mono text-amber-300/80 mt-1 uppercase tracking-wider font-semibold">
                      Rank Distinction
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="text-center md:text-left flex-1">
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 mb-3">
                    <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      Academic Excellence
                    </span>
                    <span className="text-xs font-mono text-slate-400 bg-slate-900/80 px-3 py-1 rounded-full border border-slate-800">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white group-hover:text-amber-300 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-sm font-medium text-amber-200/90 mt-1">
                    {item.institution}
                  </p>

                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed mt-4 bg-slate-950/40 p-4 rounded-xl border border-slate-800/80">
                    "{item.description}"
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs text-slate-400 font-mono">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-amber-400" />
                      <span>Batch 2022–2026</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Medal className="w-4 h-4 text-amber-400" />
                      <span>Valedictory Honor</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
