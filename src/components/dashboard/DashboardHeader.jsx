import React from 'react';
import { Search, ChevronDown, Bell, Command, CheckCircle2 } from 'lucide-react';
import { MOCK_WORKSPACE } from '../../data/mockDashboardData';

/**
 * DevFlow Dashboard Header Bar
 * Rendered inside the interactive dashboard container
 */
export function DashboardHeader({ onSearchClick }) {
  return (
    <div className="w-full bg-[#0F172A] border-b border-white/[0.08] px-4 py-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
      
      {/* Workspace Switcher */}
      <div className="flex items-center gap-3">
        <button 
          type="button" 
          className="flex items-center gap-2 hover:bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/[0.06] transition-colors group focus-visible:ring-2 focus-visible:ring-indigo-500"
          aria-label="Switch Workspace"
        >
          <div className="w-6 h-6 rounded bg-indigo-600 flex items-center justify-center font-bold text-xs text-white">
            A
          </div>
          <span className="font-semibold text-sm text-slate-200 group-hover:text-white">
            {MOCK_WORKSPACE.name}
          </span>
          <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
        </button>

        <div className="hidden sm:flex items-center gap-2 text-xs font-mono px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>{MOCK_WORKSPACE.activeSprint.name}</span>
          <span className="text-slate-400">({MOCK_WORKSPACE.activeSprint.progressPercent}%)</span>
        </div>
      </div>

      {/* Global Search Bar Simulator */}
      <div className="flex-1 max-w-md mx-2">
        <button
          type="button"
          onClick={onSearchClick}
          className="w-full flex items-center justify-between bg-[#090D16] border border-white/[0.08] hover:border-slate-700 px-3 py-1.5 rounded-lg text-xs font-mono text-slate-400 transition-colors focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          <div className="flex items-center gap-2">
            <Search className="w-3.5 h-3.5 text-slate-400" />
            <span className="truncate">Search issues, PRs, deployments...</span>
          </div>
          <div className="hidden sm:flex items-center gap-1 text-[10px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded border border-slate-700">
            <Command className="w-2.5 h-2.5" />
            <span>K</span>
          </div>
        </button>
      </div>

      {/* Right User Status */}
      <div className="flex items-center gap-2">
        <button 
          type="button" 
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors focus-visible:ring-2 focus-visible:ring-indigo-500"
          aria-label="Notifications"
        >
          <Bell className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-2 pl-2 border-l border-white/[0.08]">
          <div className="w-7 h-7 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-mono text-xs font-bold text-indigo-400">
            DE
          </div>
        </div>
      </div>

    </div>
  );
}
