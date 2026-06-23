# AGENTS.md — Agent instructions for this workspace

Purpose
- Help AI coding agents implement UI changes for a small static website quickly and safely.

Project snapshot
- Single-page HTML currently: `notes.html` (root).
- User request: Make the website aesthetic, make each unit a separate page, and use a dark theme.

High-level goals for agents
- Create a responsive, accessible dark theme using CSS variables (prefer `prefers-color-scheme` support).
- Split content into per-unit pages under `units/` (e.g., `units/unit-1.html`).
- Add a shared `assets/styles/dark.css` (and `assets/styles/base.css` if needed) and a small global header/footer include pattern.
- Preserve existing textual content in `notes.html` unless the user asks to rewrite copy.

Conventions and constraints
- Minimal, focused commits: use messages like "feat(ui): split units into pages + dark theme".
- File locations: put unit pages in `units/`; global styles in `assets/styles/`; images in `assets/img/`.
- Prefer semantic HTML and mobile-first responsive CSS.
- Keep JS minimal; prefer progressive enhancement and no build step.
- Ensure 4.5:1 contrast ratio for normal text and 3:1 for large text.

What to include in a change PR
- Short description of UX change and list of files created/modified.
- Visual screenshots (optional) and simple manual test steps (open `index.html` or `units/unit-1.html`).

If you need clarification
- Ask the user whether to keep all content from `notes.html` as-is or to reorganize/copy-edit it.

Next suggestions (optional enhancements)
- Add a tiny site nav component and a CSS variables theme toggle.
- Provide one example unit page as template and leave the rest for the author.

---
Last-updated: 2026-06-23
