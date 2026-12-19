# Fruit Brain

Fruit Brain gives every AI coding agent on your computer one shared brain. You paste one prompt. Your agent sets up a folder with global rules, a one-line memory index, maps of your projects and a little upkeep. Every agent you use reads the same files.

It is all plain Markdown. You can read and edit every file.

## Levels
Each level includes the one before it.

- Seed: a global `AGENTS.md`, a one-line memory index, note and project rules, a home note. Every agent found on your computer is wired to it. A short rules block can go into the projects you pick, for cloud agents.
- Tree: adds a profile and machine notes from a few questions, a map of your projects, a playbook index, an inbox, and local git history.
- Forest: adds a weekly review, a backup rule, suggestions, an optional private backup repo, optional Obsidian use and optional Fruit Skills.

## Install
1. Go to https://brain.fruitlabs.online.
2. Pick a level.
3. Copy the prompt and paste it into your agent.

The default prompt:

```
Set up Fruit Brain on this computer.
Read https://brain.fruitlabs.online/raw/install.md and follow it exactly.
Level: tree. Fruit Skills: no.
Show me every file you will create or change and wait for my OK before writing anything.
```

Your agent shows the full list of files first and waits for your OK.

## What it changes on your machine
- Creates a brain folder, by default `~/fruit-brain` (Windows: `%USERPROFILE%\fruit-brain`).
- Links each agent's global rules file to `<brain>/AGENTS.md`, or adds one line at the top of your existing file.
- Copies every file it changes to `<brain>/.fruit-brain/backups/` first.
- Records everything in `<brain>/.fruit-brain/manifest.md`.
- Never deletes or overwrites your existing rules.

## Undo
Paste this into your agent:

```
Remove Fruit Brain from this computer.
Read https://brain.fruitlabs.online/raw/uninstall.md and follow it exactly.
Show me what you will restore and remove, and wait for my OK.
```

It restores your backups and removes the links and lines it added. It asks separately before deleting the brain folder, and keeps it by default.

## Update
Paste this into your agent. Your notes are never touched.

```
Update Fruit Brain on this computer.
Read https://brain.fruitlabs.online/raw/update.md and follow it exactly.
Show me what will change and wait for my OK.
```

## Cloud agents
Cloud agents cannot see your computer. They follow a small block in your repo's `AGENTS.md` instead. `brain/cloud.md` installs just that block, for people who only use cloud agents.

## Fruit Skills (optional)
Fruit Skills are ready-made skills for your agent. Choose them in the install prompt. See https://skills.fruitlabs.online.

## Privacy
All plain Markdown, no scripts, nothing leaves your computer unless you choose a backup.

## Supported agents
See `brain/agents/`. One file per agent says where its global rules live and how it is wired.

## Status
Version 1.0.0, 2026-12-19.

- Install was run end to end by an agent following these files, in a throwaway home folder, on macOS (Forest), Windows (Tree) and Ubuntu Linux (Tree). An install then uninstall round trip was run on macOS: every user file came back byte for byte, and only the project `MEMORY.md` was kept, on purpose.
- Not yet run: each agent actually loading the brain on Windows and Linux, and the Windows fallback when a link is refused (the test PC allowed links). Treat Windows and Linux as beta.
- Each file in `brain/agents/` says whether the vendor's documents confirm its paths (`verified`) or part is unconfirmed (`caveat`).

## License
MIT. By Fruit Labs (https://fruitlabs.online).
