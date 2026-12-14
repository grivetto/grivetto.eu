## [1.3.52] - 2026-12-14
### Changed
- Reorganized the **Ristoranti** showcase into two clean subgroups: **Siti Ristoranti & Concept Su Misura (10)** and **App Delivery — Concept "Pizza da Omar" (20)**.
- In the default **Ristoranti → Tutti** view, the 20 delivery apps built on the Pizza da Omar concept collapse to show only the flagship **Pizza da Omar** (`https://pizza-da-omar.grivetto.eu/`) with an inline expand toggle (+19 variants), and are also browsable directly via the dedicated sub-filter tab.

## [1.3.51] - 2026-12-13
### Changed
- Migrated all remaining static `*.run.app` and `*.netlify.app` projects onto `https://www.grivetto.eu/<slug>/` (`radice`, `teoriab`, `ristoai`, `ortiga`, `ducesari`, `ducesari-dark`, `namaste`, `drpaws`, `omni`) in `src/components/WebProjectsShowcase.jsx`, marking them with `badge: 'grivetto.eu'` and `migrated: true`.

## [1.3.50] - 2026-12-12
### Changed & Added
- Migrated all **53 `*.grivetto.eu` custom subdomains** (`31` Cloud Run apps, `21` static sites, and `1` Next.js app on `mc2`) across `src/components/WebProjectsShowcase.jsx` and `src/pages/Portfolio.jsx`, replacing legacy `*.run.app` and `grivetto.github.io/*` URLs.
- Added newly mapped `*.grivetto.eu` projects: **Gelateria d'Antan — 3 Stili** (`gelato.grivetto.eu`), **Gigi il Decoratore** (`gigi.grivetto.eu`), **Busico — Beauty & Spa** (`customer-busico.grivetto.eu`), **Serena Franceri — Acrobatics** (`serenissa99.grivetto.eu` / `serena.grivetto.eu` / `serenissa99-it.grivetto.eu`), **La Bottega del Sordo** (`labottegadelsordo.grivetto.eu`), and **Isabella — Private Concept** (`redlight.grivetto.eu`).
- Grouped multi-edition `.grivetto.eu` deployments into single cards with inline **Versioni** switcher pills: **Marco Immobiliare** (`+CR1/CR2`), **Dedonato Cicli Torino** (`Next.js mc2` + `Cloud Run`), **Farmacia Rinetti** (`Moderno` + `Demo`), **Ottica Ferrari** (`Restyling` + `Classic`), **L'Essenza Salon** (`Cloud Run` + `Static`), **Grivetto Digital & Editorial** (`Digital` + `CF Pages`), **Nena & Aerial Arts**, and **Namaste India**.

## [1.3.49] - 2026-12-12
### Added & Changed
- Added **Vetraio Arcangeli** (`https://vetraio-arcangeli-1001602950918.europe-west1.run.app/`) to the featured **Web Project Examples** (`business`) in `src/components/WebProjectsShowcase.jsx`.
- Consolidated multi-version restaurant projects (**Dù Cesari** `V1`/`V2`, **Namaste India** `V1`/`V2`/`V3`, and **Il Tuo Ristorante (Suite)** `V1`/`V2`) into single cards with inline **Versioni** switcher pills inside `🍽️ Ristoranti`.
- Completely overhauled `README.md` with system architecture diagram, live feature deep-dives, routes table, and CI/CD documentation.

## [1.3.48] - 2026-12-11
### Changed
- Consolidated the three Marco Immobiliare cards into a single unified **Marco Immobiliare** card (`https://marcoimmobiliare.it/`) with an inline **Versioni** switcher (`V1 · Realevate`, `V2 · Privy`, `V3 · 12-Cap.`) inside the card in `src/components/WebProjectsShowcase.jsx` and `src/components/WebProjectsShowcase.css`.

## [1.3.47] - 2026-12-11
### Added
- Added **Marco Immobiliare — V1 (Realevate)**, **V2 (Privy Collection)**, and **V3 (12-Chapter Edition)** (`https://marcoimmobiliare.it/v1/`, `/v2/`, `/v3/`) to the featured **Web Project Examples** (`business`) in `src/components/WebProjectsShowcase.jsx`.

## [1.3.46] - 2026-12-11
### Added
- Added **ATRIO — Immobiliare** (`https://atrio-1001602950918.europe-west1.run.app/`) to the featured **Web Project Examples** (`business`) in `src/components/WebProjectsShowcase.jsx`.

## [1.3.45] - 2026-12-11
### Added
- Added **RADICE — Fine Dining** (`https://radice-631255852704.europe-west8.run.app/`) to the **🍽️ Ristoranti** (`italiani`) section in `src/components/WebProjectsShowcase.jsx` (31 restaurant projects).

## [1.3.44] - 2026-12-10
### Added & Changed
- Added a dedicated **🍽️ Ristoranti** category (`restaurants`) with cuisine sub-filters (`Pizzerie & Italiani`, `Indiani`, `Burger, Sushi & Mondo`, `Demo & AI`) in `src/components/WebProjectsShowcase.jsx` and `src/components/WebProjectsShowcase.css`.
- Added 18 new Cloud Run restaurant web apps (`da-pecchia`, `la-margherita`, `baita-dei-7-nani`, `da-irene`, `gandhi`, `shri-ganesh`, `zaika`, `jaipur`, `karmacola`, `taj-mahal`, `dawat`, `haveli`, `namaste-india`, `east-asian-kitchen`, `qualeaty`, `ritual-brasileiro`, `taiyo-sushi`, `rock-burger`) and gathered all 12 existing restaurant/food projects into the unified **Ristoranti (30)** section.

## [1.3.43] - 2026-12-08
### Added
- Added **Campanella — Delivery** (`https://campanella-pizza-kebab-1001602950918.europe-west1.run.app/`) to the featured **Web Project Examples** showcase (`src/components/WebProjectsShowcase.jsx`).

## [1.3.42] - 2026-12-08
### Added
- Added **Namaste India — Delivery** (`https://namaste-india-1001602950918.europe-west1.run.app/`) to the featured **Web Project Examples** showcase (`src/components/WebProjectsShowcase.jsx`).

## [1.3.41] - 2026-12-08
### Added
- Added **Ortiga — Ristorante Pizzeria** (`https://ortiga-redesign-631255852704.europe-west8.run.app/`) to the featured **Web Project Examples** showcase (`src/components/WebProjectsShowcase.jsx`).

## [1.3.40] - 2026-12-08
### Added
- Added **Namaste Ristorante** (`https://namaste-redesign-631255852704.europe-west8.run.app/`) to the featured **Web Project Examples** showcase (`src/components/WebProjectsShowcase.jsx`).

## [1.3.39] - 2026-12-08
### Added
- Added **TeoriaB — Quiz Patente** (`https://teoriab-631255852704.europe-west8.run.app/`) to the featured **Web Project Examples** showcase (`src/components/WebProjectsShowcase.jsx`).

## [1.3.38] - 2026-12-08
### Added
- Added second proposal **Dù Cesari — Dark & Gold** (`https://ducesari-177793533760.europe-west1.run.app/`) alongside **Dù Cesari — Redesign** in the featured **Web Project Examples** showcase (`src/components/WebProjectsShowcase.jsx`).

## [1.3.37] - 2026-12-08
### Added
- Added **Dù Cesari** (`https://ducesari-redesign-1001602950918.europe-west8.run.app/`) to the featured **Web Project Examples** showcase (`src/components/WebProjectsShowcase.jsx`).

## [1.3.36] - 2026-12-06
### Changed
- Replaced outdated "Denaro Fleet (v6 Predictive)" section with the current **Money & Biondo's LAB** cockpit (`#money`, preserving `#denaro` anchor alias).
- Connected live telemetry directly to `https://agents.grivetto.eu/operai.json` (open CORS) displaying the 5 real hosts (`andromeda`, `mc2`, `omarchy`, `nuvola`, `marcodg1`) and live worker daemons (`hermes`, `a0`, `dsh`, `agy`), removing static `/denaro-live.json` fossil metrics and fake profit simulators.
- Added interactive live browser switcher between `web.grivetto.eu`, `web.grivetto.eu/lab.html`, and `eurobet.grivetto.eu`, plus a full `*.grivetto.eu` working URLs directory (`PUBBLICO` vs `ACCESS OTP`) and `money` module inspector (`cancello.py`, `costi.py`, `rischio.py`).
- Updated all 4 languages (`it`, `en`, `es`, `th`) in `src/translations.js` (cockpit copy + FAQ), `Home.jsx` quick navigation, and added **Biondo's LAB (Money)** and **Eurobet EV Scanner** to `WebProjectsShowcase.jsx`.

## [1.3.35] - 2026-12-06
### Added
- Added interactive **1992 Internet Dial-Up & Lynx 2.0 Simulator** (`src/components/Lynx1992Simulator.jsx`, `src/components/Lynx1992Simulator.css`) on `/vintage` featuring V.32bis 9600 bps modem handshake (with optional Web Audio API synthesized modem sound), SunOS GARR Torino login, 3 CRT phosphor modes (`VGA`, `P31 Green`, `Amber`), 7 browsable 1992 historical hypertext/Gopher/Finger pages (`info.cern.ch`, W3 Servers, GARR Italia, Gopher UMN, Veronica, `.plan`), full keyboard shortcuts, and a mobile touch VT100 keypad.
### Changed
- Comprehensive mobile-friendly UX overhaul across all routes and components: added `viewport-fit=cover` and safe-area padding, body scroll lock & `Escape` close on the mobile navigation drawer (plus quick access to `1992 Lynx`), `>= 44px` touch targets, `16px` select inputs to prevent iOS auto-zoom, eliminated `100vw` overflow bugs and overlapping absolute headers across `App`, `Home`, `VintagePortal`, `WebTerminal` (with mobile quick-command chips & resize fit), `TetrisGame`, `NeonTicTacToe`, `RubiksCube`, `CuriositySpark`, `ImageGrid`, `QuizApp`, `TerminalDemo`, `AsciinemaDemo`, `HeskWrapper`, `DenaroMachine`, `WebProjectsShowcase`, and `Portfolio`.

## [1.3.34] - 2026-12-06
### Added
- Added `Ottica Ferrari` (`https://otticaferrari-demo-1001602950918.europe-west1.run.app/`) to the Web Project Examples showcase in `src/components/WebProjectsShowcase.jsx` with multilingual descriptions (`it`, `en`, `es`, `th`).

## [1.3.33] - 2026-12-05
### Added
- Added `Farmacia Rinetti` (`https://farmacia-rinetti-moderno-1001602950918.europe-west1.run.app/`) to the Web Project Examples showcase in `src/components/WebProjectsShowcase.jsx` with multilingual descriptions (`it`, `en`, `es`, `th`).

## [1.3.32] - 2026-12-04
### Added
- Added `Farmacia Lessona` (`https://farmacia-lessona.ai.studio/`) to the Web Project Examples showcase in `src/components/WebProjectsShowcase.jsx` with multilingual descriptions (`it`, `en`, `es`, `th`).

## [1.3.31] - 2026-12-04
### Added
- Added `Oscar Calzature` (`https://oscar-calzature.ai.studio/`) to the Web Project Examples showcase in `src/components/WebProjectsShowcase.jsx` with multilingual descriptions (`it`, `en`, `es`, `th`).

## [1.3.30] - 2026-12-04
### Added
- Added `Il Tuo Ristorante (Demo)` (`https://risto-generico-1001602950918.europe-west1.run.app/`) and `Ristorante — Personalizza` (`https://risto-generico-1001602950918.europe-west1.run.app/personalizza`) to the Web Project Examples showcase in `src/components/WebProjectsShowcase.jsx` with multilingual descriptions (`it`, `en`, `es`, `th`).

## [1.3.29] - 2026-12-04
### Added
- Added `Pizza da Omar` (`https://pizza-da-omar-1001602950918.europe-west1.run.app/`) to the Web Project Examples showcase in `src/components/WebProjectsShowcase.jsx` with multilingual descriptions (`it`, `en`, `es`, `th`).

## [1.3.28] - 2026-12-02
### Added
- Added `Grivetto Editorial` (`https://grivetto-eu.pages.dev/`) to the Web Project Examples showcase in `src/components/WebProjectsShowcase.jsx` with multilingual descriptions (`it`, `en`, `es`, `th`).

## [1.3.27] - 2026-11-05
### Changed
- Re-architected desktop Bento Grid layout: positioned `Support Systems` and `Quote` directly beneath the compact `Historic Italian Internet brands` and `Digital Archives` cards on desktop (`4-column grid with 2x2 side stack`), aligning harmoniously with `WebProjectsShowcase` on the left.

## [1.3.26] - 2026-11-05
### Changed
- Made `Historic Italian Internet brands` and `Digital Archives` Bento cards compact (`.bento-compact` with `align-self: start; min-height: auto;`) so they only take up their natural content height at the top instead of stretching to match the large web projects card on the left.

## [1.3.25] - 2026-11-04
### Added
- Added `L'Essenza Salon` (`https://lessenza-salon-1001602950918.europe-west1.run.app/`) to the Web Project Examples showcase in `src/components/WebProjectsShowcase.jsx` with multilingual descriptions (`it`, `en`, `es`, `th`).

## [1.3.24] - 2026-10-31
### Fixed & Redesigned
- Fixed critical mobile viewport clipping and invisible sections ("si vede mezza pagina"):
  - Removed `overflow-x: hidden; max-width: 100vw;` on `html, body` (which turned `body` into a sub-scroll container and broke Framer Motion `whileInView` `IntersectionObserver`, leaving sections stuck at `opacity: 0`), using `overflow-x: clip` instead.
  - Removed `initial="hidden" whileInView="visible"` opacity traps across all homepage sections so content renders immediately with 100% visibility on all devices.
  - Replaced `flex-wrap: nowrap` on `.wps-filter-tabs` with a responsive 2x2 grid on mobile and enforced `minmax(0, 1fr)` + `min-width: 0` across all grids and Bento cards to eliminate horizontal width expansion.
- Redesigned mobile experience (`Home.jsx`, `Home.css`, `HomeCyberpunk.css`, `DenaroMachine.jsx`, `DenaroMachine.css`):
  - Added a Quick-Jump Navigation Dock in the Hero (`🚀 Progetti Web`, `📈 Trading Fleet`, `🐧 Servizi IT`, `📄 Curriculum`) and upgraded the mobile slide-over drawer with a dedicated header, close button, and icon-badged links.
  - Added a Mobile Cockpit View Switcher (`⚡ Console & Sim`, `🌐 Live Web App`, `🖧 Nodi (3)`) in `DenaroMachine` for mobile screens (`<= 768px`) while keeping the full unified cockpit on desktop.

## [1.3.23] - 2026-10-30
### Changed
- Comprehensive mobile UX, touch interaction, and performance optimization across the entire site:
  - Eliminated mobile scroll re-renders (`scrollY` state updates disabled on `<768px`, passive scroll listener) and reduced GPU blur overdraw on ambient orbs.
  - Added mobile navigation backdrop overlay and fixed drawer layout/touch targets.
  - Refactored Hero stats, Bento mini-app tags, Live Business links, Denaro KPIs, and Market Simulator buttons into thumb-friendly 2-column grids on mobile.
  - Added mobile touch-scroll guard overlay on the embedded `web.grivetto.eu` iframe in `DenaroMachine` to prevent accidental scroll trapping on mobile screens, with one-tap interactive unlock.
  - Improved mobile layout, button touch targets, and scroll-to-top navigation across `Portfolio`, `Resume`, `WebProjectsShowcase`, and `Footer` (including clickable `tel:` link).

## [1.3.22] - 2026-10-29
### Removed
- Removed `DriveFlow` (`manus.space`) project card from `WebProjectsShowcase.jsx`.

## [1.3.21] - 2026-10-29
### Fixed
- Renamed `De Donato Cicli` card title to `Bike 2026` in `WebProjectsShowcase.jsx`.

## [1.3.20] - 2026-10-29
### Added
- Added `Web.Grivetto.eu` (`https://web.grivetto.eu/`) to the "Live Businesses" section in `Home.jsx` and `translations.js`.

## [1.3.19] - 2026-10-27
### Fixed
- Fixed market scenario simulator layout in `DenaroMachine`: switched to a balanced 2-column grid with strict sizing constraints (`min-width: 0`, automatic text ellipsis), preventing the "Flash Crash" button from overflowing outside the container or off-screen.

## [1.3.18] - 2026-10-26
### Changed
- Redesigned Denaro section with a unified, high-tech cockpit layout: eliminated tabs so all components (live Web App Studio window, distributed nodes, market simulator, and real-time streaming terminal) are visible simultaneously in a single view.
- Updated source code link to point to `https://github.com/grivetto/money` (replacing the old `alpha-omega-trading` repository).
- Retained institutional luxury glassmorphism, glowing status LEDs, telemetry sync, and responsive mobile/tablet layout.

## [1.3.17] - 2026-10-26
### Changed
- Elevated the Denaro section into an institutional-grade trading suite (`DenaroMachine`).
- Added an interactive segmented view switcher between "Terminale & Simulatore", "Live Web App Studio", and "Architettura & Nodi" to eliminate vertical clutter.
- Integrated an interactive real-time market scenario simulation strip (Adaptive Grid, Multi-Exchange, Dump Defense, Flash Crash) with instant feedback in the streaming terminal.
- Refined KPI metric cards with sleek glassmorphism, glowing tabular figures, and luxury typography.

## [1.3.16] - 2026-10-26
### Added
- Replaced static pill links in the "Web Project Examples" section with an interactive, categorized showcase component (`WebProjectsShowcase`).
- Added filtering tabs (All, AI & Cloud, Business & Services, Showcase & Web) with live counters.
- Added technology badges (`Cloud Run` with pulse animation, `AI Studio`, `Next.js / Cloud`, `Web App`, `Heritage`, `Food`, `Creative`) and localized descriptions.
- Added smooth expand/collapse toggle for featured vs all projects with Framer Motion animations.

## [1.3.15] - 2026-10-23
### Changed
- Renamed "Dedonato Cicli" button to "Bike 2026" in the web project examples section and portfolio showcase.

## [1.3.14] - 2026-10-20
### Added
- Added "Dedonato Cicli" (`https://dedonato-cicli-1001602950918.europe-west1.run.app/`) to the web project examples section and portfolio showcase.

## [1.3.13] - 2026-10-18
### Added
- Added "Illumina" (`https://illumina.ai.studio/`) to the web project examples section.
### Changed
- Shortened button names across the web project examples section (e.g. "Estetica", "Meccanico", "Canarie", "Viaggi", "Veterinario", "WebAgency", etc.) for a cleaner, more compact UI.

## [1.3.12] - 2026-10-01
### Added
- Added "Viaggi AI Studio" to the web project examples.
- Configured automated FTP deployment via GitHub Actions.

## [1.3.11] - 2026-08-27
### Fixed
- Fixed missing NPO Torino image in the `/aura/` page by compiling the sub-project correctly and adjusting the deployment script to stop skipping the `images` folder.

## [1.3.10] - 2026-08-06
### Changed
- Updated the "RistoAI Studio" link to point to `https://stalwart-gecko-91ab91.netlify.app/` (Netlify build) instead of the old Cloud Run URL.

## [1.3.9] - 2026-07-26
### Added
- Added "WebAgency AI" link pointing to `https://webagency.ai.studio/` to the web project examples section.

## [1.3.8] - 2026-07-25
### Added
- Added "RistoAI Studio" link pointing to `https://ristodev-xuoiaih5ta-ew.a.run.app/` to the web project examples section.

## [1.3.7] - 2026-07-13
### Added
- Added both veterinary links to the web project examples: "Veterinario AI" pointing to `https://veterinario.ai.studio/` and "Dr. Paws Clinic" pointing to `https://gestione-clinica-veterinaria-prenotazioni-244018943158.europe-west1.run.app/`.

## [1.3.6] - 2026-07-13
### Changed
- Renamed the "Dr. Paws Clinic" web project example to "Veterinario AI" to match its new custom domain `https://veterinario.ai.studio/`.

## [1.3.5] - 2026-07-13
### Changed
- Updated the "Dr. Paws Clinic" link to point to its custom domain `https://veterinario.ai.studio/` instead of the old Cloud Run URL.

## [1.3.4] - 2026-06-14
### Changed
- Relocated the "Available for collaboration" pill badge back to the Hero section above the main H1 title.
- Restructured the Services grid section on the homepage from 5 to 4 cards, ensuring a clean single-row layout without wrapping.
### Added
- Added a new web project example link "VI made :-)" pointing to the Omni landing page.

## [1.3.0] - 2026-06-13
### Added
- Added Python data exporter script `scripts/export_live_denaro.py` to aggregate local bot logs and push via FTP to the web server.
- Configured cron job to automatically run the exporter.
- Added visible "Last updated" footer element to homepage for GEO/SEO optimization.
- Added `datePublished` and `dateModified` to `websiteSchema` in JSON-LD.

## [1.1.3] - 2026-03-18
### Added
- Created professional vCard for Sergio Grivetto (`public/Sergio_Grivetto.vcf`).
- Added "Save Contact (vCard)" button to the Resume page footer.
- Added "Download vCard" link to the global Footer component.
- Implemented multi-language support (English, Italian, Spanish, Thai) for all vCard-related elements.
- Fixed translation type issue in the Aura Footer component.

## [1.1.2] - 2026-03-18
### Changed
- Updated `<title>` and all social/OG/Twitter titles to "Sergio Grivetto | Senior IT Specialist".
- Expanded JSON-LD `jobTitle` to an array: Senior IT Specialist, Full-Stack Architect, IT Consultant, Linux/Unix Expert, Infrastructure Engineer.
- Unified all description fields (meta, og:description, twitter:description) to a single clean version.
- Set primary email to `sergio@grivetto.eu` (secondary: `sergio@grivetto.it`) across all JSON-LD blocks.
- Corrected LinkedIn URL to `https://www.linkedin.com/in/sgrivett/` in JSON-LD and all Home.jsx links.
- Changed `og:locale` primary to `en_GB`; alternates remain `it_IT` and `es_ES`.
- Renamed ProfessionalService to "Grivetto ~ Digital Resilience & Advanced IT Architecture".
- Updated WebSite JSON-LD name separator to `~`: "Sergio Grivetto ~ Senior IT Specialist".
- Replaced local Spline bubble scene with the published "Distorting Typography" scene via iframe.
- Added `SplineErrorBoundary` around Spline rendering to prevent white-page crashes on load failure.

## [1.1.2] - 2026-03-18
### Changed
- Updated `<title>` and all social/OG/Twitter titles to "Sergio Grivetto | Senior IT Specialist".
- Expanded JSON-LD `jobTitle` to an array: Senior IT Specialist, Full-Stack Architect, IT Consultant, Linux/Unix Expert, Infrastructure Engineer.
- Unified all description fields (meta, og:description, twitter:description) to a single clean version.
- Set primary email to `sergio@grivetto.eu` (secondary: `sergio@grivetto.it`) across all JSON-LD blocks.
- Corrected LinkedIn URL to `https://www.linkedin.com/in/sgrivett/` in JSON-LD and all Home.jsx links.
- Changed `og:locale` primary to `en_GB`; alternates remain `it_IT` and `es_ES`.
- Renamed ProfessionalService to "Grivetto ~ Digital Resilience & Advanced IT Architecture".
- Updated WebSite JSON-LD name separator to `~`: "Sergio Grivetto ~ Senior IT Specialist".
- Replaced local Spline bubble scene with a new interactive 3D Spline background (hosted on prod.spline.design).
- Added `SplineErrorBoundary` around Spline rendering to prevent white-page crashes on load failure.

## [1.1.1] - 2026-03-16
### Changed
- Updated Spline background to requested scene version 3 (locally hosted).

## [1.1.0] - 2026-03-16
### Added
- Integrated new interactive 3D Spline background with distorting bubbles effect (locally hosted).
- Added "Michi" link to the Web Project Examples section in Home.jsx and translations.
- Added "Ristorante" link to the Web Project Examples section in Home.jsx and translations.
- Added "Estetica" link to the Web Project Examples section in Home.jsx and translations.
- Added "Dr. Paws Clinic" link to the Web Project Examples section in Home.jsx and translations.
- Added "Sevilla Luxury B&B" link to the Web Project Examples section in Home.jsx and translations.

### Changed
- Promoted project to **Stable 1.0** milestone.
- Switched Spline scene to local file `/bubbles_v2.splinecode` for performance.
- Updated the company name in the Resume section across all languages to "NPO Torino" and linked it to `nposervices.com`.
- Updated GitHub Showcase link in Home.jsx to point to soms
- Updated the background Spline 3D animation on the Home page
- Added "Autoscuola Demo" (`https://autoscuolademo.netlify.app/`) as an additional link to the web projects list
- Refactored the Web Project Examples links sequence into a structured two-column grid layout
- Added "Vivirito" (`https://vivirito.it/`) to the Live Businesses links

## [Previous] - 2026-02-28
