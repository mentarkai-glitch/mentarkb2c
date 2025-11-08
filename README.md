# Mentark B2C (Monorepo)

## Structure

- apps/mobile — Expo React Native app
- apps/web — Next.js app (uses react-native-web)
- packages/ui — shared UI components
- packages/lib — shared API client & adapters
- packages/hooks — shared hooks
- packages/config — design tokens

## Quick dev

1. Copy .env.example -> .env.local and fill placeholders (DO NOT COMMIT)
2. Install: pnpm install
3. Run web: pnpm --filter web dev
4. Run mobile: pnpm --filter mobile start then open Expo devtools and scan QR with Expo Go

## Branching

- Default integration branch: develop-b2c
- Feature branches: b2c/feature/<name>

## RunPod usage

- Configure RUNPOD_URL in environment to point to your RunPod LLM endpoint.
- The web API /api/runpod/infer proxies requests to that endpoint to reduce external API calls & costs.
