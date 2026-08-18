import React from 'react';
import { FeatureCard } from './FeatureCard';
import { FolderKanban, GitPullRequest, Rocket, Terminal } from 'lucide-react';

/**
 * DevFlow Core Value Pillars Section
 * Displays 4 pillars of the developer workspace
 */
export function ValuePillars() {
  const pillars = [
    {
      id: 'planning',
      title: 'Unified Planning',
      description: 'Turn product work into clear, actionable engineering tasks.',
      icon: FolderKanban,
      indicator: '01 / Plan',
    },
    {
      id: 'reviews',
      title: 'Live Code Reviews',
      description: 'Keep reviews visible, organized, and moving toward completion.',
      icon: GitPullRequest,
      indicator: '02 / Review',
    },
    {
      id: 'deployments',
      title: 'Deployment Visibility',
      description: 'See what is shipping, what passed, and what needs attention.',
      icon: Rocket,
      indicator: '03 / Ship',
    },
    {
      id: 'velocity',
      title: 'Keyboard-Driven Workflow',
      description: 'Move through your workspace quickly without breaking focus.',
      icon: Terminal,
      indicator: '04 / Velocity',
    },
  ];

  return (
    <section id="features" className="scroll-mt-20 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.06]">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4 mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-mono text-indigo-400">
          Core Pillars
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-50 tracking-tight">
          Everything stays in flow.
        </h2>
        <p className="text-base sm:text-lg text-slate-400 leading-relaxed font-normal">
          One focused workspace for the work that moves software forward.
        </p>
      </div>

      {/* 4-Pillar Grid (Responsive: 1-col 390px, 2-col tablet, 4-col desktop) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {pillars.map((pillar) => (
          <FeatureCard
            key={pillar.id}
            icon={pillar.icon}
            title={pillar.title}
            description={pillar.description}
            indicatorText={pillar.indicator}
          />
        ))}
      </div>
    </section>
  );
}
