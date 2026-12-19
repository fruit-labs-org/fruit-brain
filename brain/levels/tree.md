# Tree

Seed plus what your agents should know: who you are, your machines, a map of your projects, playbooks, an inbox, and local history so any change can be undone.

You reach this file from `install.md` or `update.md`. They ask the questions, show the plan and get the OK. Do the Seed steps first unless the manifest shows they are done. Template files are at `https://brain.fruitlabs.online/raw/template/<path>`.

## What this level adds
- `Memory/profile.md` and `Memory/machines.md`, written only from the user's answers.
- `Projects/INDEX.md`: one line per project.
- `Playbooks/INDEX.md` and `Inbox.md`.
- A "Maps" section in `<BRAIN>/AGENTS.md`.
- Local git history in `<BRAIN>`, if git is installed.

## Ask
All optional. A skipped question writes nothing.
- "What should agents call you, and what do you do, in one line?"
- "How do you like replies: short or detailed, and in which language?"
- "Which computers or servers do you use, and what is each for?"
- "Which folder holds your projects? I will list it read-only to build a one-line map."
- "Anything else every agent should always know?"

## Steps
1. Back up `<BRAIN>/AGENTS.md` to `<BRAIN>/.fruit-brain/backups/AGENTS.md-seed`. Append `template/rules-tree.md` to it. In the comment on its second line change `level: seed` to `level: tree`.
2. Write `Memory/profile.md` (type `user`) and `Memory/machines.md` (type `reference`) with the frontmatter from `Rules/note-format.md` and `verified: <TODAY>`. The body is the user's answers as short bullets, nothing else. These two notes are the exception to the Why and How lines in the note format: add no reasons the user did not give. Skip a note that would be empty. Add one line per note to `Memory/MEMORY.md`: `- [Title](file.md): hook`.
3. Copy `template/Projects/INDEX.md` to `<BRAIN>/Projects/INDEX.md`. If the user named a projects folder, look at its direct subfolders only. A subfolder is a project if it holds `.git`, `package.json`, `pyproject.toml`, `Cargo.toml`, `go.mod` or a README. Read at most the first 20 lines of its README and its package file. Never open `.env`, `*.pem`, `*.key`, `id_*` or anything that looks like a secret. Never change a project. Add one line per project in the format the file shows, with "unknown" for what you did not see.
4. Copy `template/Playbooks/INDEX.md` to `<BRAIN>/Playbooks/INDEX.md` and `template/Inbox.md` to `<BRAIN>/Inbox.md`.
5. If `git --version` works: copy `template/gitignore.txt` to `<BRAIN>/.gitignore`, add the line `.fruit-brain/backups/`, and run `git init -b main` in `<BRAIN>`. If `git config user.name` and `git config user.email` are both set, run `git add -A` and `git commit -m "Brain created"`. If not, skip the commit and tell the user it waits for their git identity. Never set an identity yourself. If git is missing, skip this step and say so.
6. Set `level: tree` in the manifest.

## Verify
- The "Maps" section appears once in `<BRAIN>/AGENTS.md`.
- Every line in `Memory/MEMORY.md` points at a file that exists.
- `Projects/INDEX.md` holds nothing you did not see, and no secret.
- No project folder was changed.

## Record
In the manifest: `level: tree`, the backup `AGENTS.md-seed`, the projects folder that was listed, and git history: `on`, `on, first commit waiting for a git identity`, or `off, git not installed`.
