import React from 'react';
import { 
  LayoutDashboard, 
  FolderKanban, 
  CircleDot, 
  GitPullRequest, 
  Rocket, 
  Settings 
} from 'lucide-react';
import { MOCK_WORKSPACE } from '../../data/mockDashboardData';

/**
 * DevFlow Dashboard Sidebar Navigation
 * Desktop: Left vertical column navigation
 * Mobile (390px): Scrollable horizontal navigation pill bar
 */
export function SidebarNav({ activeNav, setActiveNav }) {
  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'projects', label: 'Projects', icon: FolderKanban, count: 12 },
    { id: 'issues', label: 'Issues', icon: CircleDot, count: MOCK_WORKSPACE.metrics.totalIssues },
    { id: 'reviews', label: 'Reviews', icon: GitPullRequest, count: MOCK_WORKSPACE.metrics.activeReviews },
    { id: 'deployments', label: 'Deployments', icon: Rocket, count: MOCK_WORKSPACE.metrics.deploymentsToday },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      {/* Desktop Vertical Sidebar */}
      <aside className="hidden lg:flex flex-col w-56 bg-[#0F172A] border-r border-white/[0.08] p-3 space-y-1">
        <div className="px-3 py-2 text-[11px] font-mono text-slate-500 uppercase tracking-wider">
          Workspace Navigation
        </div>
        
        <nav aria-label="Dashboard Sidebar Navigation" className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveNav(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-all focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  isActive
                    ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 shadow-sm font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-transparent'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-slate-500'}`} />
                  <span>{item.label}</span>
                </div>
                {item.count !== undefined && (
                  <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                    isActive ? 'bg-indigo-500/30 text-indigo-200' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Mobile Horizontal Pill Navigation (390px Viewport) */}
      <div className="lg:hidden w-full bg-[#0F172A] border-b border-white/[0.08] p-2 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-1.5 min-w-max">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveNav(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  isActive
                    ? 'bg-indigo-600/25 text-indigo-300 border border-indigo-500/40 font-semibold'
                    : 'text-slate-400 hover:text-slate-200 bg-slate-900/60 border border-white/[0.04]'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-indigo-400' : 'text-slate-500'}`} />
                <span>{item.label}</span>
                {item.count !== undefined && (
                  <span className="text-[10px] font-mono px-1 rounded bg-slate-800 text-slate-400">
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
