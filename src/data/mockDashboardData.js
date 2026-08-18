/**
 * DevFlow Fictional Demo Workspace Data
 * 
 * IMPORTANT: All data contained in this file represents fictional product UI demo content
 * for the DevFlow workspace mockup. No real customer data, user counts, or social proof.
 */

export const MOCK_WORKSPACE = {
  name: 'Acme Eng',
  currentWorkspace: 'Main Workspace',
  activeSprint: {
    name: 'Sprint 42',
    progressPercent: 82,
    storiesCompleted: 18,
    totalStories: 22,
    daysRemaining: 4,
  },
  metrics: {
    totalIssues: 24,
    inProgressIssues: 14,
    inReviewIssues: 6,
    completedIssues: 4,
    activeReviews: 8,
    blockingReviews: 2,
    avgReviewTime: '1.2h',
    deploymentsToday: 12,
    deploySuccessRate: 100,
    lastDeployTime: '4m ago',
  },
};

export const MOCK_RECENT_ACTIVITY = [
  {
    id: 'act-1',
    type: 'pr_merged',
    title: 'PR #142 merged',
    description: 'feat(auth): add OAuth2 provider support',
    author: '@alex',
    timestamp: '12m ago',
    badge: 'Merged',
    badgeColor: 'indigo',
  },
  {
    id: 'act-2',
    type: 'deployment',
    title: 'Production deployment completed',
    description: 'v2.4.1-build.892 → US-East (Virginia)',
    author: 'System Bot',
    timestamp: '4m ago',
    badge: 'Success',
    badgeColor: 'emerald',
  },
  {
    id: 'act-3',
    type: 'issue_created',
    title: 'New issue created',
    description: 'DEV-381: Fix memory leak in WebSocket stream',
    author: '@marcus',
    timestamp: '22m ago',
    badge: 'High Priority',
    badgeColor: 'amber',
  },
  {
    id: 'act-4',
    type: 'ci_passed',
    title: 'CI Pipeline passed',
    description: 'main branch — 1,420 / 1,420 test suite passed',
    author: 'GitHub Actions',
    timestamp: '35m ago',
    badge: 'Passed',
    badgeColor: 'emerald',
  },
  {
    id: 'act-5',
    type: 'review_approved',
    title: 'Code review approved',
    description: 'DEV-376: Standardize API error responses',
    author: '@sarah',
    timestamp: '48m ago',
    badge: 'Approved',
    badgeColor: 'indigo',
  },
];

export const MOCK_ISSUES = [
  {
    id: 'DEV-381',
    title: 'Fix memory leak in WebSocket stream',
    priority: 'High',
    status: 'In Progress',
    assignee: '@marcus',
    category: 'Backend',
    updatedAt: '10m ago',
  },
  {
    id: 'DEV-380',
    title: 'Implement Dark Mode CSS token fallback system',
    priority: 'Medium',
    status: 'In Review',
    assignee: '@elena',
    category: 'Frontend',
    updatedAt: '25m ago',
  },
  {
    id: 'DEV-379',
    title: 'Optimize Redis cache invalidation on user session destroy',
    priority: 'High',
    status: 'In Progress',
    assignee: '@alex',
    category: 'Infrastructure',
    updatedAt: '1h ago',
  },
  {
    id: 'DEV-378',
    title: 'Add status filter dropdown to deployment dashboard',
    priority: 'Low',
    status: 'In Review',
    assignee: '@devon',
    category: 'Frontend',
    updatedAt: '2h ago',
  },
  {
    id: 'DEV-377',
    title: 'Automate DB migration rollbacks in staging env',
    priority: 'Medium',
    status: 'Done',
    assignee: '@chen',
    category: 'DevOps',
    updatedAt: '3h ago',
  },
];

export const MOCK_REVIEWS = [
  {
    id: 'PR-145',
    title: 'feat(deploy): zero-downtime canary deployment pipeline',
    author: '@chen',
    reviewers: ['@alex', '@sarah'],
    status: 'Review Requested',
    comments: 5,
    ciStatus: 'Passing',
  },
  {
    id: 'PR-144',
    title: 'fix(perf): index user_id on active workspace sessions table',
    author: '@alex',
    reviewers: ['@marcus'],
    status: 'Approved',
    comments: 2,
    ciStatus: 'Passing',
  },
  {
    id: 'PR-143',
    title: 'refactor(ui): update dashboard stat card components to grid layout',
    author: '@elena',
    reviewers: ['@devon'],
    status: 'Changes Requested',
    comments: 8,
    ciStatus: 'Passing',
  },
];

export const MOCK_DEPLOYMENTS = [
  {
    id: 'dep-892',
    version: 'v2.4.1-build.892',
    environment: 'Production (US-East)',
    status: 'Healthy',
    deployedAt: '4m ago',
    duration: '42s',
    commit: '8f91a2c',
  },
  {
    id: 'dep-891',
    version: 'v2.4.1-rc.3',
    environment: 'Staging (EU-Central)',
    status: 'Healthy',
    deployedAt: '1h ago',
    duration: '38s',
    commit: '7a41b9d',
  },
  {
    id: 'dep-890',
    version: 'v2.4.0-final',
    environment: 'Production (US-West)',
    status: 'Healthy',
    deployedAt: '6h ago',
    duration: '45s',
    commit: '6c22e1a',
  },
];

export const MOCK_COMMANDS = [
  { id: 'cmd-1', label: 'Create new issue', shortcut: 'C', category: 'Actions' },
  { id: 'cmd-2', label: 'Go to Sprint Overview', shortcut: 'G O', category: 'Navigation' },
  { id: 'cmd-3', label: 'Go to Code Reviews', shortcut: 'G R', category: 'Navigation' },
  { id: 'cmd-4', label: 'Trigger Staging Deploy', shortcut: 'D S', category: 'DevOps' },
  { id: 'cmd-5', label: 'Switch Workspace', shortcut: 'W S', category: 'Settings' },
];
