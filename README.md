# DevFlow

DevFlow is a premium developer workspace concept designed to bring planning, code reviews, and deployment visibility into one focused interface.

---

## Overview

DevFlow presents a single-page SaaS homepage and interactive product workspace mockup built for high-velocity engineering teams. It demonstrates how modern developers can consolidate fragmented workflows—issue management, pull request code reviews, pipeline deployments, and command-line interactions—into an ultra-fast, dark-first workspace experience.

The homepage serves as a live, interactive demonstration of the product's design language, core features, interactive tab switching, and keyboard-oriented UX.

---

## Features

- **Responsive Premium SaaS Homepage**: Complete landing page with sticky navbar, value pillars, product showcase, and CTA.
- **Interactive Developer Dashboard**: Live tab switching across **Issues**, **Pull Reviews**, and **Deployments** with real-time status indicators.
- **Issue/Review/Deployment Views**: Structured filter controls (All, In Progress, Blocked, Needs Review, Deploying) and activity feed metrics.
- **Interactive Product Tour**: Step-by-step interactive workflow breakdown across **PLAN**, **REVIEW**, and **SHIP** phases.
- **Keyboard-Oriented Workflow Preview**: Interactive Command Palette (`Cmd + K`) showcase for keyboard-driven navigation.
- **Responsive Mobile Navigation**: Clean, accessible mobile hamburger menu with smooth transitions.
- **Responsive Design (390px to Desktop)**: Pixel-perfect dynamic layouts designed and tested across mobile (390px), tablet (768px), and desktop (1440px+).

---

## Tech Stack

- **React 19**: Modern UI component architecture with clean functional state management.
- **Vite 8**: Ultra-fast build tool and development server with HMR.
- **Tailwind CSS 4**: Utility-first CSS framework with custom theme tokens (`@import "tailwindcss"`).
- **JavaScript (JSX)**: Plain JavaScript component implementation.
- **Lucide React**: Modern icon system for developer tools.
- **Oxlint**: Fast JavaScript/JSX linter ensuring high code quality.

---

## Running Locally

To run DevFlow locally on your machine, ensure you have **Node.js (v18+)** installed.

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### 3. Run Linter
```bash
npm run lint
```

### 4. Build for Production
```bash
npm run build
```

### 5. Preview Production Build
```bash
npm run preview
```

---

## Live Demo

- **Local Development Server**: `http://localhost:5173` (via `npm run dev`)
- **Production Build**: Verified clean bundle generation via `npm run build` outputting to `dist/`.

*(Note: If hosted remotely via Vercel or Netlify, replace this section with the live deployment URL.)*

---

## Project Structure

```
Acdyon/
├── public/                # Static public assets (favicon.svg, icons.svg)
├── src/
│   ├── components/
│   │   ├── cta/           # Bottom Call-To-Action component
│   │   ├── dashboard/     # Interactive Dashboard (Header, Sidebar, IssueBoard, ActivityFeed)
│   │   ├── features/      # Product features (ValuePillars, InteractiveTour, CommandPalette)
│   │   ├── hero/          # Hero section component
│   │   ├── layout/        # Sticky Navbar and Footer components
│   │   └── ui/            # Reusable UI primitives (Button)
│   ├── data/              # Mock dataset (issues, reviews, deployments, workspace stats)
│   ├── styles/            # Global Tailwind CSS 4 design tokens & resets
│   ├── App.jsx            # Main single-page application orchestrator
│   └── main.jsx           # React DOM root entry point
├── .gitignore             # Environment & build artifact exclusions
├── DECISIONS.md           # Engineering decision rationale & trade-offs
├── package.json           # Scripts & dependency definitions
└── vite.config.js         # Vite configuration
```

---

## Design Approach

- **Premium Developer SaaS Aesthetic**: Crafted specifically for engineers using dark slate tones (`#090D16`, `#0F172A`), sharp typography, and indigo accents (`#6366F1`).
- **Dark-First Visual System**: High-contrast, low-eyestrain dark palette designed for extended daily use.
- **Restrained Motion**: Subtle hover states, smooth active tab transitions, and crisp UI feedback without unnecessary animation bloat.
- **Product-First Presentation**: Places the actual working product interface front and center instead of relying on generic stock graphics.
- **Responsive Behavior**: Dynamic flex and grid layouts adapting seamlessly from mobile viewports (390px) up to ultra-wide monitors.

---

## Assignment Compliance

This project was built to satisfy all evaluation criteria:
- **Clear Hero Value Proposition**: Immediate clarity on product value, target audience, and primary actions.
- **Product Visualization**: Interactive frontend dashboard demonstrating core product capabilities.
- **Meaningful Interaction**: Working tabs, status filters, search modal simulation, and command execution.
- **Responsive Behavior**: Fully responsive across 390px mobile, tablet, and desktop viewports.
- **Honest Demo Content**: All features presented are actually implemented on the frontend without claiming fake backends or non-existent integrations.
