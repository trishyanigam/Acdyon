import React from 'react';
import { CircleDot, CheckCircle2, Clock, Flame } from 'lucide-react';

/**
 * DevFlow Product Tour: Plan State Preview Component
 */
export function PlanPreview() {
  const planTasks = [
    {
      id: 'DEV-401',
      title: 'Build authentication flow',
      priority: 'High',
      status: 'In Progress',
      priorityColor: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
      statusColor: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20',
      icon: Clock,
    },
    {
      id: 'DEV-402',
      title: 'Improve API validation',
      priority: 'Medium',
      status: 'Ready',
      priorityColor: 'bg-slate-800 text-slate-300 border-slate-700',
      statusColor: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
      icon: CheckCircle2,
    },
    {
      id: 'DEV-403',
      title: 'Add onboarding states',
      priority: 'Low',
      status: 'Planned',
      priorityColor: 'bg-slate-800 text-slate-400 border-slate-700',
      statusColor: 'bg-slate-800 text-slate-400 border-slate-700',
      icon: CircleDot,
    },
  ];

  return (
    <div className="bg-[#111827] border border-white/[0.08] rounded-xl p-5 sm:p-6 space-y-4 shadow-xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.06]">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <Flame className="w-4 h-4" />
          </div>
          <span className="font-bold text-sm text-slate-100 font-mono">Sprint 42 Planning</span>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
          <span>82% Sprint Velocity</span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        </div>
      </div>

      {/* Task List */}
      <div className="space-y-3">
        {planTasks.map((task) => {
          const StatusIcon = task.icon;
          return (
            <div 
              key={task.id}
              className="p-3.5 rounded-lg bg-[#0F172A] border border-white/[0.04] flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 hover:border-slate-700 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <StatusIcon className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-indigo-300">{task.id}</span>
                    <span className="text-sm font-medium text-slate-200 truncate">{task.title}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono">
                <span className={`px-2 py-0.5 rounded border ${task.priorityColor}`}>
                  {task.priority}
                </span>
                <span className={`px-2 py-0.5 rounded border ${task.statusColor}`}>
                  {task.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
