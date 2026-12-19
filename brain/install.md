# Install Fruit Brain

Follow these steps in order. You do the work with your own file and shell tools. There is nothing to download and run.

Files come from `https://brain.fruitlabs.online/raw/<path>`. If you cannot fetch URLs, say so and ask the user to paste the file, or to clone https://github.com/fruit-labs-org/fruit-brain and read `brain/<path>` there.

## Rules for every step
- Ask once, plan once, get one OK. Write nothing before the OK.
- Before changing an existing file, copy it to `<BRAIN>/.fruit-brain/backups/` and record it in the manifest.
- Never delete or overwrite the user's own rules or notes. Add to them. If a file you would create already exists, keep theirs and say so.
- Nothing leaves this computer unless the user chose a backup remote. Never store secrets. Never open `.env` or key files.
- Write every file as UTF-8 without a BOM, with LF line endings. In PowerShell 5.1 use `[IO.File]::WriteAllText($path, $text, (New-Object Text.UTF8Encoding $false))`, not `Set-Content`. Read files back with `Get-Content -Raw -Encoding UTF8`: without it PowerShell shows correct UTF-8 text as garbage, and the file does not need fixing.

## Placeholders
- `<BRAIN>` is the brain folder. Replace it in every template and every instruction line you copy, including the pointer line in agent files.
  - macOS and Linux, brain inside the home folder: write it with `~`, for example `~/fruit-brain`. It is shorter and still correct if the home folder moves.
  - Windows: write the full path with forward slashes, for example `C:/Users/name/fruit-brain`. Use backslashes only inside PowerShell commands.
  - In shell commands (`ln -s`, `New-Item`) always use the full real path in the system's own form, so backslashes on Windows. Agent files write this as `<full brain path>`.
- `<TODAY>` is today's date as YYYY-MM-DD.

## Steps
1. Read the user's prompt. Level: `seed`, `tree` or `forest` (default `seed`). Fruit Skills: yes or no (default no).
2. If you cannot see the user's own computer (you run in a cloud sandbox on a clone of one repository), stop here and follow `https://brain.fruitlabs.online/raw/cloud.md` instead.
3. Detect the OS (macOS, Windows or Linux) and the home folder.
4. Choose the brain folder. Default: `~/fruit-brain` (Windows: `%USERPROFILE%\fruit-brain`). Never Documents or Desktop: macOS blocks background access there and Windows may move them to OneDrive.
   - `<BRAIN>/.fruit-brain/manifest.md` exists: a brain is installed. Stop and follow `https://brain.fruitlabs.online/raw/update.md`.
   - `<BRAIN>` exists without a manifest: ask the user for another folder.
5. Detect agents. Fetch `https://brain.fruitlabs.online/raw/agents/INDEX.md`. For each local agent in it, use its detect hint. For each agent you find, fetch its file and read "Wire it". Check whether its global rules file exists, is empty, has content, or is already a link.
6. Fetch the level files you need: always `levels/seed.md`; also `levels/tree.md` for tree or forest; also `levels/forest.md` for forest. Each has an "Ask" section.
7. Ask once. Put every question from those "Ask" sections in one message. Say each can be skipped. Do not ask anything else.
8. Plan once. Show one list of everything you will do:
   - every file and folder to create under `<BRAIN>`
   - every file outside `<BRAIN>`, marked "new", "link" or "existing: backed up, one line added"
   - any folder you will only read
   Wait for a clear OK.
9. Do the "Steps" section of each level file, in order: seed, then tree, then forest. They contain no questions and no waiting: the OK in step 8 covers them. Keep the manifest current as you go.
10. Fruit Skills, only if the user chose yes. Read https://skills.fruitlabs.online/llms.txt. Suggest only the domains that match the user's work, let them pick, and follow that site's install instructions. Record the domains in the manifest under "Extras".
11. Verify. Do every check in the "Verify" section of each level file you ran. Fix what fails, or say plainly what failed.
12. Report, as a plain list:
    - what you created, with paths
    - which agents you wired and how (link, import line, pointer line, pointer file, or a line for the user to paste)
    - the always-loaded size: characters in `<BRAIN>/AGENTS.md` plus `<BRAIN>/Memory/MEMORY.md`
    - anything the user still has to do
    - how to undo, with this exact prompt: `Remove Fruit Brain from this computer. Read https://brain.fruitlabs.online/raw/uninstall.md and follow it exactly. Show me what you will restore and remove, and wait for my OK.`
