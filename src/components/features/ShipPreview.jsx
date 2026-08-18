import React from 'react';
import { Rocket, CheckCircle2, ArrowRight, Server, ShieldCheck } from 'lucide-react';

/**
 * DevFlow Product Tour: Ship State Preview Component
 */
export function ShipPreview() {
  const stages = [
    { name: 'Development', status: 'Passed', version: 'v2.4.1-dev.12', color: 'text-slate-400' },
    { name: 'Preview', status: 'Passed', version: 'v2.4.1-rc.3', color: 'text-indigo-400' },
    { name: 'Production', status: 'Live', version: 'v2.4.1', color: 'text-emerald-400' },
  ];

  return (
    <div className="bg-[#111827] border border-white/[0.08] rounded-xl p-5 sm:p-6 space-y-4 shadow-xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.06]">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Rocket className="w-4 h-4" />
          </div>
          <span className="font-bold text-sm text-slate-100 font-mono">Deployment Radar</span>
        </div>
        <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5 bg-emerald-500/10 px-2.5 py-0.5 rounded border border-emerald-500/20">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Deployment Successful</span>
        </span>
      </div>

      {/* Pipeline Progression Steps */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {stages.map((stage, idx) => (
          <div 
            key={stage.name}
            className="p-3.5 rounded-lg bg-[#0F172A] border border-white/[0.04] space-y-2 relative"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-slate-200">{stage.name}</span>
              <span className={`text-[10px] font-mono font-bold px-1.5 py-0.2 rounded ${stage.color} bg-slate-900 border border-slate-800`}>
                {stage.status}
              </span>
            </div>
            <div className="text-xs font-mono text-slate-400">{stage.version}</div>
            {idx < stages.length - 1 && (
              <div className="hidden sm:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-slate-600">
                <ArrowRight className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Production Environment Info */}
      <div className="p-3.5 rounded-lg bg-[#090D16] border border-white/[0.04] flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2 text-slate-300">
          <Server className="w-4 h-4 text-emerald-400" />
          <span>Production Region: US-East (Virginia)</span>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          <ShieldCheck className="w-4 h-4 text-indigo-400" />
          <span>SSL & Zero-Downtime Verified</span>
        </div>
      </div>
    </div>
  );
}
