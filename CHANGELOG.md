# Changelog

## Website 2026-12-23
- The setup prompt now always matches the options you see. Before, going back to the page could show Seed while the prompt still said Tree.
- Documentation pages show Windows paths with every backslash. Before, `%USERPROFILE%\.codex` appeared without it.
- Documentation pages keep a closing instruction, such as "Wait for a clear OK", on its own line instead of joining it to the list above.
- Small phones: the agent names in the top picture and long links and file paths in the docs no longer run off the screen.
- The heading of the prompt box has the right size and lines up with its Copy button.
- The docs list shows levels in order (Seed, Tree, Forest) and agents by name.
- The Forest card no longer suggests that Fruit Skills need that level: you can add them at any level.
- The note under the cloud agent prompt now also mentions `MEMORY.md` and `CLAUDE.md`. Before, it said only `AGENTS.md` changes.
- The phone browser bar follows the light and dark button, and Escape in the menu returns you to the menu button.
- Without JavaScript the menu links are visible and buttons that cannot work are hidden.
- The security policy no longer blocks the visitor statistics script or reports an error on the home page.
- New changelog page, a changelog.json file and a new share image.
- Zed instructions: removed a dead link and corrected the Windows PowerShell path.

## 1.0.0 (2026-12-19)
- First release: three levels (Seed, Tree, Forest) that build on each other.
- One shared `AGENTS.md` and a one-line memory index, wired into each agent found on the computer.
- Carry block for repos, so cloud agents follow the same core rules.
- Update and uninstall instructions that work from a manifest and keep backups of changed files.
- Size hints: index lines of files over 2,000 characters end with the size, counted by a command, so an agent can judge the cost before opening a file.
