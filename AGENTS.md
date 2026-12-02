<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# 🤖 Agent Context & Project Memory

This file serves as the permanent contextual memory for all AI agents working on this repository. Read this file before planning or modifying code.

---

## 📌 Project Overview & Identity
- **Repository**: `Portfolio`
- **Primary Package Manager**: `pnpm` (`packageManager: pnpm@9.15.4`, `pnpm-lock.yaml`)
- **Core Stack**: Next.js 16.2.6 (App Router with Turbopack), React 19.2.4, Tailwind CSS v4.

---

## 🗺️ System Architecture

### 1. Portfolio (`/`, `src/app/page.tsx`)
- Clean starter landing page layout.
- Global styling configured with Tailwind CSS v4 in `src/app/globals.css`.
- Root layout configured in `src/app/layout.tsx`.

---

## 📜 What Has Been Done So Far

| Milestone / Commit | Description |
|---|---|
| `4464a66` | Initialized Antigravity portfolio landing page. |
| `695d98d` | Completed Maimai DX Telemetry Portal integration. |
| `2a59c04` | Fixed Base UI `DialogTrigger` accessibility button semantics warning in `Projects.tsx`. |
| `21f4fc6` | Fixed Next.js dynamic `Date` locale hydration mismatch on Maimai dashboard. |
| `56dd5dd` | Integrated automated unit tests running before Next.js production builds (`tsx --test`). |
| **Clean Start** | Erased Maimai module, database, galaxy theme, and reset `src` to clean starter portfolio. Pre-change state backed up in `backup/2026-10-22_140800`. |
| **Autumn Crossroads** | Built interactive Autumn Crossroads & Wooden Signpost hero (`SignpostNav.tsx`), autumn parchment theme tokens, and grounded content sections (`#about`, `#blog`, `#projects`, `#contact`). Pre-change state backed up in `backup/2026-10-22_161600`. |
| **360° Signpost & React 19 Fix** | Resolved React 19 `<Html>` synchronous root unmount warning via microtask deferred unmount, enabled full 360° OrbitControls rotation with double-sided backface rendering, aligned directional board layout, and created dedicated starter routes (`/about`, `/blog`, `/projects`, `/contact`). |
| **Homepage Layout & Hover Physics Fix** | Erased bottom viewport padding on homepage (`h-screen overflow-hidden`), scaled signpost typography and 3D plank geometry, and enhanced `useFrame` pendulum sway and tactile lift on hover. |
| **Browser Back Navigation & Console Warnings Fix** | Added `data-scroll-behavior="smooth"` attribute to `<html>`, configured `PCFShadowMap`, added popstate scroll-to-top and remounting for browser back navigation, and purged backup folder from git index. |
| **S3 Banner Carousel & Home Layout Update** | Pushed `SignpostNav` below a new horizontal draggable `BannerCarousel` (`src/components/hero/BannerCarousel.tsx`) with Framer Motion drag/spring physics, tap bounce micro-interactions, decoupled S3 service/hook (`src/lib/s3-banners.ts`, `src/hooks/useBannerImages.ts`), and patched React 19 synchronous root unmount in `Signpost3D.tsx`. Pre-change states backed up in `backup/2026-11-02_162400` and `backup/2026-11-02_163400`. |
| **2D Spatial Presentation Canvas & Signpost Physics Upgrade** | Built continuous 2D spatial presentation canvas (`src/components/canvas/SpatialCanvas.tsx`) with reversible `popstate` history camera panning across `/`, `/about`, `/blog`, `/projects`, and `/contact`; fixed 3D plank hinge pivot to `x = 0` with underdamped spring physics, timber trim, brass bolts, stepped finial spire, and ground stones (`Signpost3D.tsx`, `signpost.css`); added mobile signpost-only responsive mode (`hidden md:block` on `BannerCarousel`) and velocity-projected card snapping. Pre-change state backed up in `backup/2026-11-12_164600`. |
| **3D Interactive Laptop Workstation & Manga Navigation** | Removed `SignpostNav`, `Signpost3D.tsx`, and `signpost.css`; added homepage outer margins and scaled down central 3D object; built Three.js `Laptop3D.tsx` & `LaptopHero.tsx` with closed-lid initial state, 360° orbit, spring-hinge open/close, customizable laptop brand/shell finishes, left glass-bubble power button, hardcoded wallpaper ready for S3 override, and right opaque Manga-style route dialog (`/about`, `/projects`, `/blog`, `/contact`) via `src/lib/routes.ts`. Pre-change state backed up in `backup/2026-11-16_144000`. |
| **Black Souls RPG Direction & Accessibility Overhaul** | Unified `/` and all four subpages under a non-pixel Black Souls dark-storybook RPG Maker design (`Obsidian Grimoire` dark default + `Etched Folio` light theme, `EB Garamond` serif, `.rpg-window` double-bordered frames); added persistent top-level `<Link>` navigation, `inert` off-screen isolation, keyboard `Commands` dialog with focus trap, `prefers-reduced-motion` support in Three.js, `CanvasErrorBoundary`, per-route metadata, honest placeholder states, and deleted unused banner/shadcn starter files. Pre-change state backed up in `backup/2026-12-02_162600`. |
| **3D Laptop Tactile Motion, ThinkPad Trackpad & On-Deck Power Switch** | Fixed ThinkPad trackpad/buttons elevation (`deckTopY = baseThickness / 2`) with authentic 3-button TrackPoint bar flush above matte-glass touchpad; softened laptop levitation and slow floating lid hinge physics; added `"Center & drag lid"` camera-lock mode supporting cursor up/down lid opening/closing (plus `ArrowUp`/`ArrowDown` & button fallback); replaced bottom-bar Power button with a clickable lightly-red physical power switch on every laptop deck (plus `P`/sr-only keyboard mirror); added choreographed spring unfurl and staggered chapter animation to `Commands` dialog. Pre-change state backed up in `backup/2026-12-02_165600`. |

---

## 📝 Big Change Protocol for Future Agents
- **Minor changes**: Refactoring a single line, fixing a typo, updating styles, or formatting do **NOT** need to be written here.
- **Major changes**: Architectural updates, new route additions, schema migrations, new API endpoints, or package manager adjustments **MUST** be recorded under the table in **What Has Been Done So Far** with a brief summary.
