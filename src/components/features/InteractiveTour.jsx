import React, { useState } from 'react';
import { PlanPreview } from './PlanPreview';
import { ReviewPreview } from './ReviewPreview';
import { ShipPreview } from './ShipPreview';
import { FolderKanban, GitPullRequest, Rocket } from 'lucide-react';

/**
 * DevFlow Interactive Product Tour Section
 * Second major interactive feature on the homepage.
 * Switches between PLAN, REVIEW, and SHIP previews via React state.
 */
export function InteractiveTour() {
  const [activeTab, setActiveTab] = useState('plan'); // 'plan' | 'review' | 'ship'

  const tourTabs = [
    { id: 'plan', label: 'PLAN', icon: FolderKanban, description: 'Sprint planning & tracking' },
    { id: 'review', label: 'REVIEW', icon: GitPullRequest, description: 'Code review pipeline' },
    { id: 'ship', label: 'SHIP', icon: Rocket, description: 'Automated deployments' },
  ];

  return (
    <section id="tour" className="scroll-mt-20 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.06]">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4 mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-mono text-indigo-400">
          Interactive Product Tour
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-50 tracking-tight">
          See how DevFlow keeps work moving.
        </h2>
        <p className="text-base sm:text-lg text-slate-400 leading-relaxed font-normal">
          Explore the workspace from planning to review to deployment.
        </p>
      </div>

      {/* Interactive Tabs Bar */}
      <div className="max-w-xl mx-auto mb-8">
        <div 
          role="tablist" 
          aria-label="Product Tour Stages"
          className="grid grid-cols-3 gap-1 bg-[#111827] p-1.5 rounded-xl border border-white/[0.08]"
        >
          {tourTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                id={`tour-tab-${tab.id}`}
                aria-selected={isActive}
                aria-controls={`tour-panel-${tab.id}`}
                tabIndex={0}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center justify-center py-2.5 px-3 rounded-lg text-xs font-mono font-bold transition-all focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic Tab Content Display */}
      <div className="max-w-4xl mx-auto">
        {activeTab === 'plan' && (
          <div id="tour-panel-plan" role="tabpanel" aria-labelledby="tour-tab-plan" className="animate-in fade-in duration-200">
            <PlanPreview />
          </div>
        )}
        {activeTab === 'review' && (
          <div id="tour-panel-review" role="tabpanel" aria-labelledby="tour-tab-review" className="animate-in fade-in duration-200">
            <ReviewPreview />
          </div>
        )}
        {activeTab === 'ship' && (
          <div id="tour-panel-ship" role="tabpanel" aria-labelledby="tour-tab-ship" className="animate-in fade-in duration-200">
            <ShipPreview />
          </div>
        )}
      </div>

    </section>
  );
}
