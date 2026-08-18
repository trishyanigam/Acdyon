import React from 'react';
import { Layers } from 'lucide-react';

/**
 * DevFlow Semantic Footer Component
 * Includes brand wordmark, product navigation columns, legal links, and clear demo system status.
 */
export function Footer() {
  const footerLinks = {
    product: [
      { label: 'Features', href: '#features' },
      { label: 'Product Tour', href: '#tour' },
      { label: 'Workflow', href: '#workflow' },
      { label: 'Docs', href: '#docs' },
    ],
    resources: [
      { label: 'Documentation', href: '#docs' },
      { label: 'Changelog (v2.4)', href: '#tour' },
      { label: 'Keyboard Shortcuts', href: '#workflow' },
      { label: 'Help & Guides', href: '#docs' },
    ],
    company: [
      { label: 'About Product', href: '#' },
      { label: 'Engineering Blog', href: '#' },
      { label: 'Careers (Hiring)', href: '#' },
      { label: 'Contact Team', href: '#' },
    ],
    legal: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Security Overview', href: '#' },
    ],
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#090D16] text-slate-400 text-sm font-sans pt-16 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Top Footer Grid */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
        
        {/* Brand & Value Statement (Spans 2 columns on desktop) */}
        <div className="col-span-2 space-y-4">
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400 group-hover:border-indigo-400 transition-colors">
              <Layers className="w-4 h-4" />
            </div>
            <span className="font-bold text-lg tracking-tight text-slate-100 group-hover:text-white transition-colors">
              DevFlow
            </span>
          </a>

          <p className="text-sm text-slate-400 max-w-xs leading-relaxed">
            Everything your team needs to ship software faster. One focused workspace for engineering velocity.
          </p>

          {/* System Status Indicator (Explicit Demo Status) */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Demo system operational</span>
          </div>
        </div>

        {/* Column 1: Product */}
        <div className="space-y-3">
          <h4 className="text-xs font-mono text-slate-200 font-bold uppercase tracking-wider">
            Product
          </h4>
          <ul className="space-y-2 text-xs font-mono">
            {footerLinks.product.map((link) => (
              <li key={link.label}>
                <a 
                  href={link.href} 
                  className="text-slate-400 hover:text-slate-200 transition-colors focus-visible:ring-2 focus-visible:ring-indigo-500 rounded px-1 -ml-1"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 2: Resources */}
        <div className="space-y-3">
          <h4 className="text-xs font-mono text-slate-200 font-bold uppercase tracking-wider">
            Resources
          </h4>
          <ul className="space-y-2 text-xs font-mono">
            {footerLinks.resources.map((link) => (
              <li key={link.label}>
                <a 
                  href={link.href} 
                  className="text-slate-400 hover:text-slate-200 transition-colors focus-visible:ring-2 focus-visible:ring-indigo-500 rounded px-1 -ml-1"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Legal & Company */}
        <div className="space-y-3">
          <h4 className="text-xs font-mono text-slate-200 font-bold uppercase tracking-wider">
            Legal & Info
          </h4>
          <ul className="space-y-2 text-xs font-mono">
            {footerLinks.legal.map((link) => (
              <li key={link.label}>
                <a 
                  href={link.href} 
                  className="text-slate-400 hover:text-slate-200 transition-colors focus-visible:ring-2 focus-visible:ring-indigo-500 rounded px-1 -ml-1"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Bottom Sub-Footer Bar */}
      <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
        <div>
          DevFlow SaaS © {new Date().getFullYear()} — Fictional Product Concept
        </div>
        <div className="text-slate-600">
          Acdyon Technologies Frontend Assignment (Part 2 — Premium Home Page)
        </div>
      </div>

    </footer>
  );
}
