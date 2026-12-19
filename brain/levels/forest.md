# Forest

Tree plus upkeep: a weekly review you approve, and an optional private backup.

You reach this file from `install.md` or `update.md`. They ask the questions, show the plan and get the OK. Do the Seed and Tree steps first unless the manifest shows they are done. Template files are at `https://brain.fruitlabs.online/raw/template/<path>`.

## What this level adds
- `Rules/review.md`, `Rules/backup.md` and `Suggestions.md`.
- An "Upkeep" section in `<BRAIN>/AGENTS.md`: agents tell you when a weekly review is due and run it when you say ok.
- Optional: a private git remote for backup.
- Optional: the brain repo named in the project blocks, so cloud agents with access can read it.

## Ask
All optional.
- "Do you want a private backup? Create an empty private repository and give me its URL, or say no. I will refuse a public one."
- "If yes: should the project blocks name that repository, so cloud agents you give access to can read your brain?"
- "Do you use Obsidian? If so, open the brain folder as a vault yourself. Nothing is installed."

## Steps
1. Back up `<BRAIN>/AGENTS.md` to `<BRAIN>/.fruit-brain/backups/AGENTS.md-tree`. Append `template/rules-forest.md` to it. In the comment on its second line change `level: tree` to `level: forest`.
2. Copy `template/Rules/review.md` and `template/Rules/backup.md` to `<BRAIN>/Rules/`, and `template/Suggestions.md` to `<BRAIN>/Suggestions.md`.
3. Make sure the first line of `Memory/MEMORY.md` is `Last review: <TODAY>`.
4. If the user gave a remote URL: confirm the repository is private (`gh repo view <owner>/<repo> --json visibility` if `gh` is installed, otherwise ask the user to confirm it). If it is public, or you cannot tell and the user does not confirm, do not add it and say why. If private and git history is on, run `git remote add origin <url>` in `<BRAIN>`. Do not push now: the first push happens when the user says "sync the brain", by `Rules/backup.md`, which checks for secrets first.
5. If the user wants the brain repository named in the project blocks: in each file listed in the manifest under "Repos with the carry block", add one line just before the `fruit-brain:end` marker: `- The brain is the private repository <url>. If you can read it, read its AGENTS.md and Memory/MEMORY.md first.` Change nothing outside the markers.
6. Set `level: forest` in the manifest.
7. Tell the user: the first review is due in 7 days; "sync the brain" backs it up; Obsidian, if they use it, opens `<BRAIN>` as a vault.

## Verify
- The "Upkeep" section appears once in `<BRAIN>/AGENTS.md`.
- `Rules/review.md`, `Rules/backup.md` and `Suggestions.md` exist.
- If a remote was added, `git remote -v` shows it and the repository is private.

## Record
In the manifest: `level: forest`; the backup `AGENTS.md-tree`; under "Extras" the backup remote (or "none") and Obsidian yes or no.
