# Architecture and feature guide

This guide describes the repository as inspected on 2026-12-02. It is a source-level map, not a promise that every advertised program feature is backed by a live service.

## What the site is

InteractUp is presented as a student community and program hub for communication skills, peer learning, entrepreneurship, and events. The code currently implements a React front end with marketing-style landing and program pages, static content data, and animated visualizations. The reviewed routes do not submit applications to a backend, authenticate users, or fetch program state from an API. The “Application Portal” cards are visual choices whose destinations are still `#` placeholders.

## Runtime and application structure

1. [`index.html`](../index.html) defines the document metadata, title, viewport, Google Fonts preconnect/import, missing `/favicon.svg` reference, React mount element, and Vite entry module.
2. [`src/main.tsx`](../src/main.tsx) creates the React root, enables `React.StrictMode`, wraps the app in `BrowserRouter`, and imports the global, editorial, and effects stylesheets.
3. [`src/app/root.tsx`](../src/app/root.tsx) composes `ScrollProgressProvider`, `Header`, the route outlet area, `CustomScrollbar`, and `Footer`. The landing route is eager; the five program pages and application page are loaded with `React.lazy` inside `Suspense`.
4. `src/app/routes/` contains one page component per route. Route definitions currently have no wildcard/not-found page.
5. Shared page sections, effects, data, hooks, and tokens are organized under `src/components/`, `src/data/`, `src/hooks/`, and `src/styles/`.

Vite's `@` alias points to `src/` (see [`vite.config.ts`](../vite.config.ts) and [`tsconfig.json`](../tsconfig.json)). TypeScript is configured in strict mode with `noEmit` for its normal project check.

## Route and page guide

| Route | Page source | Content and visible behavior |
| --- | --- | --- |
| `/` | [`src/app/routes/index.tsx`](../src/app/routes/index.tsx) | Composes Hero, Impact, Speak Booth, Streak Arena, Grow Garden, Launch Pad, Community Center, and final CTA sections. An `IntersectionObserver` emits `sectionChange` events as sections become active for the custom scrollbar. |
| `/speak-booth` | [`src/app/routes/speak-booth.tsx`](../src/app/routes/speak-booth.tsx) | Describes random prompts, a 30-second speaking challenge, AI/peer feedback, and growth tracking; uses `PhotoRing` with `speakerData`; CTA links to `/application`. |
| `/streak-arena` | [`src/app/routes/streak-arena.tsx`](../src/app/routes/streak-arena.tsx) | Describes daily challenges, a streak calendar, certificates/badges, and leaderboards; visualizes `streakData` with `DiagonalStaircase`; CTA links to `/application`. |
| `/grow-garden` | [`src/app/routes/grow-garden.tsx`](../src/app/routes/grow-garden.tsx) | Describes weekly peer circles, learning by teaching, smart matching, and visual progress; uses `PhotoRing` with `peerData`; CTA links to `/application`. |
| `/launch-pad` | [`src/app/routes/launch-pad.tsx`](../src/app/routes/launch-pad.tsx) | Describes an eight-week idea-to-MVP path: ideate (weeks 1–2), build (3–4), launch (5–6), scale (7–8); uses `ScrollDataRing` with `courseModules`; CTA links to `/application`. |
| `/community-center` | [`src/app/routes/community-center.tsx`](../src/app/routes/community-center.tsx) | Describes masterclasses, community events, alumni, and direct messages; uses `DiagonalStaircase` with `eventData`; CTA links to `/application`. |
| `/application` | [`src/app/routes/application.tsx`](../src/app/routes/application.tsx) | Lists nine program, ambassador, mentor, partner, and custom-request choices. Every card currently points to `#`; a separate WhatsApp community link is provided. |

The footer repeats links to the five program routes and `/application`, and includes a working WhatsApp invite. Other resource, company, and social destinations are placeholders; details are in the [quality audit](quality-and-issues.md).

## Component map

- `src/components/campus/` — Landing page sections: `HeroSection`, `ImpactSection`, `SpeakBoothSection`, `StreakArenaSection`, `GrowGardenSection`, `LaunchPadSection`, `CommunityCenterSection`, and `FooterCTASection`. `HeroCanvas` supplies the hero canvas effect.
- `src/components/effects/DiagonalStaircase/` — Staircase layout and individual tile rendering.
- `src/components/effects/PhotoRing/` — Photo ring component, canvas rendering, and `usePhotoRing` hook.
- `src/components/effects/ScrollDataRing/` — Data-driven SVG ring and its wrapper.
- `src/components/layout/` — Shared `Header`, `Footer`, and `CustomScrollbar`.
- `src/components/ui/` — `ScrollProgressProvider` and reduced-motion guard/utilities.
- `src/hooks/` — Intersection observer, reduced motion, scroll lock, and scroll progress hooks.
- `src/data/` — Typed static datasets: `impactStories`, `speakerData`, `peerData`, `streakData`, `eventData`, and `courseModules`, plus barrel exports.
- `src/types/` — Shared TypeScript types and exports.

## Styling and visual system

- `src/styles/globals.css` imports Tailwind and the design tokens and defines global/base styles.
- `src/styles/editorial.css` supplies the editorial grid, sections, buttons, cards, and general site layout.
- `src/styles/effects.css` styles the kinetic/canvas/ring/staircase effects and scrollbar.
- `src/styles/tokens.css` defines the Tailwind `@theme`: warm near-black and off-white surfaces, orange/coral/amber/gold and supporting accent colors, semantic glow values, typography scale, Space Grotesk display font, spacing/container/radius scales, and motion durations/easings.
- A `prefers-reduced-motion` media query sets the motion duration tokens to zero. Motion-aware hooks and a reduced-motion guard also exist in the source tree; individual animated effects should still be checked in a browser with the preference enabled.
- `index.html` loads Space Grotesk from Google Fonts. Impact story portraits use remote `picsum.photos` URLs in `src/data/impactStories.ts`, so those images require network access and are not local assets.

## Dependencies and build tooling

The package declares React 19, React DOM 19, React Router 7, Framer Motion 11, and Zustand 5. Development/build tooling includes Vite 6, TypeScript 5, Tailwind CSS 4 with `@tailwindcss/vite`, the React Vite plugin, ESLint 9, and the TypeScript ESLint packages. Exact resolved versions are recorded in `package-lock.json`; the dependency declarations use version ranges.

Available npm scripts are `dev`, `build` (`tsc -b && vite build`), `preview`, and `lint`. There is no `test` script. See the [quality audit](quality-and-issues.md) for executed checks and current failures.

## Manual visual check script

`test-kinetic.cjs` is a standalone Playwright script, not a test-runner suite. It expects a Vite server on `localhost:5173`, logs browser console and page errors, checks reduced-motion state and the presence/style of kinetic/effect/scrollbar elements, and writes a full-page `kinetic-test.png` in the current working directory. It was not run during this audit. Playwright is not declared in this package's `package.json`, so the script's dependency/setup should be verified before relying on it.
