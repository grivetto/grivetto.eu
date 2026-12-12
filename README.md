<div align="center">

# 🌐 GRIVETTO.EU

**Digital Resilience, Distributed Infrastructure & Full-Stack Engineering — Shaping the Web Since 1993**

[![Live Site](https://img.shields.io/badge/Live-www.grivetto.eu-00f2ff?style=for-the-badge&logo=googlechrome&logoColor=0b0f19)](https://www.grivetto.eu/)
[![Release](https://img.shields.io/badge/Version-v1.3.50-fbbf24?style=for-the-badge)](./CHANGELOG.md)
[![React 19](https://img.shields.io/badge/React-19.2-61dafb?style=for-the-badge&logo=react&logoColor=0b0f19)](https://react.dev/)
[![Vite 7](https://img.shields.io/badge/Rolldown_Vite-7.2-646cff?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![i18n](https://img.shields.io/badge/i18n-EN_%7C_IT_%7C_ES_%7C_TH-10b981?style=for-the-badge)](#quad-language-i18n--technical-seo)
[![Deploy](https://img.shields.io/badge/CI%2FCD-GitHub_Actions_%E2%86%92_Aruba_SCP-2088ff?style=for-the-badge&logo=githubactions&logoColor=white)](./.github/workflows/deploy.yml)

[🚀 Visit Live Portal](https://www.grivetto.eu/) · [☎️ Try 1992 Lynx Simulator](https://www.grivetto.eu/vintage) · [⚡ Biondo's LAB](https://web.grivetto.eu/) · [📄 Changelog](./CHANGELOG.md)

</div>

---

## ✨ Overview

**`grivetto.eu`** is the flagship web platform, distributed telemetry cockpit, retro-computing time machine, and multi-cloud project hub of **Sergio Grivetto** (*Senior IT Specialist, Full-Stack Architect & Linux/Unix Engineer* in Turin, Italy).

Built as a high-performance **React 19 + Rolldown-Vite** single-page application with lazy-loaded modules, an interactive **3D Spline** hero backdrop, **Cyberpunk & Glassmorphism** responsive UI, real-time fleet telemetry, and **4-language SEO-first routing** (`EN`, `IT`, `ES`, `TH`).

---

## 🏗️ System & Ecosystem Architecture

```mermaid
flowchart LR
    subgraph Client["Browser · www.grivetto.eu (React 19 SPA)"]
        Home["Cyberpunk Portal + 3D Spline"]
        Lab["Money & Biondo's LAB Cockpit"]
        Showcase["Web Projects Showcase + Ristoranti Hub"]
        Vintage["/vintage · 1992 Dial-Up + Lynx 2.0"]
        Apps["xterm.js Terminal · Rubik's · Tetris · Quiz"]
    end

    subgraph Telemetry["Live Infrastructure & Quant Lab"]
        Operai["agents.grivetto.eu/operai.json\n(andromeda · mc2 · omarchy · nuvola · marcodg1)"]
        WebLab["web.grivetto.eu · lab.html\neurobet.grivetto.eu"]
    end

    subgraph Cloud["Unified *.grivetto.eu Custom Subdomain Mesh (53+ Live Apps)"]
        CR["31 Cloud Run Apps\n(*.grivetto.eu · europe-west1 / west8)"]
        Edge["21 Static Sites + mc2 Next.js\n(*.grivetto.eu · Cloudflare · AI Studio)"]
    end

    subgraph CICD["Automated Release Pipeline"]
        GH["GitHub Push\n(work-in-progress / main)"]
        GHA["GitHub Actions\n(Vite Production Build)"]
        Aruba["Aruba Hosting\n(SCP over Port 2222)"]
    end

    Lab -- "Live CORS JSON Poll" --> Operai
    Lab -- "Workspace Switcher" --> WebLab
    Showcase --> CR
    Showcase --> Edge
    GH --> GHA --> Aruba --> Client
```

---

## 🔥 Flagship Modules & Interactive Experiences

### ⚡ 1. Money & Biondo's LAB (`src/components/DenaroMachine.jsx`)
An operational cyberdesk embedded directly on the homepage:
- **Live Fleet Telemetry**: Fetches real-time status from `https://agents.grivetto.eu/operai.json` across the 5 distributed nodes (`andromeda`, `mc2`, `omarchy`, `nuvola`, `marcodg1`).
- **Workspace Switcher**: Instant toggle between `web.grivetto.eu`, `web.grivetto.eu/lab.html`, and `eurobet.grivetto.eu` (*Eurobet EV Scanner*).
- **Interactive Architecture Inspector**: Explore the `money` quantitative modules, live node metrics, and health indicators on desktop and mobile.

### 🌐 2. Web Projects Showcase & 🍽️ Ristoranti Hub (`src/components/WebProjectsShowcase.jsx`)
A curated, filterable showcase of **50+ live production & demo web applications** across Google Cloud Run, Google AI Studio, Cloudflare Pages, Netlify, and GitHub Pages:
- **Smart Categories**: `🌟 Tutti` (8 curated flagship cards + expandable full catalog), `🍽️ Ristoranti`, `⚡ AI & Cloud`, `💼 Business & Servizi`, and `🎨 Showcase & Web`.
- **Dedicated `🍽️ Ristoranti` Sub-Filters**: Organized by cuisine & purpose — *Pizzerie & Italiani*, *Indiani*, *Burger, Sushi & Mondo*, and *Demo & AI*.
- **Inline Multi-Version Switcher (`V1` / `V2` / `V3`)**: Multi-edition projects are grouped into a single semantic card with touch-friendly inline pills across the unified `*.grivetto.eu` subdomain mesh:
  - **Marco Immobiliare** (`marcoimmobiliare.it` → `V1 · Realevate`, `V2 · Privy`, `V3 · 12-Cap.`, `CR1 · Torino`, `CR2 · Clone`)
  - **Dedonato Cicli Torino** (`dedonato.grivetto.eu` Next.js on `mc2` + `dedonato-cicli.grivetto.eu` Cloud Run)
  - **Dù Cesari**, **Namaste India**, **Il Tuo Ristorante (Suite)**, **Farmacia Rinetti**, **Ottica Ferrari**, **L'Essenza Salon**, **Serena Franceri — Acrobatics**, **Grivetto Digital & Editorial**, **Nena & Aerial Arts**.

### ☎️ 3. 1992 Internet Dial-Up & Lynx 2.0 Simulator (`/vintage`)
A playable historical tribute to the birth of the Italian & European web (`src/components/Lynx1992Simulator.jsx`, `src/pages/VintagePortal.jsx`):
- **Synthesized V.32bis 14.4k Modem Handshake**: Authentic dial-tone, carrier negotiation, and `CONNECT 14400/ARQ/V32/LAPM` boot sequence.
- **Interactive Lynx 2.0 Text Browser**: Keyboard- and tap-navigable hypertext pages recreating **CERN (`info.cern.ch`)**, **CRS4 Sardinia**, **GARR**, **Gopher**, and **USENET** newsfeeds inside a phosphor CRT terminal.
- **1990s Web Pioneers Archive**: Curated history of early Italian internet milestones (*CRS4*, *L'Unione Sarda*, *CNR*, *Cineca*, *Video On Line*, *Iperbole*).

### 🕹️ 4. 3D Scene & Browser Micro-Apps
Every secondary experience is code-split with `React.lazy` for instant first paint:
- **Interactive 3D Spline Background** wrapped in a resilient `SplineErrorBoundary`.
- **SSH-Style WebTerminal** powered by `@xterm/xterm` 6 + CRT scanlines (`ls`, `cat`, `whoami`, `neofetch`, system info) & **Asciinema** session replay.
- **Playable Mini-Apps**: 3D **Rubik's Cube**, **Tetris**, **Neon Tic-Tac-Toe**, **IT Quiz**, **Curiosity Spark**, and the **Aura** sub-project.

### 🌍 Quad-Language i18n & Technical SEO
- **4 Full Languages**: Seamless switching and URL prefix routing across **English (`en`)**, **Italian (`it`)**, **Spanish (`es`)**, and **Thai (`th`)**.
- **Dynamic Runtime Schema.org JSON-LD**: Automatic injection of localized `Person`, `ProfessionalService`, and `WebSite` structured data, plus dynamic `canonical` and `hreflang` (`en`, `it`, `es`, `th`, `x-default`) tags.
- **Mobile-First Responsive Design**: Zero horizontal overflow, adaptive touch targets, and one-tap **vCard (`.vcf`)** contact download (`public/Sergio_Grivetto.vcf`).

---

## 🗺️ Routes & Views

| Route | Component | Description |
| :--- | :--- | :--- |
| `/` | `Home` | Main Cyberpunk/3D portal, Money & Biondo's LAB, Web Projects Showcase |
| `/vintage` | `VintagePortal` | 1992 Dial-Up Modem & Lynx 2.0 interactive simulator + Web Pioneers |
| `/portfolio` | `Portfolio` | Visual portfolio & featured case studies |
| `/resume` | `Resume` | Interactive CV + multi-language vCard (`.vcf`) download |
| `/terminal` | `WebTerminal` | Full-screen `xterm.js` simulated Linux/SSH terminal |
| `/links` | `LinksView` | Curated directory of early internet & Italian web icons |
| `/tetris` | `TetrisGame` | Playable neon arcade Tetris |
| `/rubiks` | `RubiksCube` | Interactive 3D Rubik's Cube |
| `/tictactoe` | `NeonTicTacToe` | Neon Tic-Tac-Toe game |
| `/quiz` | `QuizApp` | Interactive IT & tech quiz |
| `/curiosity` | `CuriositySpark` | Tech & engineering curiosity explorer |

> Every route also supports localized prefixes: `/it/...`, `/en/...`, `/es/...`, `/th/...`.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Core UI** | React `19.2`, Framer Motion `12`, CSS3 (Glassmorphism, Cyberpunk Neon, Responsive Grid) |
| **Build & Tooling** | Rolldown-Vite `7.2`, ESLint `9`, `@vitejs/plugin-react` |
| **3D & Terminal** | `@splinetool/react-spline`, `@xterm/xterm` `6`, `@xterm/addon-fit`, `canvas-confetti` |
| **Cloud & Edge** | Google Cloud Run (`europe-west1`, `europe-west8`), Cloudflare Workers/Pages, Aruba Hosting |
| **Automation** | GitHub Actions CI/CD → SCP (`appleboy/scp-action`) |

---

## 📂 Repository Structure

```text
grivetto.eu/
├── .github/workflows/
│   └── deploy.yml                  # Automated Vite build + Aruba SCP deployment
├── cloudflare-worker/              # Edge worker utilities
├── public/
│   ├── images/                     # Static assets, OG images, pioneer logos
│   └── Sergio_Grivetto.vcf         # Downloadable vCard contact file
├── scripts/                        # Utility & automation scripts
├── src/
│   ├── aura/                       # Aura sub-project
│   ├── components/
│   │   ├── DenaroMachine.jsx       # Money & Biondo's LAB live telemetry cockpit
│   │   ├── Lynx1992Simulator.jsx   # 1992 dial-up modem & Lynx 2.0 CRT browser
│   │   ├── WebProjectsShowcase.jsx # Filterable 50+ projects & Ristoranti hub
│   │   ├── WebTerminal.jsx         # xterm.js SSH-style terminal
│   │   └── ...                     # LanguageSelector, CuriositySpark, Footer, etc.
│   ├── contexts/
│   │   └── LanguageContext.jsx     # Quad-language i18n provider
│   ├── pages/
│   │   ├── Home.jsx                # Flagship landing page
│   │   ├── VintagePortal.jsx       # /vintage 1992 retro portal
│   │   ├── Portfolio.jsx           # Portfolio showcase
│   │   └── NotFound.jsx            # Custom 404 page
│   ├── App.jsx                     # Router, lazy modules, JSON-LD & hreflang SEO
│   └── translations.js             # Complete EN / IT / ES / TH dictionary
├── CHANGELOG.md                    # Full semantic version history
├── package.json                    # Dependencies & scripts (v1.3.50)
└── vite.config.js                  # Vite configuration
```

---

## 💻 Local Development

```bash
# 1. Clone the repository
git clone https://github.com/grivetto/grivetto.eu.git
cd grivetto.eu

# 2. Install dependencies
npm install

# 3. Start local dev server (HMR)
npm run dev

# 4. Build production bundle
npm run build

# 5. Preview production build locally
npm run preview
```

---

## 🚀 Automated CI/CD Deployment

Every push to `work-in-progress` or `main` triggers [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml):

1. Checks out the repository and sets up Node.js.
2. Runs `npm install` and compiles the optimized production bundle (`dist/`).
3. Uploads `dist/*` over SSH/SCP (`port 2222`) directly to **Aruba** production hosting (`https://www.grivetto.eu/`).

---

## 📝 Recent Releases

Full version history is maintained in [**CHANGELOG.md**](./CHANGELOG.md).

- **`v1.3.50`** — Migrated all **53 `*.grivetto.eu` custom subdomains** (`31` Cloud Run + `21` Static + `1` Next.js on `mc2`) across the Showcase & Portfolio, added 6 new `.grivetto.eu` projects, and unified multi-edition cards.
- **`v1.3.49`** — Added **Vetraio Arcangeli**, grouped multi-version restaurant projects (**Dù Cesari**, **Namaste India**, **Il Tuo Ristorante Suite**) into inline `V1`/`V2`/`V3` cards, and overhauled `README.md`.
- **`v1.3.48`** — Unified **Marco Immobiliare** (`marcoimmobiliare.it`) with inline `V1 · Realevate`, `V2 · Privy`, `V3 · 12-Cap.` pills.
- **`v1.3.44–46`** — Launched the dedicated **🍽️ Ristoranti** showcase with 4 cuisine sub-filters + **RADICE** & **ATRIO**.
- **`v1.3.36`** — Replaced legacy Denaro view with live **Money & Biondo's LAB** telemetry connected to `agents.grivetto.eu/operai.json`.
- **`v1.3.35`** — Full mobile-friendly UX overhaul + interactive **1992 Internet Dial-Up & Lynx 2.0 Simulator** on `/vintage`.

---

<div align="center">

**Maintained by [Sergio Grivetto](https://www.grivetto.eu/)** · [LinkedIn](https://www.linkedin.com/in/sgrivett/) · [GitHub](https://github.com/grivetto) · `sergio@grivetto.eu`

</div>
