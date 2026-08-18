import React from 'react';
import { Button } from '../ui/Button';
import { ArrowRight, Play, Command } from 'lucide-react';

/**
 * DevFlow Final Closing CTA Banner Section
 * Natural, premium conclusion of the homepage layout.
 */
export function BottomCTA() {
  const scrollToDashboard = () => {
    const el = document.getElementById('dashboard-preview');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.06]">
      <div className="relative bg-[#111827] border border-white/[0.1] rounded-2xl p-8 sm:p-12 lg:p-16 text-center overflow-hidden shadow-2xl shadow-indigo-500/5">
        
        {/* Subtle Background Radial Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[450px] h-[200px] bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto space-y-6">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-mono text-indigo-400">
            <Command className="w-3 h-3 text-indigo-400" />
            <span>DevFlow Workspace</span>
          </div>

          {/* Headline */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-50 tracking-tight leading-tight">
            Ready to ship without the chaos?
          </h2>

          {/* Supporting text */}
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Bring planning, reviews, and deployments into one focused engineering workspace.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-4">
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

          {/* Subtle Tip */}
          <p className="text-xs font-mono text-slate-500 pt-2">
            No signup required to explore full interactive demo cockpit
          </p>

        </div>
      </div>
    </section>
  );
}
