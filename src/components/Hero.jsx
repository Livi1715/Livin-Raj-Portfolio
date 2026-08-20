import React from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  BarChart3, 
  Database, 
  Activity, 
  TrendingUp, 
  FileSpreadsheet, 
  Cpu, 
  CheckCircle2 
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const { personal } = portfolioData;

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Decorative Gradients & Mesh */}
      <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[350px] h-[350px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />
      
      {/* Subtle Floating Sparkles / Ambient Elements */}
      <div className="absolute top-28 left-[12%] hidden lg:block animate-float opacity-70">
        <div className="glass-card px-3 py-2 rounded-xl flex items-center gap-2 shadow-lg shadow-black/40">
          <Database className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-mono text-slate-300">SQL Queries & Prep</span>
        </div>
      </div>

      <div className="absolute bottom-24 right-[10%] hidden lg:block animate-float-delayed opacity-70">
        <div className="glass-card px-3 py-2 rounded-xl flex items-center gap-2 shadow-lg shadow-black/40">
          <BarChart3 className="w-4 h-4 text-blue-400" />
          <span className="text-xs font-mono text-slate-300">Power BI Dashboards</span>
        </div>
      </div>

      <div className="absolute top-44 right-[12%] hidden xl:block animate-float opacity-60">
        <div className="glass-card px-3 py-2 rounded-xl flex items-center gap-2 shadow-lg shadow-black/40">
          <Cpu className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-mono text-slate-300">ESP32 IoT Telemetry</span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center">
        {/* Status Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/30 text-cyan-300 text-xs sm:text-sm font-medium mb-8 backdrop-blur-md shadow-md shadow-cyan-950/40 animate-fade-in">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
          <span>{personal.subtitle}</span>
          <span className="text-slate-600">|</span>
          <span className="text-slate-400 text-xs">2022–2026</span>
        </div>

        {/* Main Name Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-4">
          <span className="block text-slate-100">{personal.name}</span>
          <span className="block mt-2 text-gradient-cyan">
            {personal.title}
          </span>
        </h1>

        {/* Subtitle Tagline */}
        <p className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-slate-300 font-normal leading-relaxed mb-10">
          {personal.tagline}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 mb-14">
          <a
            href="#projects"
            onClick={(e) => scrollToSection(e, 'projects')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-95 transition-all duration-200"
          >
            <span>View My Work</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, 'contact')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-semibold glass-card text-slate-200 hover:text-white hover:border-cyan-400/50 hover:bg-slate-800/80 active:scale-95 transition-all duration-200 shadow-sm"
          >
            <span>Contact Me</span>
          </a>
        </div>

        {/* Hero Interactive Data Card / Mini Dashboard Preview */}
        <div className="max-w-3xl mx-auto glass-card rounded-2xl p-4 sm:p-6 border border-cyan-500/20 shadow-2xl shadow-black/60 relative overflow-hidden">
          {/* Top header bar */}
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
              <span className="ml-2 text-xs font-mono text-slate-400">analytics_overview.py</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-cyan-400 font-mono">
              <Activity className="w-3.5 h-3.5 animate-pulse" />
              <span>Real-Time Intelligence</span>
            </div>
          </div>

          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
              <div className="text-[11px] font-mono text-slate-400 mb-1 flex items-center justify-between">
                <span>Core Focus</span>
                <BarChart3 className="w-3.5 h-3.5 text-cyan-400" />
              </div>
              <div className="text-sm sm:text-base font-semibold text-white">Data Analytics</div>
              <div className="text-[10px] text-cyan-400/90 font-mono mt-0.5">Insight Delivery</div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
              <div className="text-[11px] font-mono text-slate-400 mb-1 flex items-center justify-between">
                <span>Stack</span>
                <Database className="w-3.5 h-3.5 text-blue-400" />
              </div>
              <div className="text-sm sm:text-base font-semibold text-white">Python & SQL</div>
              <div className="text-[10px] text-blue-400/90 font-mono mt-0.5">Data Pipeline</div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
              <div className="text-[11px] font-mono text-slate-400 mb-1 flex items-center justify-between">
                <span>BI Tools</span>
                <FileSpreadsheet className="w-3.5 h-3.5 text-indigo-400" />
              </div>
              <div className="text-sm sm:text-base font-semibold text-white">Power BI & Excel</div>
              <div className="text-[10px] text-indigo-400/90 font-mono mt-0.5">Visual Dashboards</div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
              <div className="text-[11px] font-mono text-slate-400 mb-1 flex items-center justify-between">
                <span>Education</span>
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <div className="text-sm sm:text-base font-semibold text-white">8.78 CGPA</div>
              <div className="text-[10px] text-emerald-400/90 font-mono mt-0.5">B.E. CSE (2022–2026)</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
