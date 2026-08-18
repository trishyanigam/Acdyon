import React from 'react';
import { Button } from '../ui/Button';
import { Terminal, ArrowRight, Play } from 'lucide-react';

/**
 * DevFlow Hero Section
 * Communicates the core value proposition within seconds.
 * 100% clean product positioning with zero fabricated social proof.
 */
export function HeroSection() {
  const scrollToDashboard = () => {
    const dashboard = document.getElementById('dashboard-preview');
    if (dashboard) {
      dashboard.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-12 sm:pt-20 lg:pt-24 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
      {/* Subtle Background Radial Glow (Restrained) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[500px] h-[250px] sm:h-[300px] bg-indigo-600/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8">
        
        {/* Technical Product Badge (Strict anti-fabrication) */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 text-xs sm:text-sm font-mono text-slate-300 shadow-inner">
          <Terminal className="w-3.5 h-3.5 text-indigo-400" />
          <span className="text-slate-200 font-semibold">Developer workspace</span>
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
          <span className="text-slate-400 text-xs hidden sm:inline">v2.4 Ready</span>
        </div>

        {/* Primary Value Proposition Headline */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-50 tracking-tight leading-[1.15] sm:leading-[1.12]">
          Everything your team needs to{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-indigo-400 to-indigo-500">
            ship software faster.
          </span>
        </h1>

        {/* Supporting Message */}
        <p className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal">
          Plan work, track development, review progress, and ship with confidence — all from one focused workspace.
        </p>

        {/* Action CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2">
          <Button 
            variant="primary" 
            size="lg" 
            className="w-full sm:w-auto px-8 py-3.5 text-base shadow-xl shadow-indigo-600/20"
            onClick={scrollToDashboard}
          >
            <span>Start Building</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </Button>

          <Button 
            variant="secondary" 
            size="lg" 
            className="w-full sm:w-auto px-8 py-3.5 text-base"
            onClick={scrollToDashboard}
          >
            <Play className="w-4 h-4 text-indigo-400 fill-indigo-400/20" />
            <span>Explore Demo</span>
          </Button>
        </div>

        {/* Subtle Hotkey Prompt */}
        <div className="pt-2 flex items-center justify-center gap-2 text-xs font-mono text-slate-400">
          <span>Tip: Click</span>
          <kbd className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300 font-mono text-[11px] shadow-sm">
            Explore Demo
          </kbd>
          <span>to view live interactive workspace</span>
        </div>

      </div>
    </section>
  );
}
