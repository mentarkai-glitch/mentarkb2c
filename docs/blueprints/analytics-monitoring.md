# Analytics & Monitoring Design

## PostHog Event Map
- onboarding_started, onboarding_completed
  - Properties: provider, guardian_required, duration_seconds
- mentor_request, mentor_response, mentor_fallback_triggered
  - Properties: persona, provider, latency_ms, success
- rk_created, rk_published, rk_milestone_completed
  - Properties: 	emplate_id, duration_weeks, isibility
- 	ask_completed
  - Properties: category, source, streak_length
- emotion_logged
  - Properties: mood, quantum_boost_active
- eferral_invite_sent, eferral_reward_unlocked
  - Properties: channel, eward_type
- 
otification_preference_updated
  - Properties: channel, category, enabled

## Dashboard KPIs
- Funnel: onboarding start -> completion -> first ARK -> first mentor chat -> streak day 3.
- Cohorts: Quantum Boost participants vs non-participants.
- Retention: weekly active, ARK completion, sentiment trend.

## Sentry Observability
- Release tagging via Git SHA + feature flag snapshot.
- Alert rules: mentor latency > 2500 ms P95 for 5 min; API error rate > 5%.
- Breadcrumbs capture PostHog event IDs to cross-reference issues.

## Monitoring Pipeline
- Vercel logs piped to DataDog (optional) or stored for 7 days.
- Supabase logs aggregated for RLS violation detection.
- RunPod GPU metrics tracked; alert when utilization > 90% for 10 min.

## Notification Cadence Tracking
- Store scheduled sends in 
otifications table; analytics property campaign_id.
- PostHog insight for open/click rates once email provider integrated.

## Privacy Considerations
- Use anonymous IDs for analytics; link to user ID via secure join table.
- Respect do-not-track preference; disable tracking for under-16 without guardian consent.
