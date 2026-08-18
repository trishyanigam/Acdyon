import React, { useState } from 'react';
import { DashboardHeader } from './DashboardHeader';
import { SidebarNav } from './SidebarNav';
import { StatCardGrid } from './StatCard';
import { ActivityFeed } from './ActivityFeed';
import { IssueBoard } from './IssueBoard';
import { Layers, Search } from 'lucide-react';

/**
 * DevFlow Primary Interactive Product Preview Dashboard
 * Pure React + Tailwind CSS component (No static images used)
 * Responsive at 390px mobile and 1440px desktop width.
 */
export function DashboardMockup() {
  const [activeNav, setActiveNav] = useState('overview');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <section id="dashboard-preview" className="relative pt-4 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Outer Window Card Container */}
      <div className="bg-[#111827] border border-white/[0.1] rounded-2xl shadow-2xl shadow-indigo-500/5 overflow-hidden transition-all">
        
        {/* macOS Style Window Titlebar */}
        <div className="bg-[#090D16] border-b border-white/[0.08] px-4 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-slate-400 bg-[#0F172A] px-3 py-1 rounded-md border border-white/[0.06]">
            <Layers className="w-3.5 h-3.5 text-indigo-400" />
            <span>DevFlow Cockpit — Acme Eng</span>
          </div>

          <div className="text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="hidden sm:inline">Workspace Live</span>
          </div>
        </div>

        {/* Top Header Bar */}
        <DashboardHeader onSearchClick={() => setIsSearchOpen(true)} />

        {/* Dashboard Body (Sidebar + Main Panel Grid) */}
        <div className="flex flex-col lg:flex-row min-h-[560px]">
          
          {/* Sidebar Navigation */}
          <SidebarNav activeNav={activeNav} setActiveNav={setActiveNav} />

          {/* Main Dashboard Area */}
          <main className="flex-1 p-4 sm:p-6 bg-[#090D16]/90 space-y-5">
            
            {/* Stat Cards Grid (Sprint 82%, Active Reviews 8 PRs, Deployments 12) */}
            <StatCardGrid />

            {/* Content Grid: Activity Feed & Interactive Issue Board */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <IssueBoard />
              <ActivityFeed />
            </div>

          </main>
        </div>

      </div>

      {/* Simple Search Overlay Simulator (Cmd+K Preview) */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-20 px-4">
          <div className="bg-[#111827] border border-white/[0.12] rounded-xl max-w-lg w-full p-4 shadow-2xl space-y-3 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
              <div className="flex items-center gap-2 text-slate-300 font-mono text-sm">
                <Search className="w-4 h-4 text-indigo-400" />
                <span>Search DevFlow Workspace</span>
              </div>
              <button 
                type="button" 
                onClick={() => setIsSearchOpen(false)}
                className="text-xs font-mono text-slate-400 hover:text-white px-2 py-1 rounded bg-slate-800"
              >
                ESC
              </button>
            </div>
            <input 
              type="text"
              autoFocus
              placeholder="Search issues (DEV-381), PRs, or deployments..."
              className="w-full bg-[#090D16] border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono"
            />
            <div className="text-xs text-slate-500 font-mono flex items-center justify-between pt-2">
              <span>Press ESC to exit search</span>
              <span className="text-indigo-400">DevFlow Quick Search</span>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
