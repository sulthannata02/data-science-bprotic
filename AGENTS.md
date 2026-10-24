<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Impeccable Design System & Craft Rules (Mandatory)

Always follow the Impeccable design guidelines (from https://impeccable.style) on all UI/frontend work for this project:

1. **Craft Standards**:
   - High text contrast (>=4.5:1 for body, >=3:1 for headers).
   - Solid typographic hierarchy; no tacky AI gradient text on headers.
   - Clean elevation (1px subtle border or soft diffuse shadow, never double ghost cards or harsh 0-blur brutalism unless explicitly requested).
   - Generous whitespace, tight content grouping, and seamless responsive design.

2. **Prohibited AI Tells (Banned)**:
   - No gradient text on headings.
   - No thick side-tab borders (`border-left: 4px solid`) on alert boxes or cards.
   - No unnecessary kickers/eyebrows over titles.
   - No nested cards in cards or repetitive status-chip soup.

3. **Continuous Detection**:
   - Run `npx impeccable detect src` before finalizing UI updates to ensure 0 anti-patterns.
