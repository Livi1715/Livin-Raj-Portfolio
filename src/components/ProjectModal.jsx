import React, { useState, useEffect } from 'react';
import { 
  X, 
  BarChart2, 
  TrendingUp, 
  Layers, 
  Cpu, 
  Activity, 
  Sliders, 
  RefreshCw, 
  CheckCircle2, 
  Radio, 
  Database,
  Calendar,
  AlertCircle
} from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  // State for Sales Dashboard simulation
  const [salesTimeframe, setSalesTimeframe] = useState('q1');
  const [salesCategory, setSalesCategory] = useState('all');

  // State for IoT Water Level simulation
  const [waterLevel, setWaterLevel] = useState(68);
  const [isSimulating, setIsSimulating] = useState(true);
  const [tankCapacity] = useState(100); // 100cm max depth

  // Simulate real-time sensor updates for IoT project
  useEffect(() => {
    if (project.demoType !== 'iot-monitor' || !isSimulating) return;

    const interval = setInterval(() => {
      setWaterLevel((prev) => {
        const delta = (Math.random() * 4 - 2); // fluctuation -2 to +2
        const nextVal = Math.min(Math.max(Math.round(prev + delta), 20), 95);
        return nextVal;
      });
    }, 1500);

    return () => clearInterval(interval);
  }, [project.demoType, isSimulating]);

  // Sample data for Sales Analysis simulation
  const salesData = {
    q1: { total: '$148,200', growth: '+14.2%', topSegment: 'Enterprise Systems', orders: 1240 },
    q2: { total: '$189,500', growth: '+27.8%', topSegment: 'Cloud Subscriptions', orders: 1580 },
    q3: { total: '$162,800', growth: '+8.4%', topSegment: 'Analytics Tooling', orders: 1390 },
    q4: { total: '$215,400', growth: '+32.1%', topSegment: 'Enterprise Systems', orders: 1820 },
  };

  const currentSales = salesData[salesTimeframe] || salesData.q1;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-3xl glass-card bg-slate-900/95 border-cyan-500/30 rounded-2xl shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-slate-800">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-2">
              <Activity className="w-3 h-3 animate-pulse" />
              <span>Interactive Project Exploration</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              {project.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5 font-mono">
              Category: {project.category}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Project Overview */}
        <div className="mt-5 space-y-4">
          <p className="text-slate-300 text-sm leading-relaxed">
            {project.description}
          </p>

          {/* Highlights */}
          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800">
            <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-2">
              Project Execution & Methodologies
            </h4>
            <ul className="space-y-2">
              {project.keyPoints.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive Simulation Container */}
          {project.demoType === 'sales-dashboard' && (
            <div className="mt-6 p-5 rounded-2xl bg-slate-950 border border-cyan-500/20">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 mb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <BarChart2 className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs font-mono font-semibold text-white">
                    Power BI / SQL Trend Simulator
                  </span>
                </div>

                {/* Filter Controls */}
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400 font-mono">Quarter:</span>
                  <div className="flex rounded-lg bg-slate-900 p-1 border border-slate-800">
                    {['q1', 'q2', 'q3', 'q4'].map((q) => (
                      <button
                        key={q}
                        onClick={() => setSalesTimeframe(q)}
                        className={`px-2.5 py-1 text-xs uppercase font-mono rounded transition-colors ${
                          salesTimeframe === q
                            ? 'bg-cyan-500 text-slate-950 font-bold'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="text-[11px] text-slate-400 font-mono">Total Volume</div>
                  <div className="text-lg font-bold text-white mt-1">{currentSales.total}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="text-[11px] text-slate-400 font-mono">Trend Growth</div>
                  <div className="text-lg font-bold text-emerald-400 mt-1">{currentSales.growth}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="text-[11px] text-slate-400 font-mono">Top Segment</div>
                  <div className="text-xs font-semibold text-cyan-300 mt-1 truncate">{currentSales.topSegment}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="text-[11px] text-slate-400 font-mono">Transactions</div>
                  <div className="text-lg font-bold text-white mt-1">{currentSales.orders}</div>
                </div>
              </div>

              {/* Bar Visual Representation */}
              <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800/80">
                <div className="text-xs text-slate-400 font-mono mb-3 flex items-center justify-between">
                  <span>Trend Distribution Pattern</span>
                  <span className="text-[10px] text-cyan-400">Aggregated via Python / SQL Query</span>
                </div>
                <div className="space-y-2">
                  <div>
                    <div className="flex justify-between text-xs text-slate-300 mb-1">
                      <span>Direct Sales</span>
                      <span>{salesTimeframe === 'q4' ? '88%' : '65%'}</span>
                    </div>
                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-cyan-500 rounded-full transition-all duration-500"
                        style={{ width: salesTimeframe === 'q4' ? '88%' : '65%' }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-slate-300 mb-1">
                      <span>Partner Distribution</span>
                      <span>{salesTimeframe === 'q4' ? '74%' : '52%'}</span>
                    </div>
                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-blue-500 rounded-full transition-all duration-500"
                        style={{ width: salesTimeframe === 'q4' ? '74%' : '52%' }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {project.demoType === 'iot-monitor' && (
            <div className="mt-6 p-5 rounded-2xl bg-slate-950 border border-emerald-500/20">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Radio className="w-4 h-4 text-emerald-400 animate-pulse" />
                  <span className="text-xs font-mono font-semibold text-white">
                    ESP32 + Ultrasonic Live Sensor Feed
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/30">
                    Live Telemetry
                  </span>
                  <button
                    onClick={() => setIsSimulating(!isSimulating)}
                    className="p-1 rounded bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
                    title={isSimulating ? "Pause live feed" : "Resume live feed"}
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isSimulating ? 'animate-spin' : ''}`} />
                  </button>
                </div>
              </div>

              {/* Water Level Gauge Simulation */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                {/* Visual Tank Gauge */}
                <div className="sm:col-span-4 flex flex-col items-center">
                  <div className="relative w-24 h-44 rounded-2xl bg-slate-900 border-2 border-slate-700 overflow-hidden flex flex-col justify-end p-1">
                    <div 
                      className="w-full bg-gradient-to-t from-cyan-600 via-sky-500 to-teal-400 rounded-xl transition-all duration-700 relative"
                      style={{ height: `${waterLevel}%` }}
                    >
                      <div className="absolute top-0 inset-x-0 h-1.5 bg-white/40 animate-pulse"></div>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-slate-400 mt-2">Reservoir Level</span>
                </div>

                {/* Live Sensor Metrics */}
                <div className="sm:col-span-8 space-y-3">
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                      <div className="text-[11px] text-slate-400 font-mono">Current Level</div>
                      <div className="text-2xl font-bold text-cyan-400 mt-0.5">{waterLevel}%</div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                      <div className="text-[11px] text-slate-400 font-mono">Sensor Distance</div>
                      <div className="text-2xl font-bold text-white mt-0.5">
                        {Math.round((100 - waterLevel) * 1.5)} cm
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs font-mono space-y-1">
                    <div className="flex justify-between text-slate-400">
                      <span>Hardware Controller:</span>
                      <span className="text-slate-200">ESP32 (WiFi Enabled)</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Transducer:</span>
                      <span className="text-slate-200">HC-SR04 Ultrasonic Sensor</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Telemetry Status:</span>
                      <span className="text-emerald-400">Active Data Stream</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tech Stack Badges */}
          <div className="pt-4 border-t border-slate-800">
            <div className="text-xs font-mono text-slate-400 mb-2">Technologies Utilized:</div>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-lg bg-slate-900 border border-cyan-500/20 text-xs font-mono text-cyan-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium transition-colors"
          >
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
}
