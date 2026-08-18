import React from 'react';
import { MOCK_WORKSPACE } from '../../data/mockDashboardData';
import { GitPullRequest, Rocket, CheckCircle2, AlertCircle } from 'lucide-react';

/**
 * DevFlow Dashboard Stat Cards Grid
 * Displays Sprint Progress (82%), Active Reviews (8 PRs), Deployments (12 deploys)
 */
export function StatCardGrid() {
  const { activeSprint, metrics } = MOCK_WORKSPACE;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-5">
      
      {/* Stat Card 1: Sprint Progress (Radial Ring) */}
      <div className="bg-[#111827] border border-white/[0.08] rounded-xl p-4 flex flex-col justify-between hover:border-slate-700/80 transition-colors shadow-sm">
        <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
          <span>Sprint Progress</span>
          <span className="text-slate-500">{activeSprint.name}</span>
        </div>

        <div className="flex items-center justify-between my-3">
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-50 tracking-tight font-mono">
              {activeSprint.progressPercent}%
            </div>
            <div className="text-[11px] text-slate-400 font-mono mt-0.5">
              {activeSprint.storiesCompleted} of {activeSprint.totalStories} stories done
            </div>
          </div>

          {/* SVG Radial Indicator */}
          <div className="relative w-12 h-12 flex items-center justify-center">
            <svg className="w-12 h-12 -rotate-90 transform" viewBox="0 0 36 36">
              <path
                className="text-slate-800"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-indigo-500 transition-all duration-500 ease-out"
                strokeDasharray={`${activeSprint.progressPercent}, 100`}
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <span className="absolute text-[10px] font-mono font-bold text-indigo-400">
              {activeSprint.daysRemaining}d
            </span>
          </div>
        </div>

        <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
          <div 
            className="bg-indigo-500 h-full rounded-full transition-all duration-500" 
            style={{ width: `${activeSprint.progressPercent}%` }} 
          />
        </div>
      </div>

      {/* Stat Card 2: Active Reviews */}
      <div className="bg-[#111827] border border-white/[0.08] rounded-xl p-4 flex flex-col justify-between hover:border-slate-700/80 transition-colors shadow-sm">
        <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
          <span>Active Reviews</span>
          <GitPullRequest className="w-3.5 h-3.5 text-indigo-400" />
        </div>

        <div className="my-3">
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-50 tracking-tight font-mono">
            {metrics.activeReviews}
            <span className="text-xs font-normal text-slate-400 font-sans ml-1.5">PRs pending</span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-amber-400 font-mono mt-1">
            <AlertCircle className="w-3 h-3" />
            <span>{metrics.blockingReviews} blocking approval</span>
          </div>
        </div>

        <div className="text-[11px] text-slate-500 font-mono border-t border-white/[0.06] pt-2 flex justify-between">
          <span>Avg turnaround</span>
          <span className="text-slate-300 font-semibold">{metrics.avgReviewTime}</span>
        </div>
      </div>

      {/* Stat Card 3: Deployments */}
      <div className="bg-[#111827] border border-white/[0.08] rounded-xl p-4 flex flex-col justify-between hover:border-slate-700/80 transition-colors shadow-sm">
        <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
          <span>Deployments</span>
          <Rocket className="w-3.5 h-3.5 text-emerald-400" />
        </div>

        <div className="my-3">
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-50 tracking-tight font-mono">
            {metrics.deploymentsToday}
            <span className="text-xs font-normal text-slate-400 font-sans ml-1.5">today</span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 font-mono mt-1">
            <CheckCircle2 className="w-3 h-3" />
            <span>{metrics.deploySuccessRate}% success rate</span>
          </div>
        </div>

        <div className="text-[11px] text-slate-500 font-mono border-t border-white/[0.06] pt-2 flex justify-between">
          <span>Last production deploy</span>
          <span className="text-slate-300 font-semibold">{metrics.lastDeployTime}</span>
        </div>
      </div>

    </div>
  );
}
