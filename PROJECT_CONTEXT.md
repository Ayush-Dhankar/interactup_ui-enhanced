# PROJECT_CONTEXT.md — InteractUp UI/UX Redesign

> **Read this file before making changes.** This project is a **strict UI/UX redesign of the existing InteractUp website (`https://interactup.in/`)**, NOT a new platform. Preserve every existing menu, page, route, feature, API, user flow, database interaction, and business logic. Do not remove, replace, or invent functionality.

## 1. Approved Design Direction & Scope
- **Approved Visual Prototype:** `awwwards_hero_lab.html` (approved by user on 2026-12-22).
- **Default Theme:** **Light Mode default** (`#EBF0F9` soft pearl-blue canvas, `#DCE5F5` secondary band, `#FFFFFF` layered glass surfaces, `#080E21` ink, `#3F4E6C` muted, Electric Blue `#1D4ED8`, Cyan `#0891B2`, Violet `#6D28D9`) with a seamless **Dark Mode** alternative (`#050814` deep midnight navy, `#090E22` secondary band, `#0E1629` dark glass, `#F4F7FF` ink, `#98A7C4` muted, Electric Sky `#60A5FA`, Cyan `#22D3EE`, Violet `#A78BFA`), persisted in `localStorage` (`interactup-theme`).
- **Navigation Shell:** Slim 64px frosted glass top bar (`Sidebar.jsx`) with hamburger drawer trigger, `InteractUp.` wordmark, Light/Dark toggle (`#btn-theme-toggle`), and `Team Login` (`#btn-team-login-trigger`). **Sidebar collapsed/hidden by default on all viewports** — slides out with all **11 verified InteractUp menu items**, theme control, and Team Login.
- **Backend & Auth Mode:** Original backend code, API schemas, and Firebase credentials have **not** been provided. Phase 1 uses **clearly labeled mock data** (`client/src/data/mockPublicData.js`) behind a **replaceable adapter** (`client/src/services/interactupAdapter.js`, `connected: false`).
- **Current Gate:** **Phase 3 (Waves 3A, 3B, 3C — all 9 inner pages + upgraded Impact Modal) is COMPLETE on branch `phase-2` (not committed/pushed) — ready for local review.**

## 2. Reference Sites
- **Functional Reference:** `https://interactup.in/` (public HTML, `/booth`, `/immersion.html`, `index.css`, `app.js` audited directly).
- **Motion Reference:** `https://hitada-jewels.vercel.app/` (used strictly for motion depth/scroll storytelling quality; zero gold, serif, or jewellery aesthetics reused).

## 3. Completed Features (Phase 1 — Approved Hero Lab Implementation)
- [x] **Design Tokens & Surfaces** (`tokens.css`, `base.css`, `useTheme.js`, `index.html`): `Bricolage Grotesque` (display) + `Plus Jakarta Sans` (body) + `JetBrains Mono` (labels), frosted glass panels, soft multi-layered shadows, `.gradient-word`, perspective `.horizon-grid`, outlined `.watermark`, `.eq-bar`, `.marquee-track`.
- [x] **Real-Time WebGL Silk Caustic Atmosphere** (`HeroAtmosphere.jsx`): custom GLSL fBM fluid light field reacting smoothly to cursor movement and morphing (`u_dark`) seamlessly between Light & Dark modes, DPR capped at `1.5`, offscreen/hidden-tab pause, static CSS aurora fallback on WebGL failure / reduced motion.
- [x] **Upgraded 3D Fresnel Community Globe** (`HeroGlobe.jsx`, lazy-loaded R3F):
  - Custom GLSL Fresnel sapphire/cyan/violet glass sphere + additive atmospheric back-face halo (zero flat grey!).
  - Dense procedural continent dot-matrix (no external textures!).
  - **4 real-time undulating 3D speech-wave ribbons** rippling around the equator and expanding smoothly on scroll.
  - 9 glowing intercontinental Bezier arcs with white-cored luminous pulse beads connecting Delhi, Mumbai/Bengaluru, Dubai, London, Singapore, Tokyo, New York, and Sydney.
  - 8 interactive hub pins with hover tooltip pill and click navigation.
  - Damped pointer parallax + GSAP ScrollTrigger camera expansion + DPR cap `[1, 1.75]` + offscreen/tab-hidden pause + WebGL error/context-loss fallback.
- [x] **Lightweight Mobile / Reduced-Motion Fallback** (`HeroGlobeFallback.jsx`): luminous layered SVG Fresnel dome + wave ribbons + animated arcs + glowing pins — **0 bytes of Three.js downloaded on mobile (<1024px)**.
- [x] **Spatial Hero Composition** (`Hero.jsx`): cursor spotlight, giant outlined `CONNECT` scroll-parallax watermark, pulsing live badge, **`"Speak loud. Start before you feel ready."`**, 2 clear CTAs (`Find Your Circle`, `Try 30s Speaker Booth`), 3-stat strip, **3 magnetic 3D-tilting frosted-glass floating cards** (`Speak Booth` live equalizer, `Global Network · Delhi ↔ London ↔ NY`, `Live Projects · 6 tracks`), and bottom kinetic marquee ticker.
- [x] **Orvelle-Inspired Motion & Transition Polish Pass** (`base.css`, `Reveal.jsx`, `HeroGlobe.jsx`, `HeroGlobeFallback.jsx`, `Hero.jsx`, `HomeLounge.jsx`, `Sidebar.jsx`):
  - Unified signature exponential ease `cubic-bezier(0.16, 1, 0.3, 1)` across cards, buttons, drawer, sheen, and reveals.
  - Expanding `hotspot-ping` ripples on all 8 global hub pins, counter-orbiting `OrbitDust` rings, and **hover arc spotlighting** (brightens active city paths while dimming unrelated arcs to `0.16`).
  - Matching `hotspot-ping` + counter-rotating dotted orbit rings on the lightweight mobile SVG fallback (`0 bytes` of Three.js).
  - Dual-direction kinetic marquee (`marquee-left` initiatives + `marquee-right` global hubs, pausing on hover), feathered vertical transition bridges, SVG `pathLength` arc draw-in above the Manifesto band, staggered `<Reveal>` entrances, and pointer-tracked `.spotlight-card` hover sheen on Work Promise, Live Projects, and Initiative cards.
  - Staggered entrance animation on the 11 verified slide-out drawer items.
  - Refined `.headline-light-layer` with `mix-blend-mode: screen` in dark mode (disabled on touch and reduced motion).
- [x] **Navigation Parity Audit & Fixes vs. `https://interactup.in/`** (`Sidebar.jsx`, `ImpactModal.jsx`, `Home.jsx`):
  - Fixed `#impact` / `#sidebar-nav-impact` to open **`#impact-showcase-modal`** dialog (`ImpactModal.jsx`) instead of routing to a non-existent `#view-impact` page.
  - Restored missing mobile header **WhatsApp Community** icon link (`https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0`) alongside menu toggle and theme toggle.
  - Added `data-view={item.id}` on all 11 drawer links and `aria-pressed={isDark}` on `#btn-theme-toggle`.
  - Added `/booth` and `/immersion.html` initial pathname resolution alongside hash routing in `Home.jsx`.
- [x] **Slim Top Bar + Frosted 11-Item Slide-Out Drawer** (`Sidebar.jsx`) + **`TeamLoginModal.jsx`** (`UI Review Preview — Auth Not Connected`).
- [x] **Phase 3 Inner Page Development (Waves 3A → 3B → 3C, all lazy-loaded, zero new deps):**
  - `data/innerPagesData.js`: verified copy extracted from `interactup.in` HTML, `/immersion.html`, and `app.js` (`BOOTH_TOPICS`, `FILLER_WORDS`, `MATCHMAKER_STEPS`, `STREAK_ACCOMPLISHMENTS`, `ANNOUNCEMENTS_VERIFIED`, `COMMITTEE_BENEFITS`, `IMMERSION_PILLARS`, `IMMERSION_STAGES`, `STARTUP_GUIDELINES`, `NUTRIENTS_STEPS`, `GALLERY_FILTERS`).
  - **Wave 3A:** `SpeakBoothPage.jsx` (`#booth` / `/booth`), `MatchmakerPage.jsx` (`#matchmaker`), `StreakArenaPage.jsx` (`#streak`).
  - **Wave 3B:** `ImmersionPage.jsx` (`#immersion` / `/immersion.html`), `AnnouncementsPage.jsx` (`#announcements`), `CommitteePage.jsx` (`#committee`).
  - **Wave 3C:** `StartupLaunchPage.jsx` (`#startup`), `MindNutrientsPage.jsx` (`#nutrients`), `GalleryPage.jsx` (`#gallery`), `ImpactModal.jsx` (`#impact-showcase-modal`).
- [x] **Phase 2 Approved Globe & Motion Polish (`phase-2` branch):**
  - `HeroGlobe.jsx`: subtle 72-tick `CoordinateRing`, smooth longitude/latitude hover rotation bias via `driftRef`, boosted Light Mode halo opacity (`0.48 → 0.62`).
  - `HeroGlobeFallback.jsx`: matching subtle segmented SVG coordinate tick ring (`0 bytes` of Three.js on mobile).
  - `Sidebar.jsx`: top-bar `useScroll` + `useSpring` 2px gradient **scroll-progress hairline** (hidden under reduced motion) + shared `layoutId` active link pill (`drawer-active-bg`) & rail (`drawer-active-rail`) + subtle link hover nudge.
  - `Hero.jsx`: gentle ScrollTrigger globe-stage elevation/fade departure into the Manifesto band.
  - `HomeLounge.jsx`: `<Reveal>` + feathered transition bridges on Campus Partnerships, FAQ, and Portal bands; `layoutId="live-project-active-rail"` on Live Projects track selector; `layoutId="initiative-filter-pill"` + `AnimatePresence` / `layout` on the 13 Initiatives grid; `.spotlight-card` sheen extended to Campus Benefits, FAQ, and Portal; FAQ accordion ease updated to `[0.16, 1, 0.3, 1]`.
  - `Home.jsx`: `AnimatePresence mode="wait"` smooth transitions between `Home Lounge` and all 10 preserved sidebar views.
- [x] **Preserved Home Lounge** (`HomeLounge.jsx`): Manifesto band directly below hero with full quote (*"You don't have to be great to start, but you have to start to be great."*), WhatsApp/LinkedIn/Impact links, 3 quick-entry chips, Work Promise (3 pathways), Live Projects (6 tracks), Initiatives (13 items + filter), Campus Partnerships (6 verified/annotated + 7th flagged unverified), FAQ (4 Q&As), Centralized Application Portal (`#portal`), Footer (`LinkedIn`, `Instagram`), and `PhasePreview.jsx` stubs for the other 10 sidebar items.

## 4. Verified WCAG Contrast (Programmatically Checked)
- **Light Mode:** `ink/bg` **16.77:1** AAA · `muted/bg` **7.29:1** AAA · `white/blue (#1D4ED8)` **6.70:1** AA+ · `cyan-text/bg (#0E7490)` **4.69:1** AA · `white/violet (#6D28D9)` **7.10:1** AAA.
- **Dark Mode:** `ink/bg` **18.64:1** AAA · `muted/bg` **8.24:1** AAA · `bg/electric-sky (#60A5FA)` **7.86:1** AAA · `bg/cyan (#22D3EE)` **11.05:1** AAA · `bg/violet (#A78BFA)` **7.34:1** AAA.

## 5. Build & Chunk Snapshot
- `vite build`: **1.70s, zero warnings**.
- Initial preloaded JS (**179.06 kB gz** — within ≤180 kB budget, 0 bytes of `three-vendor` or inner pages on initial load):
  - `index`: **33.01 kB gz** (`118.41 kB` raw)
  - `motion-vendor`: **45.80 kB gz** (`138.39 kB` raw)
  - `gsap-vendor`: **52.74 kB gz**
  - `react-vendor`: **47.51 kB gz**
  - CSS: **10.90 kB gz** (`57.78 kB` raw)
- Lazy-loaded chunks:
  - `StartupLaunchPage`: **1.41 kB gz** · `MindNutrientsPage`: **1.41 kB gz** · `GalleryPage`: **1.63 kB gz**
  - `AnnouncementsPage`: **1.64 kB gz** · `CommitteePage`: **1.92 kB gz** · `ImmersionPage`: **2.21 kB gz**
  - `MatchmakerPage`: **2.74 kB gz** · `StreakArenaPage`: **3.47 kB gz** · `SpeakBoothPage`: **6.42 kB gz**
  - `innerPagesData`: **3.53 kB gz** · `FluidOrb`: **2.18 kB gz** · `HeroGlobe`: **3.92 kB gz**
  - `three-vendor`: **223.97 kB gz** (desktop WebGL only — excluded from `<link rel="modulepreload">`)

## 6. Page-by-Page Redesign Checklist
| Item | Route / ID | Status |
|---|---|---|
| Slim Top Bar + Frosted Drawer (14 controls) | `#main-sidebar` | **Done (Phase 1)** |
| Home Lounge + WebGL Atmosphere + Fresnel Globe | `/` (`#view-home`) | **Done (Phase 1)** |
| Team Login Modal | `#team-login-modal` | **UI Preview (Phase 1)** |
| Immersion | `#immersion`, `/immersion.html` | **Done (Wave 3B)** |
| Speak Booth | `#booth`, `/booth` | **Done (Wave 3A)** |
| Event Gallery + Lightbox | `#gallery` | **Done (15 local PNGs + 4 remote MP4 reels + lightbox)** |
| Streak Arena + Formatter | `#streak` | **Done (Wave 3A)** |
| Circle Matches (3-step Quiz) | `#matchmaker` | **Done (Wave 3A)** |
| Announcements & Newsletters | `#announcements` | **Done (Wave 3B — 3 verified entries)** |
| National Core Committee | `#committee` | **Done (Wave 3B — roster pending)** |
| Startup Launch | `#startup` | **Done (Wave 3C)** |
| Mind Nutrients | `#nutrients` | **Done (Wave 3C)** |
| Impact & Brand Modal | `#impact` | **Done (Wave 3C)** |
| Member Portal (7 tabs) / Admin Master (8 forms) | modals | Not Started / **API Unverified** |

## 7. Key Files
- `client/src/components/hero/{Hero.jsx,HeroAtmosphere.jsx,HeroGlobe.jsx,HeroGlobeFallback.jsx,WebGLBoundary.jsx}`
- `client/src/components/layout/{Sidebar.jsx,TeamLoginModal.jsx,ImpactModal.jsx}`
- `client/src/components/home/{HomeLounge.jsx,PhasePreview.jsx,BoothOrb.jsx,DistrictRail.jsx}`
- `client/src/components/viora/{FluidOrb.jsx,BounceSidebar.jsx,ScrollProgress.jsx,MinimalCarousel.jsx,RunActionButton.jsx}`
- `client/src/pages/inner/{SpeakBoothPage,MatchmakerPage,StreakArenaPage,ImmersionPage,AnnouncementsPage,CommitteePage,StartupLaunchPage,MindNutrientsPage,GalleryPage}.jsx`
- `client/src/data/{campusHubs.js,districts.js,mockPublicData.js,innerPagesData.js}`
- `client/src/services/interactupAdapter.js`
- `client/src/hooks/{useTheme.js,useMediaQuery.js,useScrollTo.js}`
- `client/src/styles/{tokens.css,base.css}`

## 8. Unverified Items & Notes
- JSON schemas for `/api/public-data`, `/api/portal-data`, `/api/member-action`, `/api/admin-save`, `/api/admin-set-member-password`, and Firebase config/rules (`interactup_config`).
- Campus Benefits card 7/7 copy, full body of card 6/7 (`Campus Immersion Programs`), runtime Active Competitions feed, `#forms-portal-container` dynamic list, and authenticated portal/admin internals.
- Host Chrome remote debugging is unavailable (`DevToolsActivePort` ENOENT), so automated browser screenshots could not run; preview manually at `http://localhost:5173/`.
- `server/` remains an earlier decoupled placeholder scaffold with 2 transitive npm audit notices.

## 9. Next Steps (Phase 3 Complete — Ready for Review)
- **Git Status:** All Phase 2 & Phase 3 changes live uncommitted on branch **`phase-2`** (`master` and `phase-2-clean` untouched; nothing committed or pushed).
- **Backend / Runtime Dependencies Remaining:**
  - `/api/public-data`, `/api/portal-data`, `/api/member-action`, `/api/admin-save`, `/api/admin-set-member-password` schemas & server logic.
  - Firebase project config / Auth / Firestore (`interactup_config`) for Team Login, Member Portal (7 tabs), Admin Master (8 forms), live Announcements feed, Committee roster/portraits, Event Gallery media URLs, and dynamic `#impact-showcase-modal` events.
  - Cohort Budget Estimator exact formula (linked to live `https://interactup.in/immersion.html`).
  - Live peer online counter inside Circle Matches & verified certificate rank thresholds inside Streak Arena.
