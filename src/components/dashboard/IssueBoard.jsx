import React, { useState } from 'react';
import { 
  MOCK_ISSUES, 
  MOCK_REVIEWS, 
  MOCK_DEPLOYMENTS 
} from '../../data/mockDashboardData';
import { 
  CircleDot, 
  GitPullRequest, 
  Rocket, 
  User, 
  MessageSquare, 
  CheckCircle2, 
  Clock, 
  GitBranch 
} from 'lucide-react';

/**
 * DevFlow Primary Interactive Issue & Pipeline Board
 * Allows switching tabs between: All Issues | In Review | Deploying
 * Handles keyboard accessibility, focus rings, and stateful UI switching.
 */
export function IssueBoard() {
  const [activeTab, setActiveTab] = useState('issues'); // 'issues' | 'reviews' | 'deployments'

  const tabs = [
    { id: 'issues', label: 'All Issues', count: MOCK_ISSUES.length, icon: CircleDot },
    { id: 'reviews', label: 'In Review', count: MOCK_REVIEWS.length, icon: GitPullRequest },
    { id: 'deployments', label: 'Deploying', count: MOCK_DEPLOYMENTS.length, icon: Rocket },
  ];

  const handleKeyDown = (e, tabId) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setActiveTab(tabId);
    }
  };

  return (
    <div className="bg-[#111827] border border-white/[0.08] rounded-xl p-4 flex flex-col justify-between">
      
      {/* Accessible Interactive Tab Switcher Header */}
      <div className="flex items-center justify-between pb-3 border-b border-white/[0.06] mb-4">
        <div 
          role="tablist" 
          aria-label="Workspace Items Filter"
          className="flex items-center gap-1 bg-[#090D16] p-1 rounded-lg border border-white/[0.06] overflow-x-auto no-scrollbar max-w-full"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={isActive}
                aria-controls={`tabpanel-${tab.id}`}
                tabIndex={0}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => handleKeyDown(e, tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
                <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                  isActive ? 'bg-indigo-700 text-white' : 'bg-slate-800 text-slate-400'
                }`}>
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <span className="text-[11px] font-mono text-slate-500 hidden sm:inline">
          Filter: {activeTab}
        </span>
      </div>

      {/* Dynamic Tab Panel Content */}
      <div className="space-y-2.5 min-h-[220px]">
        
        {/* TAB 1: ALL ISSUES */}
        {activeTab === 'issues' && (
          <div 
            id="tabpanel-issues" 
            role="tabpanel" 
            aria-labelledby="tab-issues"
            className="space-y-2 animate-in fade-in duration-150"
          >
            {MOCK_ISSUES.map((issue) => (
              <div 
                key={issue.id} 
                className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 p-3 rounded-lg bg-[#0F172A]/80 hover:bg-[#0F172A] border border-white/[0.04] hover:border-slate-700 transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="text-xs font-mono font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                    {issue.id}
                  </span>
                  <span className="text-xs font-medium text-slate-200 truncate">
                    {issue.title}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400 flex-shrink-0">
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                    {issue.category}
                  </span>
                  <span className={`px-2 py-0.5 rounded border ${
                    issue.priority === 'High' 
                      ? 'bg-amber-500/10 text-amber-300 border-amber-500/20'
                      : 'bg-slate-800 text-slate-400 border-slate-700'
                  }`}>
                    {issue.priority}
                  </span>
                  <span className="text-slate-500 flex items-center gap-1">
                    <User className="w-3 h-3 text-slate-400" />
                    {issue.assignee}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 2: IN REVIEW */}
        {activeTab === 'reviews' && (
          <div 
            id="tabpanel-reviews" 
            role="tabpanel" 
            aria-labelledby="tab-reviews"
            className="space-y-2 animate-in fade-in duration-150"
          >
            {MOCK_REVIEWS.map((review) => (
              <div 
                key={review.id} 
                className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 p-3 rounded-lg bg-[#0F172A]/80 hover:bg-[#0F172A] border border-white/[0.04] hover:border-slate-700 transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    {review.id}
                  </span>
                  <span className="text-xs font-medium text-slate-200 truncate">
                    {review.title}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400 flex-shrink-0">
                  <span className="flex items-center gap-1 text-slate-300">
                    <User className="w-3 h-3 text-slate-400" />
                    {review.author}
                  </span>
                  <span className="flex items-center gap-1 text-slate-400">
                    <MessageSquare className="w-3 h-3" />
                    {review.comments}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                    {review.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: DEPLOYING */}
        {activeTab === 'deployments' && (
          <div 
            id="tabpanel-deployments" 
            role="tabpanel" 
            aria-labelledby="tab-deployments"
            className="space-y-2 animate-in fade-in duration-150"
          >
            {MOCK_DEPLOYMENTS.map((deploy) => (
              <div 
                key={deploy.id} 
                className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 p-3 rounded-lg bg-[#0F172A]/80 hover:bg-[#0F172A] border border-white/[0.04] hover:border-slate-700 transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="text-xs font-mono font-bold text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                    {deploy.version}
                  </span>
                  <span className="text-xs font-medium text-slate-200 truncate">
                    {deploy.environment}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400 flex-shrink-0">
                  <span className="flex items-center gap-1 text-slate-400">
                    <GitBranch className="w-3 h-3 text-indigo-400" />
                    {deploy.commit}
                  </span>
                  <span className="flex items-center gap-1 text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    <CheckCircle2 className="w-3 h-3" />
                    {deploy.status}
                  </span>
                  <span className="text-slate-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {deploy.deployedAt}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
