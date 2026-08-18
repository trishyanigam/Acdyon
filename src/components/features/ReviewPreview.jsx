import React from 'react';
import { GitPullRequest, CheckCircle2, ShieldCheck, FileCode, GitBranch } from 'lucide-react';

/**
 * DevFlow Product Tour: Review State Preview Component
 */
export function ReviewPreview() {
  return (
    <div className="bg-[#111827] border border-white/[0.08] rounded-xl p-5 sm:p-6 space-y-4 shadow-xl">
      {/* PR Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.06]">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <GitPullRequest className="w-4 h-4" />
          </div>
          <span className="font-bold text-sm text-slate-100 font-mono">PR #142 — OAuth2 provider support</span>
        </div>
        <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          Ready to Merge
        </span>
      </div>

      {/* Review Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 rounded-lg bg-[#0F172A] border border-white/[0.04] space-y-1">
          <div className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>CI Pipeline</span>
          </div>
          <div className="text-sm font-bold text-slate-100 font-mono">Passing</div>
          <div className="text-[10px] font-mono text-slate-500">1,420 / 1,420 tests</div>
        </div>

        <div className="p-3 rounded-lg bg-[#0F172A] border border-white/[0.04] space-y-1">
          <div className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
            <span>Code Review</span>
          </div>
          <div className="text-sm font-bold text-slate-100 font-mono">2 Approvals</div>
          <div className="text-[10px] font-mono text-slate-500">@alex, @sarah</div>
        </div>

        <div className="p-3 rounded-lg bg-[#0F172A] border border-white/[0.04] space-y-1">
          <div className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
            <FileCode className="w-3.5 h-3.5 text-indigo-400" />
            <span>Files Changed</span>
          </div>
          <div className="text-sm font-bold text-slate-100 font-mono">8 files</div>
          <div className="text-[10px] font-mono text-slate-500">+240 / -18 lines</div>
        </div>
      </div>

      {/* Mock Diff File List */}
      <div className="p-3 rounded-lg bg-[#090D16] border border-white/[0.04] space-y-2 text-xs font-mono">
        <div className="text-[11px] text-slate-400 font-semibold flex items-center gap-1.5">
          <GitBranch className="w-3.5 h-3.5 text-indigo-400" />
          <span>Branch: feat/oauth2-provider → main</span>
        </div>
        <div className="text-slate-300 space-y-1 pt-1">
          <div className="flex justify-between text-slate-400">
            <span>src/auth/provider.js</span>
            <span className="text-emerald-400">+124</span>
          </div>
          <div className="flex justify-between text-slate-400">
            <span>src/routes/oauth.js</span>
            <span className="text-emerald-400">+86</span>
          </div>
        </div>
      </div>
    </div>
  );
}
