# Architecture & Folder Structure Map

This map outlines the exact folder structure, state flow, and component relationships in the Hacktoberfest 2026 repository.

---

## 📂 Folder Structure

```
HacktoberFest26-website/
├── dev/                                  # 📌 Member Contributions & AI Tracking Hub
│   ├── krushna.md                        # Lead developer log & AI instructions
│   ├── ANTIGRAVITY_PROMPT_CONTEXT.md     # System prompt payload for Antigravity AI
│   ├── ARCHITECTURE_MAP.md              # Architectural & file structure map (This file)
│   ├── CHANGES_LOG.md                   # Log of all changes & modifications
│   ├── VIBECODING_GUIDE.md               # Guide for teammate vibe coding sessions
│   ├── animation/                        # Animation prototypes & GSAP lab
│   ├── prototypes/                       # Feature sandboxes & UI experiments
│   ├── mock-data/                        # Sample event & contributor data
│   └── testing/                          # Performance & browser benchmark logs
├── public/                               # Static assets (favicons, images, videos)
│   └── videos/
│       └── forest-intro.mp4
├── src/
│   ├── app/
│   │   ├── favicon.ico
│   │   ├── globals.css                   # Core CSS tokens & glassmorphism utilities
│   │   ├── layout.tsx                    # Root layout wrapper
│   │   └── page.tsx                      # 🌟 Main App Entry (Scroll & Video state)
│   ├── components/
│   │   ├── forest/                       # Phase 1: 3D Spatial Forest Experience
│   │   │   ├── AudioManager.ts           # Web Audio API ambient manager
│   │   │   ├── ForestCanvas.tsx          # Three.js 3D spline traversal renderer
│   │   │   └── ForestOverlay.tsx         # HUD waypoints, trail compass & spatial cards
│   │   ├── phase2/                       # Phase 2: Modern Interactive Application
│   │   │   └── Phase2App.tsx             # Interactive dashboard, PR tracker, leaderboard
│   │   └── video/                        # Phase 1: Scroll Video Engine
│   │       ├── BackgroundVideo.tsx       # Video scrub & canvas shader engine
│   │       └── VideoHUDControls.tsx      # Floating HUD video configuration widget
├── eslint.config.mjs
├── next-env.d.ts
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🔄 State & Data Flow Pipeline

```mermaid
graph TD
    A[Window Scroll Event] -->|Raw scrollY| B[page.tsx handleScroll]
    B -->|Calculate 0.0 - 1.0| C[progress State]
    B -->|Calculate delta/dt| D[velocity State]
    
    C & D -->|Props| E[ForestCanvas.tsx - Three.js Spline]
    C & D -->|Props| F[BackgroundVideo.tsx - Seamless Physics Parallax & Shader Engine]
    C -->|Props| G[ForestOverlay.tsx - Spatial HUD Cards]
    
    H[VideoHUDControls.tsx] -->|User Configuration| I[videoControls State in page.tsx]
    I -->|Props| F
    
    C -->|progress >= 0.88| J[Phase2App.tsx - Visible & Active]
```
