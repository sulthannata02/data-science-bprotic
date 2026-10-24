---
name: BPROTIC Data Science Learning Portal
description: Modern, high-craft curriculum portal for BPROTIC Data Science, ML & AI
colors:
  bg-primary: "#0b0f17"
  bg-surface: "#111827"
  bg-elevated: "#1e293b"
  text-primary: "#f8fafc"
  text-secondary: "#94a3b8"
  primary: "#38bdf8"
  primary-glow: "#0284c7"
  primary-sky: "#0ea5e9"
  accent-ml: "#818cf8"
  accent-ml-purple: "#8b5cf6"
  accent-ml-deep: "#7c3aed"
  accent-ml-light: "#a855f7"
  accent-ai: "#ec4899"
  accent-ai-pink: "#db2777"
  accent-ai-rose: "#f43f5e"
  success: "#10b981"
  warning: "#f59e0b"
  danger: "#ef4444"
  border-subtle: "rgba(255, 255, 255, 0.08)"
typography:
  display:
    fontFamily: "var(--font-sans), system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2rem, 5vw, 3.4rem)"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  h2:
    fontFamily: "var(--font-sans), system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.5rem, 3vw, 2.2rem)"
    fontWeight: 700
  h3:
    fontFamily: "var(--font-sans), system-ui, -apple-system, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 600
  body:
    fontFamily: "var(--font-sans), system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  body-sm:
    fontFamily: "var(--font-sans), system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
  caption:
    fontFamily: "var(--font-sans), system-ui, -apple-system, sans-serif"
    fontSize: "0.75rem"
  micro:
    fontFamily: "var(--font-sans), system-ui, -apple-system, sans-serif"
    fontSize: "0.65rem"
  code:
    fontFamily: "var(--font-mono), 'JetBrains Mono', 'Fira Code', monospace"
    fontSize: "0.9rem"
    lineHeight: 1.6
rounded:
  xs: "4px"
  sm: "6px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.bg-primary}"
    rounded: "{rounded.md}"
    padding: "10px 20px"
---

# Design System

## Overview

The BPROTIC Data Science portal combines an academic learning environment with an engineering workbench. The aesthetic is modern, restrained, and purposeful—prioritizing content legibility, code readability, and interactive learning checkpoints without generic AI clichés.

## Colors

- **Surface Palette**: Deep dark background (`#0b0f17`) with slate card surfaces (`#111827`) and elevated borders (`rgba(255, 255, 255, 0.08)`).
- **Light Theme**: Pristine white and cool gray surfaces (`#f8fafc`, `#ffffff`) with slate contrast borders.
- **Pillar Accents**:
  - Divisi Data (P1-P3): Sky Cyan (`#38bdf8`)
  - Divisi Machine Learning (P4-P6): Indigo (`#818cf8`)
  - Divisi AI (P7-P9): Rose / Violet (`#ec4899` / `#c084fc`)

## Typography

- **Headings**: Clean, high-weight sans-serif with tight tracking (`-0.02em`). No tacky gradient text fills—emphasis is created purely through scale, weight, and solid brand accents.
- **Body**: Highly legible slate tones with strict contrast ratios (>= 4.5:1).
- **Code**: Monospaced font (`JetBrains Mono` / system monospace) with dedicated dark syntax containers.

## Layout

- Responsive multi-column layout with 1200px max container width.
- Dynamic **Meeting Switcher Ribbon** providing one-tap access to all 9 meetings across 3 phases.
- Sticky navigation bar with blur backdrop, clear active path indication, and single-click theme switcher.

## Elevation & Depth

- Single elevation rule: Use 1px subtle borders (`rgba(255,255,255,0.08)`) with minimal soft shadow blur (`box-shadow: 0 4px 20px -2px rgba(0,0,0,0.3)`).
- No hard, zero-blur brutalist shadows or decorative halos.

## Shapes

- Rounded rectangles with 12px-16px radius for content cards.
- Pills (`radius-full`) exclusively reserved for status badges, tags, and meeting switcher tabs.

## Components

- **Meeting Viewer Ribbon**: Horizontal scrolling pill bar indicating completion status, phase badge, and active state.
- **Code Block**: Mac-style window controls, syntax highlight, copy-to-clipboard button with visual feedback, and simulated terminal outputs.
- **Quiz Checkpoint**: Radio option cards with immediate interactive feedback, explanations, and score persistence.
- **Alert / Callout Boxes**: Subtle translucent background tints with clean 1px borders, omitting outdated thick side-tab borders.

## Do's and Don'ts

### Do:
- Keep text contrast above 4.5:1 for body and 3:1 for large display elements.
- Use solid colors for heading emphasis.
- Provide real interactive feedback on clicks and copies.
- Check responsive behavior at mobile (<768px), tablet (<1024px), and desktop.

### Don't:
- Don't use gradient text on headings.
- Don't use thick colored side-tab borders (`border-left: 4px solid`) on cards or alerts.
- Don't clutter the UI with decorative emojis or nested cards within cards.
- Don't duplicate controls (such as multiple theme switchers).
