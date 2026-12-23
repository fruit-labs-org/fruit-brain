# Project memory
_Last updated: 2026-12-23 by Claude_

## Current goal
v1.0.0 is launched at https://brain.fruitlabs.online. Keep it accurate and tested.

## In progress
- Nothing.

## Next steps
1. Run the install prompt for real from the live URL in Claude Code and Codex.
2. Test the Windows pointer-file fallback on a PC without Developer Mode.

## Decisions
- 2026-12-19: Open source, all platforms, name "Fruit Brain", three levels (Seed, Tree, Forest), optional Fruit Skills.
- 2026-12-19: Markdown only, no scripts: the user's agent performs each step. Dependencies: Cloudflare and the public GitHub repo only.
- 2026-12-19: Default brain folder is `~/fruit-brain`, not Documents: macOS blocks background jobs there (found while building the user's own brain).
- 2026-12-19: Cloud agents are covered by a carry block in each repo's AGENTS.md plus a "For the brain" outbox in MEMORY.md.
- 2026-12-19: `install.md` is the only orchestrator (one ask, one plan, one OK); level files hold Ask / Steps / Verify / Record. Chosen after the first test round, where agents hit duplicated questions and plans.
- 2026-12-19: Product files are ASCII-only and written as UTF-8 without BOM with LF: PowerShell 5.1 showed UTF-8 punctuation as garbage.
- 2026-12-19: Install tests ran in throwaway homes on macOS, a Windows PC and an Ubuntu container, all removed afterwards.
- 2026-12-19: The site was written by hand from the Fruit Skills site parts (`lib/markdown.mjs`, `tokens.css`, `style.css`, `serve.mjs`); the site-building subagent stalled and was stopped.

## Open questions
- None.

## Log
- 2026-12-23: Website fix pass (prompt picker, Windows paths, phone layout, analytics CSP). Added `/changelog/` and `/changelog.json`, both built from CHANGELOG.md. Commit ec53630, pushed and deployed (Worker version 1b627a77), checked live.
- 2026-12-19: Repo scaffold, product contract, template, levels, 18 agent files (11 local, 7 cloud), install/update/uninstall/cloud written.
- 2026-12-19: Install tested in throwaway homes: macOS (Forest), Windows (Seed, then Tree), Ubuntu container (Tree). Two rounds; second round after the rewrite found only small issues, since fixed.
- 2026-12-19: Install then uninstall round trip on macOS (Seed plus one project block): tree and checksums identical to the original, except the project MEMORY.md, kept on purpose.
- 2026-12-19: After the user's review notes: hero is now a neural-brain SVG wired to agent chips (`site/lib/art.mjs`), "What it changes" is a diagram plus five icon rows, new "Small by design" rings section, cloud section is a three-card flow, level tiles have icons. Size-hint rule added to `note-format.md`, `rules-tree.md` and `review.md` (not re-tested by an install run).
- 2026-12-19: Site built (43 pages, raw files, llms.txt), previewed locally on port 4330. Fruit Labs site updated locally with a fourth tree and `#brain` section.
- 2026-12-19: Hero redesigned: fruit-coloured brain with labelled lobes, "you say it once" on the left, agents on the right. Replaces the neural drawing. All page art redrawn in `site/lib/art.mjs` (level scenes, laptop, cut fruit, cloud flow).
- 2026-12-19: v1.0.0 committed, public repo `fruit-labs-org/fruit-brain` created, site deployed.
