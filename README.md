# InteractUp redesign v2

A React single-page site for InteractUp, presenting a campus community focused on communication skills, peer learning, entrepreneurship, and events. The project is a front-end showcase/prototype: the program pages describe intended services, while the application choices and several footer destinations are still placeholders.

## Quick start

Requirements: Node.js and npm. Dependencies are declared in `package.json` and locked in `package-lock.json`.

```sh
npm install
npm run dev
```

Vite prints the local development URL (normally `http://localhost:5173`). Useful project commands:

| Command | Purpose | Current status |
| --- | --- | --- |
| `npm run dev` | Start Vite development server | Configured |
| `npm run build` | TypeScript build check followed by Vite production build | Configured; its TypeScript and Vite stages passed when checked independently (Vite output went to `/tmp`); see [quality audit](docs/quality-and-issues.md) |
| `npm run preview` | Serve the built bundle locally | Configured |
| `npm run lint` | Run ESLint | Currently fails: ESLint 9 flat config is missing |
| `npm test` | Test suite | Not configured |

## Routes

| Path | Page |
| --- | --- |
| `/` | Landing page: hero, impact, five program stories, and final call to action |
| `/speak-booth` | 30-second impromptu speaking practice concept |
| `/streak-arena` | Daily practice, streaks, badges, and leaderboard concept |
| `/grow-garden` | Peer learning circles and progress concept |
| `/launch-pad` | Eight-week idea-to-MVP cohort concept |
| `/community-center` | Events, masterclasses, and community concept |
| `/application` | Program/application choice cards; currently placeholder destinations |

All routes share the site header, footer, scroll-progress context, and custom scrollbar. Program detail routes are lazy-loaded; the landing page is loaded eagerly. See [architecture and feature guide](docs/architecture-and-features.md) for the source map and page details.

## Project map

- `index.html` — HTML shell, metadata, Google Fonts, and React mount point.
- `src/main.tsx` — React entry point, router, and global stylesheet imports.
- `src/app/root.tsx` — Shared layout and route registration.
- `src/app/routes/` — Landing, program, and application pages.
- `src/components/campus/` — Landing-page sections.
- `src/components/effects/` — Canvas/SVG rings and animated staircase effects.
- `src/components/layout/` — Header, footer, and custom scrollbar.
- `src/components/ui/` — Scroll progress and reduced-motion utilities.
- `src/data/` — Static story, speaker, peer, event, streak, and course content.
- `src/hooks/` — Intersection, motion, scroll-lock, and scroll-progress hooks.
- `src/styles/` — Global styles, editorial layout, effects, and design tokens.
- `tests/` — Empty test-category directories at the time of the audit.
- `test-kinetic.cjs` — Manual Playwright-based visual/smoke inspection script (not wired to an npm script; expects a local server on port 5173 and writes `kinetic-test.png`).
- `docs/` — Project guide and verified quality/issue audit.

## Technology

React 19 and TypeScript, bundled by Vite 6. React Router handles client-side routes; Tailwind CSS 4 is integrated through the Vite plugin, alongside the project's custom CSS. Framer Motion is declared for animation, and Zustand is declared for state management. The reviewed pages are primarily static content and visual effects; no server/API integration was found in the inspected app routes.

## Documentation and known limitations

- [Architecture and feature guide](docs/architecture-and-features.md)
- [Quality and issues audit](docs/quality-and-issues.md)

The current audit records a successful TypeScript check and production build, the lint configuration failure, unfinished `#` navigation, a missing favicon file, a missing not-found route, and two self-referential glow token declarations. It does not change application behavior; findings and verification scope are documented separately.
