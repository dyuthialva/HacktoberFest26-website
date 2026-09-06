# 🌲 Hacktoberfest 2026 — Immersive Forest Website

## Project Overview

**Hacktoberfest 2026 — Immersive Forest** is an interactive event website designed around a digital forest experience.

Instead of using a conventional event-page layout, the website represents the Hacktoberfest community through the metaphor of a growing forest:

```text
SEED → TREE → ROOTS → CONNECTIONS → FOREST → COMMUNITY
```

The experience begins with a fog-covered forest where a seed grows into a tree. As users scroll, trees move aside, fog clears, roots appear, and different event sections are revealed.

The website provides information about the event, schedule, community, gallery, leaderboard, registration, and contact while keeping the immersive forest experience as the main storytelling layer.

> **GROW THE OPEN SOURCE FOREST.**

---

## 🎥 Scroll-Synced Background Video & Developer Vibe Coding Hub

### 1. Scroll-Synced Background Video Engine
- **Dynamic Scroll Frame Scrubbing**: Video frame timestamps scrub continuously matching scroll completion (`0%` to `100%`).
- **Velocity Motion & Procedural Shaders**: Supports scroll speed velocity playback and procedural aurora particle shaders.
- **Video HUD Controls**: Floating glassmorphic toolbar allowing users to customize blend modes (`screen`, `overlay`, `soft-light`), opacity, and custom MP4 video URLs.

### 2. Teammate Vibe Coding Hub (`krushna/`)
Located in the repository root, the [`krushna/`](file:///c:/Users/kgbag/OneDrive/Desktop/HACTOBER/HacktoberFest26-website/krushna) folder contains pre-packaged developer documentation for team members and Antigravity AI:
- **`krushna/CHANGES_LOG.md`**: Complete audit log of all changes and component additions.
- **`krushna/VIBECODING_GUIDE.md`**: Step-by-step developer guide for rapid vibe coding.
- **`krushna/ARCHITECTURE_MAP.md`**: Structural folder diagram and scroll state pipeline.
- **`krushna/ANTIGRAVITY_PROMPT_CONTEXT.md`**: Pre-formatted system context for Antigravity AI subagents.

---

## Tech Stack & Architecture

* **React + Vite:** Frontend application and development environment.
* **TypeScript:** Type-safe application development.
* **Tailwind CSS:** Responsive styling and design system.
* **GSAP + ScrollTrigger:** Forest animations, scroll-based storytelling, fog, trees, roots, and parallax.
* **Framer Motion:** UI-level animations and microinteractions.
* **SVG / CSS:** Trees, roots, leaves, paths, and environmental effects.
* **Optional Canvas / Three.js:** Used only where genuine advanced visual or 3D effects are required.
* **Backend:** Optional Node.js/Express with PostgreSQL or Supabase for registration and production leaderboard functionality.
* **Deployment:** Frontend can be deployed through platforms such as Vercel or Netlify.

```text
                    React + TypeScript
                           │
          ┌────────────────┼────────────────┐
          ↓                ↓                ↓
       Sections        Components       Navigation
          │                │
          └────────────┬───┘
                       ↓
                Animation System
                       │
        ┌──────────────┼──────────────┐
        ↓              ↓              ↓
      GSAP          Framer          SVG/CSS
   ScrollTrigger     Motion
        │
        ↓
    Forest Experience
        │
        ↓
 Backend / Database
   Registration
   Leaderboard
```

---

## Project Structure

The project follows a modular structure separating application code, animations, data, and development experiments:

```text
hacktoberfest-forest/
├── src/
│   ├── components/
│   │   ├── Navbar/
│   │   ├── Forest/
│   │   ├── Tree/
│   │   ├── Fog/
│   │   ├── Fireflies/
│   │   ├── ForestStop/
│   │   ├── RootAnimation/
│   │   └── SectionTransition/
│   │
│   ├── sections/
│   │   ├── Home/
│   │   ├── Event/
│   │   ├── Schedule/
│   │   ├── About/
│   │   ├── Gallery/
│   │   ├── Leaderboard/
│   │   ├── Registration/
│   │   └── Contact/
│   │
│   ├── animations/
│   │   ├── loader.ts
│   │   ├── forest.ts
│   │   ├── fog.ts
│   │   ├── roots.ts
│   │   └── parallax.ts
│   │
│   ├── data/
│   │   ├── events.ts
│   │   ├── contributors.ts
│   │   └── gallery.ts
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── dev/
│   ├── animation/
│   ├── prototypes/
│   ├── mock-data/
│   └── testing/
│
├── public/
│   ├── images/
│   ├── icons/
│   └── assets/
│
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## Developer Contribution & AI Tracking (`dev/`)

The `dev/` directory is used to maintain development transparency, experimentation, and team work tracking.

Each developer can maintain an individual log:

```text
dev/
├── member-name.md
├── animation/
├── prototypes/
├── mock-data/
└── testing/
```

Example developer log:

```markdown
# Developer Log: [Name / Role]

### 1. Modules & Tasks Owned
- Implemented forest loader and tree-growth animation.
- Developed fog transition using GSAP ScrollTrigger.
- Integrated Forest Stop navigation.

### 2. Work Breakdown
- **Manual Work:** Architecture, UI decisions, testing and integration.
- **AI-Assisted Work:** Boilerplate, debugging assistance and animation suggestions.

### 3. Key Prompts & Iterations
- "Create a GSAP scroll-based fog clearing animation."
- "Optimize SVG tree animation for performance."
- "Create a responsive forest navigation component."

### 4. Issues Encountered & Fixes
- **Issue:** Complex animation affected mobile performance.
- **Fix:** Reduced tree density, particles and parallax intensity on mobile.
```

The `dev/` folder should contain development records and prototypes, while finalized production code remains inside `src/`.

---

## Design & Interaction System

The website uses a forest-based visual language:

| Element   | Meaning                  |
| --------- | ------------------------ |
| Seed      | Beginning / Registration |
| Tree      | Community Member         |
| Roots     | Collaboration            |
| Leaves    | Contributions            |
| Fog       | Information Discovery    |
| Fireflies | Guidance                 |
| Tall Tree | High Contribution        |
| Forest    | Community                |

The main visual palette is:

```text
#183C36  Deep Forest
#3D5F58  Primary Green
#819A8F  Sage
#B8C8BE  Secondary
#F4F1E8  Cream
#E9E5D8  Alternate Background
#17221F  Text
#FFFFFF  High Contrast
```

The website uses **Inter** for body text and **DM Sans** for display typography.

---

## Core Features

### 🌲 Immersive Forest

* 5-second first-visit loading experience.
* Seed-to-tree growth animation.
* Fog-based transitions.
* Trees move aside while scrolling.
* Forest Stops reveal important content.
* Parallax forest layers.

### 📅 Event & Schedule

* Event overview and statistics.
* Schedule represented through connecting roots.
* Interactive event cards.
* Scroll-based root activation.

### 🏆 Leaderboard

Contributor activity is represented visually through tree growth:

```text
Contribution
     ↓
Tree Height
     ↓
Leaderboard Rank
```

Prototype data can remain static, while production can connect GitHub activity through a backend.

### 🌱 Registration

Registration includes:

```text
Name
Email
GitHub Username
College / Organization
Role
```

Successful registration triggers:

```text
Seed → Roots → Tree → Leaves
```

### 🖼️ Gallery

* Editorial masonry layout.
* Image hover interactions.
* Optimized WebP/AVIF assets.
* Lazy loading.

### 📡 Contact

Contact information is presented as signals travelling through the forest, with subtle firefly interactions.

---

## Accessibility & Performance

The application follows accessibility and performance-first principles.

### Accessibility

* Semantic HTML
* Keyboard navigation
* Visible focus states
* Accessible forms
* ARIA labels where required
* Sufficient color contrast
* `prefers-reduced-motion` support

When reduced motion is enabled:

```text
Parallax       → Disabled
Fireflies      → Disabled
Complex motion → Simplified
Fog            → Simple transition
```

### Performance

* SVG instead of unnecessary heavy 3D.
* CSS transforms for animations.
* IntersectionObserver for viewport detection.
* Lazy-loaded images.
* WebP/AVIF image formats.
* Limited particles and fireflies.
* Reduced animation density on mobile.

---

## Local Setup & Installation

### 1. Clone & Navigate

```bash
git clone <repository-url>
cd hacktoberfest-forest
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Environment Variables

Create a `.env` file:

```bash
cp .env.example .env
```

Configure the required values.

### 4. Run Development Server

```bash
npm run dev
```

The Vite development server will normally be available at:

```text
http://localhost:5173
```

### 5. Production Build

```bash
npm run build
```

### 6. Preview Production Build

```bash
npm run preview
```

---

## Environment Variables

Sample `.env` configuration:

```env
VITE_APP_NAME=Hacktoberfest 2026
VITE_API_BASE_URL=http://localhost:5000
```

For production, environment variables should be configured through the deployment platform.

**Never commit API keys, database credentials, GitHub tokens, or private secrets to Git.**

---

## Deployment Notes

### Vercel / Netlify Configuration

For the frontend:

* **Framework:** Vite
* **Build Command:** `npm run build`
* **Output Directory:** `dist`
* **Install Command:** `npm install`

Typical deployment flow:

```text
GitHub Repository
       ↓
Deployment Platform
       ↓
npm install
       ↓
npm run build
       ↓
dist/
       ↓
Live Website
```

If a backend is added, the frontend communicates with the backend through `VITE_API_BASE_URL`.

---

## Development Roadmap

```text
PHASE 1 → Foundation
           React + Vite + TypeScript
           Design system
           Navigation

PHASE 2 → Forest
           Trees
           Seed
           Fog
           Background

PHASE 3 → Scroll Story
           GSAP
           ScrollTrigger
           Forest Stops
           Parallax

PHASE 4 → Content
           Event
           Schedule
           About
           Gallery
           Leaderboard
           Registration
           Contact

PHASE 5 → Microinteractions
           Roots
           Fireflies
           Leaves
           Hover effects

PHASE 6 → Backend
           Registration
           Database
           Leaderboard

PHASE 7 → Polish
           Mobile
           Accessibility
           Performance
           Browser testing
```

---

## Final Experience

The website should not feel like a normal event website with a forest background.

The intended experience is:

```text
SEED
 ↓
TREE
 ↓
ROOTS
 ↓
CONNECTIONS
 ↓
FOREST
 ↓
CONTRIBUTION
 ↓
GROWTH
```

> **GROW THE OPEN SOURCE FOREST.**

> Every contribution plants a seed. Every connection grows the community.

**THE FOREST IS THE INTERFACE.**
