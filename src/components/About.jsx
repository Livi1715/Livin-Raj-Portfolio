import React from 'react';
import { 
  Database, 
  BarChart3, 
  Cpu, 
  Layers, 
  CheckCircle, 
  GraduationCap, 
  Award,
  Sparkles
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { personal, about } = portfolioData;

  const keyFocusAreas = [
    {
      title: "Data Analytics & Insights",
      description: "Extracting meaningful trends from raw datasets to support strategic business decisions and operations.",
      icon: BarChart3,
      tag: "Business Intelligence",
      gradient: "from-cyan-500/20 to-blue-500/10",
      border: "border-cyan-500/30",
      iconColor: "text-cyan-400"
    },
    {
      title: "Python & SQL Pipelines",
      description: "Structuring complex queries, cleaning unstructured datasets, and automating data transformation pipelines.",
      icon: Database,
      tag: "Data Engineering",
      gradient: "from-blue-500/20 to-indigo-500/10",
      border: "border-blue-500/30",
      iconColor: "text-blue-400"
    },
    {
      title: "Power BI & Excel Dashboards",
      description: "Crafting intuitive visual dashboards and reports for rapid pattern identification and executive reporting.",
      icon: Layers,
      tag: "Visualization",
      gradient: "from-indigo-500/20 to-purple-500/10",
      border: "border-indigo-500/30",
      iconColor: "text-indigo-400"
    },
    {
      title: "Real-Time IoT Systems",
      description: "Gathering and processing live telemetry data via ESP32 microcontrollers and sensor hardware.",
      icon: Cpu,
      tag: "Embedded Telemetry",
      gradient: "from-emerald-500/20 to-teal-500/10",
      border: "border-emerald-500/30",
      iconColor: "text-emerald-400"
    }
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      {/* Subtle ambient light */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Profile Overview</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            About <span className="text-gradient-cyan">Me</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Narrative & Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Main Bio Card */}
          <div className="lg:col-span-5 glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between border-slate-800 shadow-xl">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/30 to-blue-600/30 border border-cyan-500/40 flex items-center justify-center text-cyan-300 font-bold text-lg">
                  LR
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{personal.name}</h3>
                  <p className="text-xs text-cyan-400 font-mono">{personal.subtitle}</p>
                </div>
              </div>

              <blockquote className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 border-l-2 border-cyan-500/60 pl-4 py-1 italic bg-cyan-950/20 rounded-r-lg">
                "{personal.summary}"
              </blockquote>

              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                {about.description}
              </p>
            </div>

            {/* Quick Badges */}
            <div className="pt-6 border-t border-slate-800/80 space-y-3">
              <div className="flex items-center gap-2.5 text-xs text-slate-300">
                <GraduationCap className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>B.E. in Computer Science & Engineering (8.78 CGPA)</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-slate-300">
                <Award className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Best Outgoing Student Award (2022–2026)</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-slate-300">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Internship Experience at J Click Solutions & TANSAM</span>
              </div>
            </div>
          </div>

          {/* Core Competency Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {keyFocusAreas.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className={`glass-card rounded-2xl p-5 sm:p-6 bg-gradient-to-br ${item.gradient} border ${item.border} glass-card-hover flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 ${item.iconColor}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-mono text-slate-400 bg-slate-900/60 px-2 py-0.5 rounded-md border border-slate-800">
                        {item.tag}
                      </span>
                    </div>

                    <h4 className="text-base font-semibold text-white mb-2">
                      {item.title}
                    </h4>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
