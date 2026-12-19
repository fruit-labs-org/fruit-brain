# Global rules for every agent
<!-- Fruit Brain 1.0.0 | level: seed | https://brain.fruitlabs.online -->

These rules apply to every AI agent on this computer. The brain is the folder `<BRAIN>`. This file is in it.

## Read little
- At the start read `<BRAIN>/Memory/MEMORY.md` only: one line per note. Open a note only if its line fits the task.
- Search for the lines you need instead of reading whole files. Don't re-read a file you already have.

## Write little
- Short replies: the answer first, no recap of the request, no summary of unchanged work.
- Give simple work to the cheapest model and lowest effort that can do it.

## The code wins
If a note or a rule here disagrees with the code or the live system, trust what you see, tell the user, and fix the note.

## Remember
When you learn a lasting fact about the user or their setup (a preference, a correction, an environment fact), save it as one note in `<BRAIN>/Memory/`: one fact, 10 lines or fewer, with the reason why. The format is in `<BRAIN>/Rules/note-format.md`. Add one line to `Memory/MEMORY.md`. Update an existing note instead of adding a duplicate. Never store secrets: name where the secret lives.

## Projects
Each repo keeps its own state at its root: `AGENTS.md` (permanent facts) and `MEMORY.md` (where the work stands). Read both first, continue from "Next steps", and update `MEMORY.md` after every meaningful step. The format is in `<BRAIN>/Rules/project-files.md`. Don't commit or push unless asked.
