import React from 'react';
import { MOCK_WORKSPACE, MOCK_RECENT_ACTIVITY } from './data/mockDashboardData';
import { Button } from './components/ui/Button';
import { Terminal, ShieldCheck, Layers, Cpu, CheckCircle2 } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#090D16] text-[#F8FAFC] flex flex-col justify-between selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* DevFlow Responsive Header Container */}
      <header className="border-b border-white/[0.08] bg-[#090D16]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400">
              <Layers className="w-5 h-5" />
            </div>
            <span className="font-bold text-lg tracking-tight text-slate-100">DevFlow</span>
            <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              Phase 2 Foundation
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              Explore Demo
            </Button>
            <Button variant="primary" size="sm">
              Start Building
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto space-y-8">
          
          {/* Phase 2 Readiness Card */}
          <div className="bg-[#111827] border border-white/[0.08] rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute -right-12 -top-12 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-3">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Infrastructure Active</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-50 tracking-tight">
                  DevFlow Design System & Project Foundation
                </h1>
                <p className="text-slate-400 text-sm sm:text-base mt-2">
                  Phase 2 complete. All tokens, responsive utilities, fonts, icons, accessibility focus states, and mock data streams are cleanly initialized.
                </p>
              </div>
            </div>

            {/* Design Tokens Verification Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/[0.08]">
              <div className="p-3 rounded-lg bg-[#090D16] border border-white/[0.08]">
                <div className="w-full h-6 rounded bg-[#090D16] border border-slate-800 mb-2" />
                <div className="text-xs font-mono text-slate-300">Background</div>
                <div className="text-[11px] font-mono text-slate-500">#090D16</div>
              </div>
              <div className="p-3 rounded-lg bg-[#090D16] border border-white/[0.08]">
                <div className="w-full h-6 rounded bg-[#0F172A] border border-slate-800 mb-2" />
                <div className="text-xs font-mono text-slate-300">Surface</div>
                <div className="text-[11px] font-mono text-slate-500">#0F172A</div>
              </div>
              <div className="p-3 rounded-lg bg-[#090D16] border border-white/[0.08]">
                <div className="w-full h-6 rounded bg-[#111827] border border-slate-800 mb-2" />
                <div className="text-xs font-mono text-slate-300">Card</div>
                <div className="text-[11px] font-mono text-slate-500">#111827</div>
              </div>
              <div className="p-3 rounded-lg bg-[#090D16] border border-white/[0.08]">
                <div className="w-full h-6 rounded bg-[#6366F1] mb-2" />
                <div className="text-xs font-mono text-slate-300">Primary Accent</div>
                <div className="text-[11px] font-mono text-slate-500">#6366F1</div>
              </div>
            </div>
          </div>

          {/* Typography & Code Metadata Verification */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Component Architecture & Directory Audit */}
            <div className="bg-[#111827] border border-white/[0.08] rounded-xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-indigo-400 font-medium text-sm">
                <Cpu className="w-4 h-4" />
                <span>Component Architecture</span>
              </div>
              <ul className="text-xs font-mono text-slate-300 space-y-1.5 pt-1">
                <li className="flex items-center justify-between p-2 rounded bg-[#0F172A] border border-white/[0.05]">
                  <span>src/components/layout/</span>
                  <span className="text-emerald-400">Navbar ready</span>
                </li>
                <li className="flex items-center justify-between p-2 rounded bg-[#0F172A] border border-white/[0.05]">
                  <span>src/components/hero/</span>
                  <span className="text-emerald-400">Hero ready</span>
                </li>
                <li className="flex items-center justify-between p-2 rounded bg-[#0F172A] border border-white/[0.05]">
                  <span>src/components/dashboard/</span>
                  <span className="text-emerald-400">Dashboard ready</span>
                </li>
                <li className="flex items-center justify-between p-2 rounded bg-[#0F172A] border border-white/[0.05]">
                  <span>src/components/features/</span>
                  <span className="text-emerald-400">Features ready</span>
                </li>
                <li className="flex items-center justify-between p-2 rounded bg-[#0F172A] border border-white/[0.05]">
                  <span>src/components/cta/</span>
                  <span className="text-emerald-400">CTA ready</span>
                </li>
              </ul>
            </div>

            {/* Fictional Demo Data Stream Preview */}
            <div className="bg-[#111827] border border-white/[0.08] rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between text-indigo-400 font-medium text-sm">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4" />
                  <span>Mock Dashboard Data Loaded</span>
                </div>
                <span className="text-xs font-mono text-slate-500">
                  {MOCK_WORKSPACE.activeSprint.name}
                </span>
              </div>
              
              <div className="p-3 rounded bg-[#090D16] border border-white/[0.05] space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-slate-300">
                  <span>Sprint Completion</span>
                  <span className="text-indigo-400 font-bold">{MOCK_WORKSPACE.activeSprint.progressPercent}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${MOCK_WORKSPACE.activeSprint.progressPercent}%` }} />
                </div>
                <div className="flex justify-between text-[11px] font-mono text-slate-500 pt-1">
                  <span>{MOCK_WORKSPACE.metrics.totalIssues} Active Issues</span>
                  <span>{MOCK_WORKSPACE.metrics.deploymentsToday} Deploys Today</span>
                </div>
              </div>

              {/* Sample Activity Preview */}
              <div className="text-xs space-y-1.5 pt-1">
                {MOCK_RECENT_ACTIVITY.slice(0, 2).map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-slate-400 p-2 rounded bg-[#0F172A] border border-white/[0.04]">
                    <span className="font-mono text-slate-200">{item.title}</span>
                    <span className="text-[10px] font-mono text-indigo-400">{item.timestamp}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-white/[0.08] py-6 text-center text-xs text-slate-500 font-mono">
        DevFlow SaaS Frontend — Phase 2 Foundation Infrastructure Verification
      </footer>
    </div>
  );
}
