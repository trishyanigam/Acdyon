import React, { useState, useEffect } from 'react';
import { Button } from '../ui/Button';
import { Layers, Menu, X, ArrowRight } from 'lucide-react';

/**
 * DevFlow Sticky Responsive Navbar
 * Desktop: Wordmark + Navigation Links + CTAs
 * Mobile (390px): Compact header + accessible drawer menu
 */
export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile menu on ESC key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'Features', href: '#features' },
    { label: 'Product Tour', href: '#tour' },
    { label: 'Workflow', href: '#workflow' },
    { label: 'Docs', href: '#docs' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.08] bg-[#090D16]/85 backdrop-blur-md transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo & Wordmark */}
        <a 
          href="#" 
          className="flex items-center gap-2.5 group focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-lg p-1 transition-opacity"
          aria-label="DevFlow Homepage"
        >
          <div className="w-8 h-8 rounded-lg bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400 group-hover:border-indigo-400 transition-colors shadow-sm shadow-indigo-500/10">
            <Layers className="w-4 h-4" />
          </div>
          <span className="font-bold text-lg tracking-tight text-slate-50 group-hover:text-white transition-colors">
            DevFlow
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2" aria-label="Main Navigation">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-3 py-1.5 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-md transition-colors focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => {
            const el = document.getElementById('dashboard-preview');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}>
            Explore Demo
          </Button>
          <Button variant="primary" size="sm" onClick={() => {
            const el = document.getElementById('dashboard-preview');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}>
            <span>Start Building</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </div>

        {/* Mobile Hamburger Trigger (390px target) */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/60 focus-visible:ring-2 focus-visible:ring-indigo-500 transition-colors"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
        >
          {mobileMenuOpen ? <X className="w-6 h-6 text-slate-200" /> : <Menu className="w-6 h-6 text-slate-200" />}
        </button>
      </div>

      {/* Mobile Drawer Overlay & Dropdown (390px Viewport Support) */}
      {mobileMenuOpen && (
        <div 
          id="mobile-navigation-drawer"
          className="md:hidden fixed inset-x-0 top-16 bg-[#090D16] border-b border-white/[0.1] px-4 py-6 shadow-2xl space-y-4 animate-in fade-in slide-in-from-top-2 duration-200"
        >
          <nav className="flex flex-col space-y-2" aria-label="Mobile Navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 text-base font-medium text-slate-200 hover:bg-slate-800/80 rounded-lg transition-colors border border-transparent hover:border-slate-700/50"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-4 border-t border-white/[0.08] flex flex-col gap-2.5">
            <Button 
              variant="outline" 
              className="w-full justify-center py-2.5" 
              onClick={() => {
                setMobileMenuOpen(false);
                const el = document.getElementById('dashboard-preview');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Explore Demo
            </Button>
            <Button 
              variant="primary" 
              className="w-full justify-center py-2.5"
              onClick={() => {
                setMobileMenuOpen(false);
                const el = document.getElementById('dashboard-preview');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span>Start Building</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
