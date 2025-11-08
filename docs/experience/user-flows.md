# Core User Flows

## 1. Student Onboarding (Web & Mobile)
1. Landing CTA -> start onboarding (log in with Google/Apple).
2. Capture goals/interests (multi-select, free response).
3. Survey study habits, preferred mentor tone.
4. Optional invite guardian (email) -> triggers consent flow.
5. Guardian consent (if required) -> signature capture -> confirmation receipt.
6. Show Quantum Boost perks summary -> wallet stub with upgrade CTA.
7. Drop into Daily Assistant dashboard with starter ARK recommendations.

## 2. Guardian Consent Flow
1. Student enters guardian email/phone.
2. Guardian receives secure link -> verifies identity.
3. Reviews student profile summary, confirms consent checkboxes (data use, purchases).
4. Signs digitally (typed signature + timestamp).
5. Confirmation stored; student unlocked to continue.

## 3. AI Mentor Session
1. Student taps "Ask Mentor".
2. Persona carousel displayed (default Quantum Guide highlighted).
3. Student sends message -> orchestrator routes to RunPod (primary) -> response streamed.
4. Sentiment overlay updates; fallback FAQ cards appear if latency > threshold.
5. Student can pin actionable next step to Daily Assistant tasks.

## 4. ARK Creation & Publish
1. From dashboard or FAB -> "Create ARK".
2. Template gallery (exam prep, wellness, projects) -> preview -> select.
3. Customize milestones (drag reorder), add start/due dates.
4. Assign effort levels, add resources (links, uploads planned later).
5. Review summary -> toggle visibility (private by default) -> publish.
6. ARK appears in dashboard with progress 0%; timeline tasks generated.

## 5. Daily Assistant Task Completion
1. Student opens Daily Assistant -> sees task capsules (focus, study, wellness).
2. Tap task -> detail sheet (steps, playlist suggestion).
3. Start focus timer (Pomodoro stub) -> mark complete -> streak increments.
4. Emotion check-in prompt surfaces -> user logs feeling -> sentiment stored.
5. Dashboard updates streak puck, mentor receives context for next session.

## 6. Community Preview Engagement
1. Student enters Community tab.
2. Sees curated highlights (challenge of the day, leaderboard snapshot).
3. Locked interaction cards show "Coming Soon" messaging.
4. CTA to join waitlist for full community features -> collects interest tags.

## 7. Referral Activation
1. Onboarding completion triggers referral badge.
2. User visits profile -> copies unique invite link with referral token.
3. Friend completes onboarding -> referral success event recorded -> unlock holographic badge + extra mentor session.

## 8. Notification Preference Management
1. Student visits profile -> notification center.
2. Adjust toggles for email/push categories (welcome drip, mentor nudges, referral reminders).
3. Preferences synced to Supabase and marketing automation tool.
