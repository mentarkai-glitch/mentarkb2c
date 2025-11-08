# AI Orchestration Blueprint

## Model Strategy
- Primary: RunPod-hosted LLM (GPT-4 class) using /api/runpod/infer proxy.
- Secondary: OpenAI + Claude fallback via internal orchestrator; circuit breaker ensures degraded but functional replies.
- Persona system prompt (Quantum Guide v1.0) stored in config package with versioning; include tone, actionable guidance, compliance reminders.

## Request Flow
1. Client sends message -> /api/mentor/chat route (Next.js) validates auth.
2. Server composes context packet (recent messages, ARK summary, emotion trend, streak status).
3. Orchestrator attempts RunPod inference; attaches latency timer.
4. If 429/5xx or latency > 2 s, queue request to fallback provider.
5. Responses normalized (structured JSON with eply, ctions, sentiment, aqSuggestions).
6. Persist session + metrics to mentor_sessions table.
7. Emit PostHog event mentor_response with latency and provider metadata.

## Sentiment & Context
- Lightweight sentiment classifier (OpenAI text classification) on reply for overlay.
- Optionally use Hume API for emotion detection when consented.
- Maintain per-user context cache (Redis/Supabase) storing last 10 message pairs.

## Safety & Moderation
- Pre-check user messages via OpenAI moderation endpoint; block disallowed content, route to crisis resources when needed.
- Mask personal identifiers before sending to models (guardian names, emails) using regex rules.
- Log interventions for compliance review.

## Rate Limiting & Quotas
- Students: 20 mentor messages/day in freemium, unlimited in premium; enforce via Supabase function.
- Queue mechanism prevents >3 concurrent requests per user.
- Observability: SLO target 99% of requests < 2.5 s; alert when rolling average > 2.2 s.

## Edge/Cache Considerations
- Use Vercel Edge Middleware to attach ARK summary quickly for mentor context.
- Cache standard FAQ responses for 15 minutes; deliver instantly when detected via embeddings similarity.
- On-device cache (AsyncStorage) keeps last mentor advice for offline recall; flagged as read-only.

## Telemetry
- Sentry instrumentation around orchestrator pipeline with span for provider attempts.
- PostHog events: mentor_request, mentor_response, mentor_fallback_triggered.
- CloudWatch/RunPod metrics dashboards for GPU utilization and errors.
