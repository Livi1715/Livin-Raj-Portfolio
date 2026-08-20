import React, { useState } from 'react';
import { 
  Code2, 
  Database, 
  BarChart3, 
  FileSpreadsheet, 
  Filter, 
  PieChart, 
  Cpu, 
  CircuitBoard,
  Sparkles,
  CheckCircle2,
  Terminal,
  Activity
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const iconMap = {
  Code2,
  Database,
  BarChart3,
  FileSpreadsheet,
  Filter,
  PieChart,
  Cpu,
  CircuitBoard
};

export default function Skills() {
  const { skills } = portfolioData;
  const [activeTab, setActiveTab] = useState('all');

  const filterTabs = [
    { id: 'all', label: 'All Capabilities' },
    { id: 'programming', label: 'Programming' },
    { id: 'analytics', label: 'Analytics & BI' },
    { id: 'techniques', label: 'Techniques' },
    { id: 'technology', label: 'IoT & Technology' }
  ];

  const displayedCategories = activeTab === 'all'
    ? skills.categories
    : skills.categories.filter(cat => cat.id === activeTab);

  return (
    <section id="skills" className="py-20 relative bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-3">
            <Terminal className="w-3.5 h-3.5" />
            <span>Technical Expertise</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Skills & <span className="text-gradient-cyan">Tooling</span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            Practical skillset honed through academic projects and analytics internships.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm shadow-cyan-500/20'
                    : 'glass-card text-slate-400 hover:text-white hover:border-slate-700'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Skills Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {displayedCategories.map((category) => (
            <div
              key={category.id}
              className="glass-card rounded-2xl p-6 border-slate-800/80 shadow-lg relative overflow-hidden transition-all duration-300 hover:border-cyan-500/30"
            >
              {/* Category Header */}
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-800/80">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                    {category.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {category.description}
                  </p>
                </div>
                <span className="text-[11px] font-mono text-cyan-400/90 bg-cyan-950/40 px-2.5 py-1 rounded-md border border-cyan-500/20">
                  {category.skills.length} skills
                </span>
              </div>

              {/* Skills List Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {category.skills.map((skill, index) => {
                  const Icon = iconMap[skill.icon] || Code2;
                  return (
                    <div
                      key={index}
                      className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800/90 hover:border-cyan-500/40 hover:bg-slate-850 transition-all duration-200 group"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="p-2 rounded-lg bg-slate-950 border border-slate-800 text-cyan-400 group-hover:text-cyan-300 group-hover:border-cyan-500/40 transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                          {skill.level}
                        </span>
                      </div>

                      <div className="font-semibold text-sm text-white group-hover:text-cyan-300 transition-colors">
                        {skill.name}
                      </div>

                      <div className="text-xs text-slate-400 mt-1 leading-snug">
                        {skill.highlight}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
