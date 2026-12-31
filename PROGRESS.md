# Progress

## Phase 1: setup and design system

Done: tooling, design tokens, shared components, pages, bottom bar, PWA, CI.

Decisions: screens live in src/pages; hosted on Vercel; TypeScript 6.0;
added @fontsource/instrument-sans for offline fonts.

To verify: npm run check, CI, Android install, offline opening.

Not yet: .env.example (no settings needed until Phase 2).

Test by hand: npm run dev, then open each tab.

Added: light, dark and system theme (button on Home, saved on device).
Test by hand: tap the theme button, reload, and check the choice stays.
Added: hide balance (eye button on Home, saved on device).
Added: NGN/USD view with a sample rate; real rate setting is Phase 2.
Added: profile side menu with placeholders (Phase 5b makes it work).
Phase 2: sign up, login and logout added.
Phase 2: password reset added.
