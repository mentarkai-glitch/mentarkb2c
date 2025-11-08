# Wireframe & Motion Storyboard Notes

## Mobile-First Layout Grid
- Base grid: 8 px spacing, 16 px outer padding, 12-column fluid layout on web, 4-column on mobile.
- Panels use glassmorphism cards (blur 18 px in design reference but implemented via translucent surfaces for accessibility).
- Gradient headers anchor each surface; card corners 18 px radius.

## Key Screens

### Onboarding Stack
- **Welcome**: full-screen gradient background, copy block + CTA button bar.
- **Goals**: swipeable chips with neon outline; progress indicator (dots + percentage).
- **Consent**: split card showing student summary vs guardian fields; sticky primary button.
- Motion: slide-left transitions between steps; 200 ms ease-in, 220 ms spring-out for buttons.

### Dashboard (Daily Assistant)
- Hero banner with streak puck (animated pulse on completion).
- Task capsules arranged in vertical stack; each expands in-sheet overlay.
- Quantum Boost timer chip pinned near top with countdown.
- Motion: hero fades in, capsules staggered 60 ms delay each, FAB pops with spring.

### ARK Management
- Toggle between grid and timeline views (tabs).
- ARK card includes progress bar, milestone summary, due date pill.
- Create ARK CTA as glowing pill button anchored bottom right.
- Motion: cards fade + rise (20 px) sequentially; progress updates animate width transitions.

### AI Mentor Chat
- Persona carousel horizontally scrollable with snap; selection highlights via neon glow.
- Chat area uses speech bubbles with subtle gradient; sentiment overlay border color shifts.
- Quick prompts row pinned above input; input bar with attach/mic/send icons.
- Motion: persona carousel enters from top with 80 ms stagger; message bubbles fade/scale.

### Community Preview
- Highlight cards with cover image, badge, and locked overlay.
- Leaderboard snapshot as compact table with top three slots.
- Motion: highlight cards flip on hover (web) revealing more info; on mobile, tap triggers modal.

## Interaction Patterns
- FAB radial menu (Create ARK, Log Emotion, Add Task) on long press.
- Holographic badges rotate slowly (CSS animation 6 s) when earned.
- Skeleton loaders for mentor chat and ARK list using gradient shimmer.

## Accessibility Considerations
- Provide reduced motion mode: fade transitions only, disable floating animations.
- Ensure focus outlines are high-contrast (cyan glow) and motion cues complemented with static indicators.
- Font size scaling up to 120% without breaking layout (line height 1.4 min).

## Deliverable Handoff
- Figma file to include components: Navigation shell, cards, buttons, input fields, modals, overlays.
- Motion spec documented per component with easing, duration, delay, and state changes for engineering reference.
