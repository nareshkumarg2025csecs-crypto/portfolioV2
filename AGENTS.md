# Agent rules
- Read docs/BRIEF.md before any work. Follow docs/STEPS.md, one step per request, then stop for approval.
- Content comes only from src/data. Never invent projects, links, stats or certificates. Hide a link if it is empty.
- TypeScript strict. Small components in components/layout, components/sections, components/effects.
- Every animation needs a prefers-reduced-motion fallback and must clean up on unmount.
- Check 360px, 768px and 1440px widths, keyboard focus and a production build before saying a step is done.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
