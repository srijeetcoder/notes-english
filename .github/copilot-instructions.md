# Copilot instructions (minimal fallback)

When editing this site, follow these rules:

- Goal: Implement an aesthetic, dark-themed site with one page per unit.
- Structure: Create `units/` for per-unit pages and `assets/styles/` for CSS.
- CSS: Use CSS variables for color tokens and `prefers-color-scheme` for dark defaults.
- Minimal JS: Only include small scripts for nav or theme toggle; avoid heavy frameworks.
- Non-destructive: Do not delete `notes.html` or user content unless explicitly requested.
- Commits: Use small, focused changes and explain UI decisions in the PR body.

Example quick task an agent can do:
- "Create `assets/styles/dark.css`, add `units/unit-1.html` that copies relevant content from `notes.html`, and add a top nav linking unit pages."

If you need more context, ask: "Keep original content or refactor/copy-edit?"
