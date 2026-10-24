# Impeccable Design System & Craft Rules

Always apply the Impeccable design system (`https://impeccable.style`) when creating or modifying any user interface, component, page, or style.

## Core Directives

1. **Craft Floor & Quality Bar**:
   - Contrast: Body text >= 4.5:1, large headings >= 3:1.
   - Typography: Clean scale, tight tracking (-0.02em to -0.03em on headings). Never use system fallback fonts as display voice.
   - Spacing & Rhythm: Generous outer breathing room, tight logical groupings, more space above headings than below.
   - Elevation: Declare elevation once per surface (either a crisp 1px border or a soft diffuse shadow, never double ghost cards).

2. **Absolute Anti-Pattern Bans (No AI Slop)**:
   - **No gradient text**: Emphasis must come from typography scale, weight, or solid color.
   - **No side-tab borders**: Never use `border-left: 4px solid` or similar thick colored borders on cards, callouts, or alerts. Use subtle tints with clean 1px borders.
   - **No kickers/eyebrows**: Avoid tiny generic category labels above headings. Let headings speak for themselves.
   - **No lazy cards**: Avoid monotonous grids of identical icon-plus-heading-plus-text cards, and NEVER nest cards inside cards.
   - **No fake metrics**: Avoid decorative badges, sparklines, or status chips without real utility.

3. **Validation**:
   - Run `npx impeccable detect [src/path]` after UI modifications to verify zero anti-pattern regressions.
   - Ensure full responsiveness across mobile (<768px), tablet (<1024px), and desktop (>1024px).
   - Theme browser surfaces: text selection (`::selection`), scrollbars, and focus outlines.
