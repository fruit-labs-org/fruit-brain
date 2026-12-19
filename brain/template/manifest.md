# Fruit Brain manifest

- version: 1.0.0
- level: <seed | tree | forest>
- installed: <TODAY>
- updated: <TODAY>
- os: <macOS | Windows | Linux>
- brain: <BRAIN>

## Wired agents
One line per agent: the file that was changed, how (symlink, import line, pointer line), and where its backup is.

## Repos with the carry block
One line per project: the file that holds the block, and every file the install created there (marked "created") or only changed (marked "changed").

## Extras
- Fruit Skills: <domains, or none>
- Backup remote: <url, or none>
- Obsidian: <yes | no>
- Git history: <on | on, first commit waiting for a git identity | off>
