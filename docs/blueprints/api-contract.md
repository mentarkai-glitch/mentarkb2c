# API Contract Outline

## REST Endpoints (Next.js App Router handlers)
- POST /api/onboarding/start
  - Request: { providerToken?, answers, guardianEmail? }
  - Response: { profileId, nextStep, referralCode }
- POST /api/onboarding/consent
  - Request: { linkId, signature, consentFlags }
  - Response: { status: "approved" }
- GET /api/arks
  - Query: status?, view?
  - Response: { arks: [{ id, title, progress, dueDate, theme }] }
- POST /api/arks
  - Request: { templateId, title, milestones, visibility }
  - Response: { arkId }
- GET /api/arks/{arkId}
  - Response: { ark, milestones, tasks }
- POST /api/mentor/chat
  - Request: { persona, message, attachments? }
  - Response: { reply, actions, sentiment, provider }
- POST /api/assistant/tasks
  - Request: { title, category, schedule }
  - Response: { taskId }
- PATCH /api/assistant/tasks/{taskId}
  - Request: { status, completedAt }
  - Response: { status }
- GET /api/community/highlights
  - Response: { highlights, leaderboard }
- POST /api/referrals/activate
  - Request: { code }
  - Response: { rewardUnlocked }
- POST /api/notifications/preferences
  - Request: { email: { onboarding, mentor, referral }, push: {...} }
  - Response: { updatedAt }

## Edge Functions / Serverless
- unctions/notification-dispatcher
  - Triggered via cron; processes pending notifications queue.
- unctions/mentor-latency-monitor
  - Schedules synthetic mentor ping, emits alerts if thresholds exceeded.
- unctions/anonymize-emotions
  - Runs nightly to anonymize logs older than 30 days.

## Webhooks
- POST /api/webhooks/stripe
  - Handles payment events when premium launches.
- POST /api/webhooks/runpod
  - Optional async completion hook for long-running inferences.
- POST /api/webhooks/posthog
  - Mirror key behavioral events to Notion automation.

## Shared Packages Responsibilities
- @mentark/ui: design system components (Button, NeonCard, GlassPanel, PersonaCarousel).
- @mentark/hooks: Zustand stores and React hooks for user profile, ARK cache, mentor session state.
- @mentark/lib: API client wrappers, analytics helpers, feature flag utilities.
- @mentark/config: tokens (colors, typography, motion), feature flag defaults, persona prompt versions.
