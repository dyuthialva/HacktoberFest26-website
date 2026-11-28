# 🌲 Hacktoberfest 2026 — Official Website

[![Next.js](https://img.shields.io/badge/Next.js-16.3-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-r185-black?style=for-the-badge&logo=three.js)](https://threejs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

> **"AI belongs to everyone. From Campus to Open Source."**  
> An immersive, scroll-driven 3D web experience presenting **Hacktoberfest 2026**.  
> **Made by SY Webmaster of PCCOE ACM Student Chapter** (Pimpri Chinchwad College of Engineering, Pune).

---

## 🌟 Highlights & Features

- **🎮 3D Interactive Forest Camera Walk**:
  - Immersive scroll-driven camera journey built using Three.js, `@react-three/fiber`, and `@react-three/drei`.
  - Procedural foliage generation (conifers, deciduous trees, bushes, and ground flora) placed along a mathematical spline (`ForestCurve.ts`).
  - Dynamic wind simulation, drifting leaves, wind streaks, flying birds, and an animated 3D Phoenix model (`GLTF`).
  - Seamless scroll choreography driven by **GSAP ScrollTrigger** and smooth momentum scrolling via **Lenis**.

- **🎨 Retro-Brutalist & Forest Aesthetic**:
  - Distinctive visual styling with bold neo-brutalist offsets, tactile borders, hard shadows, earthy forest palette (`#2e4742`, `#3d5f58`, `#f7f7f2`), and typography pairing (**Barlow Semi Condensed**, **Martian Mono**, and **Inter**).

- **📅 Event Timeline & Upcoming Events**:
  - Curated workshop tracks, keynote announcements, hackathons, and contribution sprints.
  - Interactive event detail modal (`PccoeModal`) with schedule breakdowns, location modes (Hybrid / In-Person / Online Stream), and RSVP links.

- **🏆 Contributor Leaderboard (`/leaderboard`)**:
  - Live contributor showcase tracking open-source pull requests, tiered rankings (Gold, Silver, Bronze), search filters, and contribution statistics.

- **📸 Community Gallery**:
  - Visual retrospective capturing previous hackathons, workshops, student gatherings, and community celebrations.

- **📬 Contact & Support API**:
  - Contact inquiry form powered by a dedicated Next.js serverless route (`/api/contact`) utilizing **Nodemailer** over SMTP to deliver messages directly to the organizing committee.

- **⚡ Performance & Next.js 16 Optimization**:
  - Enabled **React Compiler** for zero-cost reactive optimizations.
  - Responsive layout optimized across mobile, tablet, and ultra-wide displays.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router, Server & Client Components) |
| **Frontend Library** | [React 19](https://react.dev/) + React Compiler (`babel-plugin-react-compiler`) |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) |
| **3D & WebGL** | [Three.js](https://threejs.org/), [@react-three/fiber](https://r3f.docs.pmnd.rs/), [@react-three/drei](https://github.com/pmndrs/drei) |
| **Animation & Scroll** | [GSAP](https://gsap.com/) + ScrollTrigger, [Lenis](https://lenis.darkroom.engineering/) Smooth Scroll, [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) + `@tailwindcss/postcss` |
| **Icons & Typography** | [Lucide React](https://lucide.dev/), `next/font/google` (Barlow Semi Condensed, Martian Mono, Inter) |
| **Email Service** | [Nodemailer](https://nodemailer.com/) (SMTP) |

---

## 📁 Project Structure

```text
hacktoberfest26-website/
├── public/                     # Static assets
│   ├── models/                 # 3D models (GLTF Phoenix & textures)
│   ├── sponsors/               # Event & partner logos
│   ├── pccoe-acm-logo.png      # PCCoE ACM branding
│   └── ...
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/
│   │   │   └── contact/        # POST /api/contact endpoint (Nodemailer)
│   │   ├── coming-soon/        # Teaser page
│   │   ├── events/             # Events listing route
│   │   ├── leaderboard/        # Live Contributor Leaderboard route
│   │   ├── upcoming-events/    # Dedicated upcoming events view
│   │   ├── globals.css         # Tailwind v4 theme, fonts, and utilities
│   │   ├── layout.tsx          # Root HTML layout with SEO metadata
│   │   └── page.tsx            # Main entry point mounting ForestExperience
│   └── components/
│       ├── forest/             # Core interactive components & 3D forest scene
│       │   ├── ForestExperience.tsx   # Top-level experience wrapper & scroll driver
│       │   ├── ForestScene.tsx        # Three.js Canvas scene setup & render loop
│       │   ├── ForestCurve.ts         # Math spline defining camera path & waypoints
│       │   ├── Tree.tsx               # Instanced 3D tree geometries & shaders
│       │   ├── Phoenix.tsx            # Animated 3D Phoenix model component
│       │   ├── BushesAndFlora.tsx     # Instanced ground details & vegetation
│       │   ├── FallingLeaves.tsx      # Particle simulation for drifting foliage
│       │   ├── WindStreaks.tsx        # Ambient wind visualizers
│       │   ├── FlyingBirds.tsx        # Animated flock behavior
│       │   ├── Navbar.tsx             # Responsive navigation header
│       │   ├── AboutSection.tsx       # Hacktoberfest mission, rules & sponsors
│       │   ├── UpcomingEventsSection.tsx # Event highlights & modal triggers
│       │   ├── ScheduleSection.tsx    # Detailed itinerary & timeline
│       │   ├── GallerySection.tsx     # Photo retrospective
│       │   ├── LeaderboardSection.tsx # Contributor standings & PR stats
│       │   ├── ContactSection.tsx     # FAQ & Nodemailer contact form
│       │   ├── PccoeModal.tsx         # Accessible event detail modal
│       │   └── DecoElements.tsx       # Retro-brutalist SVGs & decorative badges
│       └── phase2/
│           └── Phase2App.tsx          # Extended phase modules
├── next.config.ts              # Next.js configuration (React compiler enabled)
├── package.json                # Dependencies and project scripts
├── tsconfig.json               # TypeScript configuration
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed on your machine:
- **Node.js**: `v20.x` or higher (Node 22 LTS recommended)
- **Package Manager**: `npm`, `pnpm`, or `yarn`

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/hacktoberfest26-website.git
cd hacktoberfest26-website
```

### 2. Install Dependencies

```bash
npm install
# or
pnpm install
# or
yarn install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory to enable the contact form via SMTP:

```env
# SMTP Mailer Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@example.com
SMTP_PASS=your-app-specific-password
```

> **Note:** If SMTP credentials are not configured, the website will still run locally, but submitting the contact form will return an error response from `/api/contact`.

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the website.

---

## 📜 Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server with hot-reloading at `http://localhost:3000` |
| `npm run build` | Compiles and builds the production-ready application |
| `npm run start` | Boots the optimized production server (run after `npm run build`) |
| `npm run lint` | Runs ESLint to check for code quality and lint issues |

---

## 🌲 3D Scene Architecture & Controls

The 3D experience is orchestrated along a parametric curve defined in [`src/components/forest/ForestCurve.ts`](file:///src/components/forest/ForestCurve.ts):

- **Scroll Interpolation**: Scrolling drives a normalized progress value (`progressRef` from `0.0` to `1.0`), which updates the camera's position and orientation along the curve using Catmull-Rom splines.
- **Checkpoints**:
  - `Hero` ($t \approx 0.0$ to $0.16$): Introduction to Hacktoberfest 2026 and PCCOE ACM.
  - `Values` ($t \approx 0.38$ to $0.60$): Core open-source ethos ("From Campus to Open Source").
  - `Sanctuary Clearing` ($t \approx 0.84$ to $1.0$): Transition gate into the full website sections.
- **Performance Optimizations**:
  - Trees, bushes, and flowers are rendered using Three.js **Instanced Meshes** (`@react-three/drei` `Instances`) to minimize draw calls.
  - Particle systems (leaves, wind streaks) leverage procedural math and reusable buffers.

---

## 👨‍💻 Author & Credits

Presented with ❤️ by the **PCCoE ACM Student Chapter**:
- **Organization**: PCCoE ACM Student Chapter
- **Institution**: Pimpri Chinchwad College of Engineering (PCCoE), Pune, India
- **Department**: Computer Engineering
- **Event**: Hacktoberfest 2026

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
