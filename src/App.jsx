import React from 'react';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './components/hero/HeroSection';
import { DashboardMockup } from './components/dashboard/DashboardMockup';
import { ValuePillars } from './components/features/ValuePillars';
import { InteractiveTour } from './components/features/InteractiveTour';
import { CommandPalette } from './components/features/CommandPalette';
import { BottomCTA } from './components/cta/BottomCTA';
import { Footer } from './components/layout/Footer';

/**
 * DevFlow Premium Homepage — Final Complete Implementation
 * Cohesive single-page developer workspace SaaS experience for Acdyon Technologies.
 */
export default function App() {
  return (
    <div className="min-h-screen bg-[#090D16] text-[#F8FAFC] flex flex-col justify-between selection:bg-indigo-500/30 selection:text-indigo-200 overflow-x-hidden">
      
      {/* 1. Responsive Sticky Navbar */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 2. Hero Section */}
        <HeroSection />

        {/* 3. Primary Interactive Dashboard Mockup */}
        <DashboardMockup />

        {/* 4. Core Value Pillars (4-Card Grid) */}
        <ValuePillars />

        {/* 5. Interactive Product Tour (PLAN | REVIEW | SHIP) */}
        <InteractiveTour />

        {/* 6. Developer Experience & Command Palette Showcase */}
        <CommandPalette />

        {/* 7. Final Closing Call-to-Action */}
        <BottomCTA />
      </main>

      {/* 8. Semantic Footer */}
      <Footer />

    </div>
  );
}
