# Update Fruit Brain

Files come from `https://brain.fruitlabs.online/raw/<path>`. If you cannot fetch URLs, say so and ask the user to paste the file.

1. Safety. Before writing anything, show the user every file you will change and wait for their OK. Copy each existing file to `<BRAIN>/.fruit-brain/backups/` before you change it, and record it in the manifest. Never delete the user's content. Never store secrets.
2. Find the brain. Default `~/fruit-brain` (Windows: `%USERPROFILE%\fruit-brain`). If `<BRAIN>/.fruit-brain/manifest.md` is not there, ask the user where the brain is. Still no manifest: stop. Tell them to follow `https://brain.fruitlabs.online/raw/install.md`.
3. Read the manifest: version, level, wired agents, repos, extras.
4. Fetch `https://brain.fruitlabs.online/raw/version.json`. Read its `version` field. If it equals the manifest version, say the brain is current and go to step 8 only.
5. Never touch the user's notes: everything in `Memory/`, `Projects/`, `Playbooks/`, and `Inbox.md`. Never touch `Suggestions.md` either.
6. Work out what will change. For your level, fetch the files from `https://brain.fruitlabs.online/raw/levels/` and `template/`.
   - `<BRAIN>/AGENTS.md`: refresh only the sections the product wrote (the base rules, plus `rules-tree.md` or `rules-forest.md` if your level has them). Replace the placeholders. Keep every line the user added, in place. Update the version in the comment on line 2.
   - Product files the user does not edit (`Rules/`, `Home.md`): replace with the new copy only if the user has not changed them. If they have, show the difference and ask.
   - Carry blocks in repos listed in the manifest: replace the text between `fruit-brain:start` and `fruit-brain:end` only.
7. Wire new agents. Fetch `https://brain.fruitlabs.online/raw/agents/INDEX.md`. List agents on this computer that are not in the manifest. Wire each by its agent file, as in `levels/seed.md`.
8. Offer a level up. Say what the next level adds: Tree adds maps, a profile and local history. Forest adds a weekly review and optional backup. If the user says yes, fetch that level's file from `https://brain.fruitlabs.online/raw/levels/`, ask its "Ask" questions in one message, and add its changes to the plan in step 9. Do its "Steps" only after the OK. The placeholder and file-writing rules are in `https://brain.fruitlabs.online/raw/install.md`.
9. Show the full plan: every file to change, with what changes. Wait for OK. Then do it.
10. Update the manifest: `version`, `level`, `updated` as `<TODAY>`, new wired agents, new backups.
11. Verify as the install does: wired files point at `<BRAIN>/AGENTS.md`, no placeholder is left, backups exist. Report old and new version, what changed, and the new always-loaded size in characters (`AGENTS.md` plus `Memory/MEMORY.md`).
