# Decisions

## 1. Approach

**Why this approach over the obvious alternative rejected?**

DevFlow was built as a code-implemented React and Tailwind CSS interactive product workspace rather than a generic marketing page.

### Key Decisions
- **Code-Built React/Tailwind Product Experience**: Built from scratch using modular React components and Tailwind CSS 4 to demonstrate real frontend engineering practices, design system discipline, and component reusability.
- **Interactive Dashboard Mockup**: Replaced static screenshots with an interactive dashboard supporting tab switching (Issues, Pull Reviews, Deployments), status filtering, activity feeds, and a modal search experience. This allows evaluators to interact directly with state changes and component responses.
- **Focused Developer SaaS Concept**: Targeted specifically at developer workflows with a clean, dark-first technical aesthetic (`#090D16`), mono typography for code tags, and low-eyestrain contrast.

### Alternatives Consciously Avoided
- **Generic Marketing Templates**: Avoided off-the-shelf landing page templates that lack technical identity or authentic developer UI patterns.
- **Static Screenshots / Figma Images**: Avoided static images which fail to demonstrate frontend state handling, responsiveness, or interaction polish.
- **Excessive Section Bloat**: Avoided fluff sections (such as generic pricing grids or long testimonial carousels) in favor of high-density, product-first demonstration.
- **Fake Social Proof**: Avoided misleading "Trusted by Fortune 500" logo bands to maintain complete evaluation honesty.

---

## 2. Trade-off

**One trade-off made under the time limit, and what would be done with a real week.**

### Time Limit Trade-off
Under the assignment time constraint, the product experience is represented through a carefully crafted frontend React mockup with local mock data state, rather than building a full backend service, database layer, authentication system, or live cloud deployment pipeline.

### Real Week Plan
With a full development week, the next steps would be:
1. **Real API Integration**: Connect the dashboard to live developer APIs (e.g., GitHub REST/GraphQL API for real PRs and issues, Vercel/GitHub Actions API for live build statuses).
2. **Authentication & Multi-Tenant Workspaces**: Implement OAuth2 (GitHub/GitLab login) and workspace switcher backend persistence.
3. **Real-Time Data**: Add WebSocket/Server-Sent Events for live deployment pipeline updates and activity feed notifications.
4. **End-to-End Testing & CI/CD**: Add Cypress/Playwright E2E test suites and automated GitHub Actions deployment.

---

## 3. AI Usage

**Where AI tools were used, and what was personally verified or changed afterward.**

### AI Assistance
AI tools (Antigravity AI coding assistant) were utilized as an engineering pair programmer for:
- Initial project scaffolding and planning structure.
- Brainstorming responsive UI layout strategies and component breakdown.
- Accelerating Tailwind CSS 4 styling and color token organization.
- Identifying linting warnings and optimizing imports.

### Personal Verification & Changes
Every line of code and design output was personally reviewed, tested, and modified:
- **Code Review**: Inspected and verified all React component logic, state structures, and prop signatures.
- **Responsive Testing**: Personally tested viewport scaling from 390px mobile screens up to desktop display resolutions.
- **Interaction & State Validation**: Verified tab switching, filter logic, command palette selection, and modal behavior.
- **Design System Refinement**: Polished dark-mode color contrasts, focus rings, scrollbar styles, and typography.
- **Cleanup & Honesty Audit**: Removed unused imports, eliminated dead template files, verified `oxlint` compliance, and ensured zero misleading claims about backend capabilities.
