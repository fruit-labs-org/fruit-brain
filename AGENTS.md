# Fruit Brain (repo facts and product contract)

Fruit Brain is an open-source Fruit Labs product: a person copies one prompt into their AI coding agent, and the agent sets up a local "brain" (global rules, a one-line memory index, maps and upkeep) that every agent on the computer shares. Site: https://brain.fruitlabs.online. Public repo: `fruit-labs-org/fruit-brain`.

## Hard rules for this repo
- The product is Markdown only (`brain/`). No scripts for the user to download or run. The user's agent reads the instructions and does each step with its own tools, which is what makes it work on macOS, Windows and Linux.
- Only dependencies: Cloudflare (static hosting) and the public GitHub repo. The site is a zero-dependency Node build, like Fruit Skills.
- English only. No personal data, client names, emails, prices or secrets anywhere.
- Never claim something untested. Platform or agent support that has not been tested is labelled "beta".
- Plain words, short sentences, no filler. Every instruction file is a numbered checklist an agent can follow without guessing.
- Commits use the ms-vishwanath identity and carry no Claude attribution (org preference). Don't commit, push or deploy unless asked. Show the site locally before any deploy.

## Layout
- `brain/install.md`, `update.md`, `uninstall.md`, `cloud.md`: entry points the copied prompts point to.
- `brain/levels/seed.md`, `tree.md`, `forest.md`: what each level adds. Levels are cumulative.
- `brain/agents/<agent>.md`: one file per agent: where its global rules live on each OS and how to wire it.
- `brain/template/`: the files copied into the user's brain.
- `site/`: static site. `node site/build.mjs` writes `site/dist`; `node site/serve.mjs` previews it. Every file under `brain/` is also published raw at `/raw/<path>`.
- `CHANGELOG.md`: the only source for `/changelog/` and `/changelog.json`, both written by the build. Headings: `## 1.0.0 (YYYY-MM-DD)` or `## Website YYYY-MM-DD`.

## Product contract (every instruction file must agree with this)

**Placeholders.** `<BRAIN>` is the brain folder, default `~/fruit-brain` (Windows: `%USERPROFILE%\fruit-brain`). Never default to Documents or Desktop: macOS blocks background access there and Windows may redirect them to OneDrive. `<TODAY>` is today's date as YYYY-MM-DD. When a file is copied from `brain/template/`, replace both placeholders. Inside written files the brain path is `~/fruit-brain` style on macOS and Linux and a full forward-slash path on Windows; shell commands use the full real path. Files are written as UTF-8 without a BOM, with LF endings.

**Safety, in every entry point.**
1. Before writing anything, show the user the full list of files to create or change and wait for their OK.
2. Before changing any existing file, copy it to `<BRAIN>/.fruit-brain/backups/` and record it in the manifest.
3. Never delete or overwrite the user's existing rules: add to them.
4. Nothing leaves the computer unless the user chose a backup remote. Never store secrets.
5. Record everything done outside `<BRAIN>` in `<BRAIN>/.fruit-brain/manifest.md` (from `template/manifest.md`), so uninstall can undo it exactly.

**Levels.**
**One ask, one plan, one OK.** `install.md` is the only orchestrator: it collects the "Ask" section of each chosen level, asks once, shows one plan, gets one OK, then runs each level's "Steps", which never ask or wait. `cloud.md` works on its own (with its own ask) or is called from a level (no ask).

- **Seed**: `<BRAIN>/AGENTS.md` (from `template/AGENTS.md`), `Memory/MEMORY.md`, `Rules/note-format.md`, `Rules/project-files.md`, `Home.md`, the manifest, and every detected local agent wired to `<BRAIN>/AGENTS.md`. Asks which project folders should get the carry block.
- **Tree** = Seed plus: append `template/rules-tree.md` to `<BRAIN>/AGENTS.md`; `Memory/profile.md` and `Memory/machines.md` (written from at most 6 short questions, only facts the user gives); `Projects/INDEX.md` (scan a folder the user names, one line per project, read-only, never open `.env` or key files); `Playbooks/INDEX.md`; `Inbox.md`; `git init` in `<BRAIN>` with `template/gitignore.txt` as `.gitignore` for local history.
- **Forest** = Tree plus: append `template/rules-forest.md`; `Rules/review.md`, `Rules/backup.md`, `Suggestions.md`; optional private backup remote (the user creates or approves the private repo; refuse a public one); optional Obsidian (open `<BRAIN>` as a vault, nothing to install from here); optional line in the carry block naming the brain repo so cloud agents with access can read it. Fruit Skills is chosen in the prompt and handled by `install.md` at any level.

**Wiring a local agent** (details per agent in `brain/agents/`). Goal: the agent loads `<BRAIN>/AGENTS.md` at the start of every session.
- The agent's global rules file does not exist: on macOS and Linux make it a symlink to `<BRAIN>/AGENTS.md`. On Windows try a symlink; if that needs rights the user lacks, write a pointer file instead.
- The file exists with the user's own content: back it up, keep it, and add one line at the top. For agents with an import syntax (Claude Code: `@<BRAIN>/AGENTS.md`) use the import. Otherwise add the pointer line: `Read <BRAIN>/AGENTS.md first: it holds my global rules and memory index.`
- Agents whose global rules live only in a settings screen (no file): give the user the pointer line to paste and say where.

**Cloud agents** cannot see the user's computer; they work from a repo. They are covered by the carry block (`template/carry-block.md`) placed in the repo's `AGENTS.md`, between its `fruit-brain:start` and `fruit-brain:end` markers. The block holds the core rules inline, tells a local agent to load the brain, and tells a cloud agent to write lasting facts under `## For the brain` in the repo's `MEMORY.md`, which a local agent files later. `brain/cloud.md` installs just this, for people working only in cloud agents. The user commits the change themselves.

**Fruit Skills (optional).** Ask once. If yes, read https://skills.fruitlabs.online/llms.txt, suggest only the domains that match the user's work, and follow that site's install instructions. Record the domains in the manifest.

**Update** compares the manifest version and level with the repo's, shows what will change, never touches the user's notes, and can move a brain up a level. **Uninstall** reads the manifest, restores every backup, removes the wiring and carry blocks, and asks separately before deleting `<BRAIN>` itself (default: keep it).

**Verify, at the end of every install.** Each wired file resolves to or points at `<BRAIN>/AGENTS.md`; the index exists; report the always-loaded size (characters in `AGENTS.md` plus `Memory/MEMORY.md`); print how to undo.
