# Supabase Data Model Blueprint

## Schema Overview (public)
- profiles
  - id (uuid, pk, references auth.users)
  - ole (enum: student, guardian)
  - display_name, vatar_url
  - preferred_persona (enum)
  - 	imezone, locale
  - created_at, updated_at
- students
  - id (uuid, pk, references profiles)
  - grade_level, exam_focus, study_goals (jsonb)
  - guardian_required (boolean)
  - quantum_boost_expiry (timestamptz)
- guardians
  - id (uuid, pk, references profiles)
  - consent_verified_at
  - phone_number
- guardian_links
  - id (uuid, pk)
  - student_id (uuid, references students)
  - guardian_id (uuid, references guardians)
  - status (enum: pending, approved, revoked)
  - consent_data (jsonb: signature, ip, timestamp)
  - created_at, updated_at
- rks
  - id (uuid, pk)
  - owner_id (uuid, references students)
  - 	itle, summary
  - isibility (enum: private, invite_only, public_preview)
  - status (enum: draft, active, paused, completed)
  - 	heme (text)
  - published_at
- rk_milestones
  - id (uuid, pk)
  - rk_id (uuid)
  - order_index (int)
  - 	itle, description
  - duration_weeks (int)
  - effort_level (enum: easy, medium, intense)
  - checkpoint_questions (jsonb)
  - due_date
- 	asks
  - id (uuid, pk)
  - rk_id (uuid, nullable)
  - student_id (uuid)
  - 	itle, description
  - category (enum: study, focus, wellness, custom)
  - status (enum: queued, in_progress, done, skipped)
  - scheduled_for (date)
  - completed_at
  - source (enum: assistant, mentor_suggestion, manual)
- mentor_sessions
  - id (uuid, pk)
  - student_id (uuid)
  - persona (text)
  - prompt (text)
  - esponse (text)
  - sentiment_score (numeric)
  - latency_ms (int)
  - created_at
- emotion_logs
  - id (uuid, pk)
  - student_id
  - mood (enum: energized, calm, focused, stressed, tired, unsure)
  - 
otes
  - created_at
  - nonymized_at
- eferrals
  - id (uuid, pk)
  - eferrer_id (uuid)
  - invite_code (text unique)
  - status (enum: open, redeemed, rewarded)
  - eward_triggered_at
- eferral_events
  - id (uuid, pk)
  - eferral_id
  - event_type (enum: invite_sent, onboarding_complete, reward_granted)
  - metadata (jsonb)
  - created_at
- 
otifications
  - id (uuid, pk)
  - ecipient_id
  - channel (enum: email, push, in_app)
  - category (enum: onboarding, mentor_nudge, referral, streak)
  - payload (jsonb)
  - sent_at
  - status (enum: pending, sent, failed)
- eature_flags
  - key (text pk)
  - description
  - is_enabled
  - udience (jsonb)

## Row Level Security Principles
- Enable RLS on all tables.
- profiles: users can select on their own row; admin service role for management.
- students, rks, 	asks, mentor_sessions, emotion_logs: owner-only access; guardians granted read when link approved.
- guardian_links: student can insert pending invite; guardian can update status after verifying token.
- eferrals: referrer read/write, recipients read after acceptance.

## Retention & Automation
- Schedule function nonymize_old_emotions to set nonymized_at at 30 days and wipe PII.
- Scheduled delete for chat esponse older than 12 months if marked for deletion.
- Use database triggers to update updated_at fields and maintain order_index increments.

## Extensions & Supporting Tables
- Enable pgcrypto for UUID generation, http for webhook retries, pg_net optional.
- Logging schema for audit events (consent, deletion requests) stored in compliance.audit_events.
