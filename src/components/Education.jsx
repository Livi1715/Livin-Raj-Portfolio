import React from 'react';
import { 
  GraduationCap, 
  Calendar, 
  MapPin, 
  Award, 
  BookOpen, 
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Education() {
  const { education } = portfolioData;

  return (
    <section id="education" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Education & <span className="text-gradient-cyan">Qualifications</span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            Formal engineering education establishing rigorous algorithmic thinking and data competency.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Education Timeline / Cards */}
        <div className="space-y-6">
          {education.map((item, index) => (
            <div
              key={index}
              className="glass-card rounded-2xl p-6 sm:p-8 border-slate-800/90 shadow-xl relative overflow-hidden group hover:border-cyan-500/30 transition-all duration-300"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-800/80">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0 shadow-md">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-cyan-400 font-semibold px-2.5 py-0.5 rounded bg-cyan-950/40 border border-cyan-500/20 inline-block mb-2">
                      {item.period}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {item.degree}
                    </h3>
                    <p className="text-base text-slate-300 font-medium mt-1">
                      {item.institution}
                    </p>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono mt-1">
                      <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{item.location}</span>
                    </div>
                  </div>
                </div>

                {/* Score / CGPA Badge */}
                <div className="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/30 flex flex-col items-center lg:items-end justify-center self-start lg:self-auto min-w-[160px] shadow-lg shadow-cyan-950/20">
                  <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                    Academic Standing
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-gradient-cyan mt-1">
                    {item.score}
                  </div>
                  <div className="text-[11px] text-cyan-400 font-mono mt-0.5 flex items-center gap-1">
                    <Award className="w-3 h-3 text-amber-400" />
                    <span>Graduation 2026</span>
                  </div>
                </div>
              </div>

              {/* Highlights */}
              <div className="pt-6">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-cyan-400" />
                  <span>Key Coursework & Distinctions</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {item.highlights.map((h, hIdx) => (
                    <div
                      key={hIdx}
                      className="p-3 rounded-xl bg-slate-900/50 border border-slate-800/80 text-xs text-slate-300 leading-relaxed flex items-start gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
