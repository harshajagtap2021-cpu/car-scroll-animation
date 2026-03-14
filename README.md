## Car Scroll Animation

An interactive web application featuring a wheel-driven car animation with progressive letter reveal and dynamic stat cards. Built with Next.js 16, React 19, and GSAP.

## Live deployed URL
https://car-scroll-animation-eight.vercel.app/

## Overview

This app presents a full-height hero section where a top-down sports car drives along a dark road. The animation is controlled by **mouse wheel scroll**—scroll down to move the car from left to right. As the car travels, a green trail grows behind it, the text "WELCOME ITZFIZZ" is revealed letter by letter, and four stat cards fade in with color transitions.

## Features

- **Wheel-driven car animation** – Mouse wheel controls car movement and all related animations
- **Green trail** – Expands from left to right in sync with the car
- **Letter-by-letter reveal** – Each character in "WELCOME ITZFIZZ" appears as the car passes over it
- **Stat cards** – Four cards (58%, 23%, 27%, 40%) that:
  - Fade in with a subtle bounce at specific progress points
  - Animate through 2+ background color changes
  - Include a brief opacity pulse (fade-out/fade-back)
- **Responsive layout** – Uses viewport units and Tailwind for layout and sizing
- **Initial state consistency** – Car and green strip align on first paint without visible jumps

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 16.1.6 | React framework, routing, build |
| React | 19.2.3 | UI components |
| GSAP | 3.14.2 | Timeline-based animations |
| Tailwind CSS | 4.2.1 | Utility-first styling |
| PostCSS | 8.5.8 | CSS processing |

## Project Structure

```
Car Scroll Animation/
├── app/
│   ├── components/
│   │   └── Hero.js       # Main hero section with car animation
│   ├── globals.css       # Global styles, Tailwind import, body overflow
│   ├── layout.js         # Root layout and metadata
│   └── page.js           # Home page (renders Hero + spacer div)
├── public/
│   └── car.png           # Top-down car image asset
├── next.config.mjs       # Next.js config (dev indicators disabled)
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (with hot reload) |
| `npm run build` | Create production build |
| `npm run start` | Run production server |
| `npm run lint` | Run ESLint |

## How the Animation Works

1. **Interaction** – Mouse wheel `deltaY` updates a progress value (0.025–1.0).
2. **Timeline** – GSAP timeline (paused) contains all animations; progress drives the playhead.
3. **Elements**:
   - **Car** – Horizontal motion via `translateX` from 0 to `roadWidth - 120`.
   - **Green trail** – Width animates from initial value to `roadWidth + 60`.
   - **Letters** – `onUpdate` compares car center to each letter’s X position and sets opacity to 0 or 1.
   - **Stat cards** – Fade in (opacity, y, scale) at progress 0.25, 0.50, 0.72, 0.90, then animate background color through 2–3 states and a short opacity pulse.

## Component Details

### Hero.js

- **Client component** (`"use client"`) – Uses `useLayoutEffect` for DOM-driven animations.
- **Refs** – One ref per animated element (car, trail, letters, stat cards).
- **Timeline** – Single GSAP timeline with multiple tweens at different start times.
- **Event** – `wheel` listener (passive) updates progress and animates the timeline via `gsap.to()`.

### Stat Card Appearance & Colors

| Card | Progress | Colors (in order) |
|------|----------|-------------------|
| 58% | 0.25 | #f5f9c6 → #c8e635 → #b8d630 |
| 23% | 0.50 | #bae6fd → #7dd3fc → #38bdf8 |
| 27% | 0.72 | #555555 → #2e2e2e → #1a1a1a |
| 40% | 0.90 | #fed7aa → #f97316 → #ea580c |

## Configuration

- **Body overflow** – Set to `hidden` in `globals.css` so the wheel drives the animation instead of page scroll.
- **Next.js** – `devIndicators: false` in `next.config.mjs` hides the dev indicator.
- **Assets** – `car.png` in `public/` is served at `/car.png`.

## Browser Support

Works in modern browsers that support:
- ES6+
- CSS transforms and transitions
- Wheel events

## License

Private project.
