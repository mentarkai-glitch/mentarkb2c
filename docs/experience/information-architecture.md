# Information Architecture - Web & Mobile

## Next.js App Router Structure (pps/web/app)
- layout.tsx: global chrome (neon top bar, gradient background, support widget portal).
- page.tsx: landing + onboarding CTA.
- (auth)/onboarding
  - page.tsx: progressive profile capture (steps: welcome, goals, preferences, guardian consent).
  - wallet/page.tsx: placeholder wallet stub with upgrade messaging.
- (dashboard)/student
  - layout.tsx: glassmorphism shell with neon side nav, streak capsule ribbon.
  - page.tsx: Daily Assistant overview (task capsules, Quantum Boost banner).
  - rk folder
    - page.tsx: My ARKs grid/list toggle.
    - [arkId]/page.tsx: ARK detail (milestones, timeline, resources tabs).
    - create/page.tsx: ARK builder wizard (template select, milestones, publish).
  - mentor/page.tsx: AI Mentor chat lane with persona carousel.
  - community/page.tsx: read-only highlight feed with locked interactions.
  - nalytics/page.tsx: progress stats, emotion trends (MVP read-only).
- (guardian) namespace for parent invite accept + dashboard stub.
- pi routes (App Router handlers) for onboarding, arks, mentor chat, referrals, notifications.

## Expo Mobile Navigation (pps/mobile/src)
- 
avigation/RootNavigator.tsx: stack navigator with onboarding flow -> tab shell.
- screens/Onboarding/*
  - Welcome, Goals, Preferences, Consent, Summary screens.
- screens/Tabs/*
  - HomeScreen: Daily Assistant summary + streak.
  - ArksScreen: ARK list with progress chips.
  - MentorScreen: chat interface with quick prompts.
  - CommunityScreen: curated highlights with locked actions.
  - ProfileScreen: wallet stub, referral code, notification preferences.
- Nested modals: CreateArkModal, TaskDetailSheet, EmotionCheckInSheet.

## Content Hierarchy Principles
- Primary navigation surfaces mentor + ARK actions above community.
- Secondary actions in floating quick action button (FAB) for Create ARK/Task/Note.
- Status indicators: streak puck in header, sentiment orbit overlay on mentor chat, progress bars within cards.
- Accessibility: ensure keyboard navigation order mirrors hierarchy; provide skip links to main content and chat input.

## Data Context Mapping
- Global providers for auth, user profile, streak stats, ARK summary, mentor presence state.
- Per-route data fetching pattern: server components for high-level data, client components for interactivity (chat, drag/drop timeline).
- Edge caching to prefetch onboarding questions and template metadata.

## Content Surface Inventory
- Landing hero, onboarding steps, dashboard cards, ARK builder sections, mentor chat, daily assistant, community feed, profile/modals.
- Each surface tagged with analytics IDs for PostHog event binding (e.g., surface:onboarding-goals, surface:mentor-chat).
