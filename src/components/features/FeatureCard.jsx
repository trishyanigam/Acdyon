import React from 'react';

/**
 * DevFlow Feature Card Component
 * Used within the Core Value Pillars 4-grid section.
 * Features restrained hover elevation, crisp border, and consistent height.
 */
export function FeatureCard({ icon: Icon, title, description, indicatorText }) {
  return (
    <div className="bg-[#111827] border border-white/[0.08] hover:border-slate-700/80 rounded-xl p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/5 group h-full">
      <div>
        {/* Icon & Subtle Indicator */}
        <div className="flex items-center justify-between mb-4">
          <div className="w-10 h-10 rounded-lg bg-indigo-600/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 group-hover:border-indigo-400 group-hover:bg-indigo-600/20 transition-colors">
            <Icon className="w-5 h-5" />
          </div>
          {indicatorText && (
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
              {indicatorText}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-slate-100 group-hover:text-white transition-colors mb-2 tracking-tight">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm text-slate-400 leading-relaxed font-normal">
          {description}
        </p>
      </div>

      {/* Card Base Accent Line */}
      <div className="pt-4 mt-4 border-t border-white/[0.04] flex items-center text-xs font-mono text-indigo-400/80 group-hover:text-indigo-300 transition-colors">
        <span>DevFlow Pillar</span>
      </div>
    </div>
  );
}
