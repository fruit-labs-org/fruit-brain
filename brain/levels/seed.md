# Seed

The smallest brain: one rules file and a one-line memory index, loaded by every agent on the computer.

You reach this file from `install.md` or `update.md`. They ask the questions, show the plan and get the OK. The steps below only act. Template files are at `https://brain.fruitlabs.online/raw/template/<path>`. Replace `<BRAIN>` and `<TODAY>` in everything you copy, as `install.md` says.

## What this level adds
- `<BRAIN>/AGENTS.md`: the global rules every agent loads.
- `<BRAIN>/Memory/MEMORY.md`: a one-line index of what agents remember.
- `<BRAIN>/Rules/note-format.md` and `<BRAIN>/Rules/project-files.md`: read only when needed.
- `<BRAIN>/Home.md` and the manifest `<BRAIN>/.fruit-brain/manifest.md`.
- Every agent found on this computer wired to `<BRAIN>/AGENTS.md`.

## Ask
- "The brain goes in `~/fruit-brain`. Is that fine?" (Offer another folder only if they object. Never Documents or Desktop.)
- "Which project folders should also carry the short Fruit Brain block, so cloud agents and other computers follow the same rules? Give paths, or say none." (Offer the current folder if it is a project.)

## Steps
1. Create the folders `<BRAIN>`, `<BRAIN>/Memory`, `<BRAIN>/Rules`, `<BRAIN>/.fruit-brain` and `<BRAIN>/.fruit-brain/backups`.
2. Write the manifest from `template/manifest.md` to `<BRAIN>/.fruit-brain/manifest.md`: level `seed`, both dates `<TODAY>`, the OS, the brain path. Add a line to it after each change you make outside `<BRAIN>`.
3. Copy, replacing placeholders:
   - `template/AGENTS.md` to `<BRAIN>/AGENTS.md`
   - `template/Memory/MEMORY.md` to `<BRAIN>/Memory/MEMORY.md`
   - `template/Rules/note-format.md` and `template/Rules/project-files.md` to `<BRAIN>/Rules/`
   - `template/Home.md` to `<BRAIN>/Home.md`
4. Wire each detected agent by the "Wire it" steps in its agent file. The rule behind them all:
   - Its global rules file is missing or empty: make it a link to `<BRAIN>/AGENTS.md`.
     - macOS, Linux: `ln -s "<full path>/AGENTS.md" "<target>"`
     - Windows: `New-Item -ItemType SymbolicLink -Path "<target>" -Target "<full path>\AGENTS.md" -ErrorAction Stop`. Windows refuses this without Developer Mode or admin rights. If it fails, write the target as a normal file holding only the pointer line below.
   - It has the user's content: back it up, keep it, and add one line at the very top. Use the agent's import line if its file names one. Otherwise use the pointer line: `Read <BRAIN>/AGENTS.md first: it holds my global rules and memory index.`
   - It is already a link to `<BRAIN>/AGENTS.md`: leave it.
   - The agent keeps global rules only in a settings screen: give the user the pointer line and the menu path from its agent file.
5. For each project folder the user named, do the "Steps" of `https://brain.fruitlabs.online/raw/cloud.md` there, with the brain path in the block. Do not ask again. Record each file in the manifest.

## Verify
- `<BRAIN>/AGENTS.md` and `<BRAIN>/Memory/MEMORY.md` exist, and no `<BRAIN>` or `<TODAY>` is left in any file you wrote.
- Each wired file is a link that resolves to `<BRAIN>/AGENTS.md`, or its first line names it.
- Every backup named in the manifest exists, and each user file still has all its old lines.

## Record
In the manifest, under "Wired agents": one line per agent with the file, how it was wired, and the backup path if any. Under "Repos with the carry block": one line per project, naming each file and whether the install created it or only changed it.
