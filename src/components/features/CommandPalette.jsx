import React, { useState } from 'react';
import { MOCK_COMMANDS } from '../../data/mockDashboardData';
import { Search, Command, CheckCircle2, Terminal, ArrowRight } from 'lucide-react';

/**
 * DevFlow Command Palette & Velocity Showcase
 * Focused on keyboard-driven workflow and high-speed developer experience.
 */
export function CommandPalette() {
  const [selectedCommand, setSelectedCommand] = useState(null);
  const [feedbackMessage, setFeedbackMessage] = useState(null);

  const handleCommandSelect = (cmd) => {
    setSelectedCommand(cmd.id);
    let msg = `Executed: ${cmd.label}`;
    if (cmd.id === 'cmd-1') msg = 'Issue draft created DEV-382';
    if (cmd.id === 'cmd-2') msg = 'Sprint 42 Overview opened';
    if (cmd.id === 'cmd-3') msg = '8 active PR reviews loaded';
    if (cmd.id === 'cmd-4') msg = 'Staging deployment pipeline triggered';
    if (cmd.id === 'cmd-5') msg = 'Switched workspace to Acme Eng';
    
    setFeedbackMessage(msg);
    setTimeout(() => {
      setFeedbackMessage(null);
    }, 3000);
  };

  return (
    <section id="workflow" className="scroll-mt-20 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.06]">
      <div id="docs" className="scroll-mt-24" />
      
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4 mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-mono text-indigo-400">
          Developer Experience
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-50 tracking-tight">
          Stay in the flow.
        </h2>
        <p className="text-base sm:text-lg text-slate-400 leading-relaxed font-normal">
          Your workspace should move at the speed you think.
        </p>
      </div>

      {/* Command Palette Visual Preview Box */}
      <div className="max-w-2xl mx-auto">
        <div className="bg-[#111827] border border-white/[0.1] rounded-2xl p-4 sm:p-6 shadow-2xl space-y-4 relative overflow-hidden">
          
          {/* Header Input Mockup */}
          <div className="flex items-center justify-between bg-[#090D16] border border-white/[0.08] px-4 py-3 rounded-xl text-sm font-mono text-slate-300">
            <div className="flex items-center gap-2.5 flex-1 min-w-0">
              <Search className="w-4 h-4 text-indigo-400 flex-shrink-0" />
              <span className="truncate text-slate-300">Search DevFlow actions...</span>
            </div>
            
            {/* Keyboard Hotkey Hint */}
            <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400 bg-slate-800 px-2.5 py-1 rounded border border-slate-700">
              <Command className="w-3 h-3 text-indigo-400" />
              <span>K</span>
              <span className="text-slate-500">/</span>
              <span>Ctrl K</span>
            </div>
          </div>

          {/* Interactive Command Action Items */}
          <div className="space-y-1.5 pt-1">
            <div className="px-2 pb-1 text-[11px] font-mono text-slate-500 uppercase tracking-wider">
              Popular Actions (Click to Test)
            </div>

            {MOCK_COMMANDS.map((cmd) => {
              const isSelected = selectedCommand === cmd.id;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  onClick={() => handleCommandSelect(cmd)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-mono transition-all focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    isSelected
                      ? 'bg-indigo-600/30 text-white border border-indigo-500/50'
                      : 'bg-[#0F172A]/70 text-slate-300 hover:bg-[#0F172A] hover:text-white border border-white/[0.04]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-indigo-400 font-bold">&gt;</span>
                    <span>{cmd.label}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-slate-500">{cmd.category}</span>
                    <kbd className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-400 text-[10px]">
                      {cmd.shortcut}
                    </kbd>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Action Result Feedback Badge */}
          {feedbackMessage && (
            <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono flex items-center gap-2 animate-in fade-in slide-in-from-bottom-2 duration-150">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>{feedbackMessage}</span>
            </div>
          )}

          <div className="pt-2 text-center text-xs font-mono text-slate-500">
            Click any command to trigger live UI feedback preview
          </div>

        </div>
      </div>

    </section>
  );
}
