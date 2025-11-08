# Phase 1 - Discovery & Alignment

## MVP Scope Confirmation
- **Personas**: High-school student, college aspirant, working learner, optional parent or guardian.
- **Day-1 Journeys**
  - Frictionless onboarding with guardian consent track and wallet stub.
  - AI Mentor (Quantum Guide) single-lane chat with sentiment overlay and FAQ fallbacks.
  - ARK creation from starter templates with publish/save and share preview.
  - Daily Assistant task capsules with streak tracker and roadmapped features marked "Coming soon".
  - Community Preview read-only feed highlighting challenges and leaderboards (comments gated).
- **Deferred (Communicated as Upcoming)**: Advanced ARK collaboration, mentor customization lab, full marketplace, automation scripts, collaborative study rooms.
- **Release Cadence**: MVP public beta within 12 weeks; fortnightly iterative drops post-launch for premium tiers and community upgrades.

## Success Metrics & KPIs
- **Acquisition**: 70% onboarding completion rate; referral activation for 40% of new users.
- **Engagement**: Weekly Active Users / Monthly Active Users >= 55%; average mentor session response latency < 2.5 seconds.
- **Retention**: Day-7 streak retention >= 35%; ARK publish rate >= 30% for new users within first week.
- **Conversion**: Free to Quantum Boost trial uptake >= 50%; post-trial paid conversion goal 12%.
- **Satisfaction**: Emotion check-in improvement trendline +10% within first 30 days.

## Compliance & Legal Guardrails
- **Geographies**: Launch US and India; maintain GDPR-ready data capture for EU waitlist.
- **Age Gating**: Default 13+; under 16 triggers guardian consent flow capturing digital signature and audit log (retained 7 years).
- **Data Retention**
  - Emotion logs anonymized at 30 days; aggregated analytics retained 12 months.
  - Chat history deletable on demand; purge executed within 24 hours via Supabase function.
  - Referral attribution tokens stored for 180 days to resolve rewards.
- **Accessibility Targets**: WCAG 2.1 AA, keyboard-first navigation, high-contrast palette overrides, motion-reduction preferences honored.

## Brand Kit Decisions
- **Palette**: Deep slate base (#05070F), glassmorphism surfaces (rgba(15, 20, 40, 0.6)), neon gradients: cyan to violet (#27F0FF to #9C4BFF) and magenta to electric blue (#FF2D9C to #3A8BFF).
- **Typography**: Headline - Space Grotesk (weight 500-700); Subhead - Space Grotesk 400; Body - Inter 400/500; Button - Inter 600.
- **Iconography**: Duotone rounded SVG set; animated micro-interactions on CTAs (scale 1.05 spring-out 200 ms).
- **Motion Tokens**: Fast ease-in (cubic-bezier(0.3, 0, 0.8, 1)) for entrance; spring-out (damping 18, stiffness 220) for exit; sequential cascades limited to three elements for readability.
- **Logo Direction**: Preserve ARK glyph; explore slimmer "Mentark" wordmark in Space Grotesk with 2 px neon outline for digital surfaces; prepare monochrome variant for print.

## UX Research Inputs
- Map persona journey pain points (lack of structure, motivation dips, college discovery overload).
- Accessibility audit checklist referencing current B2B issues (contrast, overload) to prevent regressions.
- Competitive benchmarks: Notion Student Planner, Duolingo Max, Coursera Coach, Levity Study Apps.
- Qualitative insights: Students prefer actionable micro goals, assurance on data privacy, playful tone without infantilizing.

## Next Steps
1. Share document with design, product, and legal stakeholders for sign-off.
2. Kick off wireframing workshop (Phase 2) with approved brand tokens.
3. Prepare user interview script updates for beta cohort screening.
