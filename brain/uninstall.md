# Uninstall Fruit Brain

This removes what the install added outside the brain folder, using the manifest. Your notes stay unless you say otherwise.

## Rules
- Plan once, get one OK, then act. Change nothing before the OK.
- Remove only what the manifest says the install added. Keep every line the user wrote, including edits made since.
- Never restore a backup over a file the user has edited since the install. Remove the added line instead.

## Steps
1. Find the brain. Default `~/fruit-brain` (Windows: `%USERPROFILE%\fruit-brain`). Read `<BRAIN>/.fruit-brain/manifest.md`. If it is missing, ask the user where the brain is. Wherever the manifest writes a path with `~`, expand it to the home folder before comparing links. No manifest anywhere: stop and say you cannot undo safely without it.
2. From the manifest, work out the undo for each entry:
   - **Wired agent, link:** if the file is still a link to `<BRAIN>/AGENTS.md`, remove the link. The file did not exist before, so nothing replaces it.
   - **Wired agent, import line or pointer line:** remove only the line that names `<BRAIN>/AGENTS.md`. If the rest of the file equals the backup, you are done. If the user changed that line, show it and ask.
   - **Wired agent, pointer file:** if it still holds only the pointer line, delete it.
   - **Pasted by the user in a settings screen:** tell them which line to delete and where.
   - **Project with the carry block:** remove everything from the `fruit-brain:start` line to the `fruit-brain:end` line, both included. If `AGENTS.md` is then empty and the manifest says the install created it, delete it. If the install created a `CLAUDE.md` that still holds only `@AGENTS.md`, delete it. Leave `MEMORY.md` alone: it may hold work and lines under `## For the brain` that were never filed.
   - **Fruit Skills:** list the domains from the manifest. Default: keep.
   - **Backup remote:** not touched. Say so.
3. Ask once, in one message:
   - "Remove the Fruit Skills listed above?" (only if any; default keep)
   - "Delete the brain folder `<BRAIN>` with all your notes? This cannot be undone." (default keep)
4. Show the full plan: every file to change or delete, and what stays. Wait for a clear OK.
5. Do it. Delete `<BRAIN>` only on a clear yes. If you keep it, leave `.fruit-brain/` inside so the backups survive.
6. Verify:
   - no agent's global rules file is a link to, or names, `<BRAIN>/AGENTS.md`
   - no project in the manifest still has a `fruit-brain:start` line
   - every user file has all the lines it had before the install
7. Report a plain list: what was removed, what was restored to its earlier state, what was kept (the brain folder, any `MEMORY.md`, any backup remote), and anything the user must do by hand.
