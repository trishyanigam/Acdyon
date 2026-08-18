import React from 'react';
import { MOCK_RECENT_ACTIVITY } from '../../data/mockDashboardData';
import { GitMerge, Rocket, PlusCircle, CheckCircle, ShieldCheck } from 'lucide-react';

/**
 * DevFlow Activity Feed
 * Displays live event telemetry from the workspace (PRs, Deployments, Issues)
 */
export function ActivityFeed() {
  const getEventIcon = (type) => {
    switch (type) {
      case 'pr_merged':
        return <GitMerge className="w-3.5 h-3.5 text-indigo-400" />;
      case 'deployment':
        return <Rocket className="w-3.5 h-3.5 text-emerald-400" />;
      case 'issue_created':
        return <PlusCircle className="w-3.5 h-3.5 text-amber-400" />;
      case 'ci_passed':
        return <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />;
      case 'review_approved':
        return <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />;
      default:
        return <GitMerge className="w-3.5 h-3.5 text-slate-400" />;
    }
  };

  const getBadgeStyle = (color) => {
    switch (color) {
      case 'indigo':
        return 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20';
      case 'emerald':
        return 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20';
      case 'amber':
        return 'bg-amber-500/10 text-amber-300 border-amber-500/20';
      default:
        return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  return (
    <div className="bg-[#111827] border border-white/[0.08] rounded-xl p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between pb-3 border-b border-white/[0.06] mb-3">
        <h3 className="text-xs font-mono text-slate-300 font-semibold uppercase tracking-wider">
          Recent Workspace Activity
        </h3>
        <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Live Feed
        </span>
      </div>

      <div className="space-y-3">
        {MOCK_RECENT_ACTIVITY.map((item) => (
          <div 
            key={item.id}
            className="flex items-start justify-between gap-2.5 p-2.5 rounded-lg bg-[#0F172A]/70 hover:bg-[#0F172A] border border-white/[0.04] transition-colors"
          >
            <div className="flex items-start gap-2.5 min-w-0">
              <div className="mt-0.5 p-1.5 rounded bg-slate-900 border border-slate-800 flex-shrink-0">
                {getEventIcon(item.type)}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-slate-200 truncate">
                    {item.title}
                  </span>
                  <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded border ${getBadgeStyle(item.badgeColor)}`}>
                    {item.badge}
                  </span>
                </div>
                <p className="text-[11px] font-mono text-slate-400 truncate mt-0.5">
                  {item.description}
                </p>
              </div>
            </div>

            <div className="text-[10px] font-mono text-slate-500 whitespace-nowrap flex-shrink-0">
              {item.timestamp}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
