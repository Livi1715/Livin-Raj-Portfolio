import React, { useState } from 'react';
import { 
  FolderGit2, 
  ExternalLink, 
  BarChart3, 
  Cpu, 
  Layers, 
  TrendingUp, 
  CheckCircle2, 
  Sparkles,
  ArrowRight,
  Eye,
  Activity,
  Radio
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const { projects } = portfolioData;
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-20 relative bg-slate-950/30">
      {/* Background Decor */}
      <div className="absolute bottom-1/4 left-10 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-3">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Featured Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Key <span className="text-gradient-cyan">Projects</span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            Practical implementations across data analytics, dashboard reporting, and embedded IoT systems.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const isIoT = project.id === 'water-level-monitoring';

            return (
              <div
                key={project.id}
                className="glass-card rounded-2xl border-slate-800/90 overflow-hidden flex flex-col justify-between group hover:border-cyan-500/40 hover:shadow-2xl hover:shadow-cyan-950/30 transition-all duration-300"
              >
                {/* Visual Header / Simulation banner */}
                <div className="relative p-6 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border-b border-slate-800/80 overflow-hidden">
                  {/* Decorative background grid */}
                  <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none"></div>

                  <div className="relative z-10 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`p-2.5 rounded-xl border ${isIoT ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-400' : 'bg-cyan-950/40 border-cyan-500/30 text-cyan-400'}`}>
                        {isIoT ? <Cpu className="w-5 h-5" /> : <BarChart3 className="w-5 h-5" />}
                      </div>
                      <div>
                        <span className="text-[11px] font-mono text-cyan-400 block">
                          {project.category}
                        </span>
                        <span className="text-xs text-slate-400">
                          {isIoT ? 'Embedded Hardware & Sensor Telemetry' : 'Data Processing & BI Dashboards'}
                        </span>
                      </div>
                    </div>

                    {isIoT ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400 bg-emerald-950/50 border border-emerald-500/30 px-2.5 py-1 rounded-full">
                        <Radio className="w-3 h-3 animate-pulse" />
                        Live IoT Telemetry
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono text-cyan-400 bg-cyan-950/50 border border-cyan-500/30 px-2.5 py-1 rounded-full">
                        <TrendingUp className="w-3 h-3" />
                        Trend Insights
                      </span>
                    )}
                  </div>

                  {/* Project Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-white mt-4 group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-400 font-mono mt-1">
                    {project.tagline}
                  </p>
                </div>

                {/* Body Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-slate-300 text-sm leading-relaxed mb-5">
                      {project.description}
                    </p>

                    {/* Key deliverables bullet points */}
                    <div className="space-y-2 mb-6">
                      {project.keyPoints.map((point, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-400 leading-snug">
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 mt-0.5 shrink-0" />
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech stack tags */}
                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action button */}
                    <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/30 hover:border-cyan-400 transition-all duration-200 cursor-pointer shadow-sm shadow-cyan-500/10"
                      >
                        <Eye className="w-4 h-4" />
                        <span>Interactive Demo & Metrics</span>
                      </button>

                      <span className="text-[11px] font-mono text-slate-500">
                        {isIoT ? 'ESP32 Architecture' : 'SQL / BI Pipeline'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
